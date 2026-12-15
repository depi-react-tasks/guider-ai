// Talks to the planner service and falls back to the offline engine.
//
// The deployed page uses the same service as the chatbot, which has the model
// key in its environment. On the free tier it sleeps when nobody uses it, so
// the first request can take most of a minute: the caller is told to show a
// "waking" note after a few seconds, and the offline engine answers if the
// service stays asleep, is over its daily quota, or is unreachable.
import { buildPlan, editPlan, dayCount, scorePlace, budgetBlock } from './engine.js'
import { PLACES } from './places.js'
import { parseRequest, excluded } from './exclusions.js'

const BASE = (import.meta.env.VITE_PLANNER_API || 'https://guider-chatbot.onrender.com').replace(/\/$/, '')
const KEY = 'guider_plan_v1'
const ANSWERS_KEY = 'guider_answers_v1'

// The service hands out a short-lived pass. It is fetched, never committed,
// and it is what separates a real visitor from a script on someone else's site.
let session = null

async function ensureSession() {
  if (session && session.expires > Date.now() + 5000) return session.token
  try {
    const res = await fetch(`${BASE}/api/plan/session`)
    if (!res.ok) return null
    session = await res.json()
    return session.token
  } catch {
    return null
  }
}

async function call(path, body, onWait, retry = true) {
  const controller = new AbortController()
  const stop = setTimeout(() => controller.abort(), 150000)
  const wake = setTimeout(() => onWait && onWait(), 6000)
  try {
    const token = await ensureSession()
    if (!token) return null
    const res = await fetch(`${BASE}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Planner-Token': token },
      body: JSON.stringify(body),
      signal: controller.signal,
    })
    if ((res.status === 401 || res.status === 403) && retry) {
      session = null
      clearTimeout(stop)
      clearTimeout(wake)
      return call(path, body, onWait, false)
    }
    if (res.status === 429) {
      const body = await res.json().catch(() => ({}))
      return { quota: body.reason !== 'session limit', capped: body.reason === 'session limit' }
    }
    if (!res.ok) return null
    return await res.json()
  } catch {
    return null
  } finally {
    clearTimeout(stop)
    clearTimeout(wake)
  }
}

// A model answer is used only if it has the bones of a plan, and it is then
// filled in with the things the page needs that the model was not asked for:
// the answers, the dates, the governorate of each day, and image fallbacks.
function fill(plan, answers = {}, options = {}) {
  const variation = Number(options.variation) || 0
  const norm = (value) => String(value || '').toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim()
  // places the traveller has already been shown: asking for another plan has to
  // leave them out, otherwise the second plan is the first one again
  const avoid = new Set((options.avoid || []).map(norm))
  // kinds of place the traveller asked to leave out ("no archaeological
  // places"): they are dropped here and the day is refilled without them
  const excludeTags = options.excludeTags || []
  const excludeWords = options.excludeWords || []
  const sane = (name) => {
    const n = String(name || '').trim()
    return n.length >= 3 && n.length <= 80 && !/https?:|www\.|@/.test(n) && /[a-z\u0600-\u06FF]{2}/i.test(n)
  }
  const govs = (answers.govs || []).length ? answers.govs : []
  const govNames = { cairo: 'Cairo', giza: 'Giza', luxor: 'Luxor', aswan: 'Aswan', redsea: 'Red Sea', sinai: 'South Sinai', matrouh: 'Matrouh', fayoum: 'Fayoum', alexandria: 'Alexandria', newvalley: 'New Valley', minya: 'Minya', sohag: 'Sohag', qena: 'Qena', beheira: 'Beheira' }
  const days = (plan.days || []).map((day, index) => {
    const named = govs.find((id) => String(day.title || '').toLowerCase().includes((govNames[id] || id).toLowerCase()))
    const gov = day.gov || named || govs[Math.min(govs.length - 1, Math.floor((index * govs.length) / Math.max(1, (plan.days || []).length)))] || ''
    return {
      n: Number(day.n) || index + 1,
      date: day.date || (answers.start ? new Date(new Date(`${answers.start}T00:00:00`).getTime() + index * 86400000).toLocaleDateString('en-CA') : ''),
      title: String(day.title || `Day ${index + 1}`),
      items: (day.items || []).map((item) => ({
        time: String(item.time || ''),
        title: String(item.title || ''),
        note: String(item.note || ''),
        kind: ['sight', 'gem', 'food', 'move', 'rest'].includes(item.kind) ? item.kind : 'sight',
        gem: Boolean(item.gem) || item.kind === 'gem',
        userPicked: Boolean(item.userPicked),
        gov,
      })),
    }
  })
  // Every plan, model or offline, goes through the same check before it is
  // shown: each named place is looked up in our own pool, and the governorate
  // and area come from that record rather than from the answer. A model that
  // puts Karnak in Aswan is corrected, not believed.
  const poolMatch = (name) => {
    const wanted = norm(name)
    if (!wanted) return null
    const exact = PLACES.find((item) => norm(item.name) === wanted)
    if (exact) return exact
    return (
      PLACES.filter((item) => {
        const pool = norm(item.name)
        return wanted.startsWith(pool + ' ') || pool.startsWith(wanted + ' ')
      }).sort((a, b) => b.name.length - a.name.length)[0] || null
    )
  }

  const scheduled = new Set()
  days.forEach((day) => {
    day.items.forEach((item) => {
      if (item.kind !== 'sight' && item.kind !== 'gem') return
      if (avoid.has(norm(item.title))) {
        item.drop = true
        return
      }
      const record = poolMatch(item.title)
      if (excluded(record, item.title, excludeTags, excludeWords)) {
        item.drop = true
        return
      }
      if (!record) {
        // Not in our pool. The traveller's request can call for places our list
        // does not carry, so it stays, but it is marked as an AI suggestion:
        // no invented area, no borrowed photograph, and the note is the
        // model's own words, not a reason we verified.
        if (!sane(item.title)) {
          item.drop = true
          return
        }
        item.unverified = true
        item.area = item.area || govNames[item.gov] || ''
        item.why = item.note || ''
        item.img = ''
        item.gem = Boolean(item.gem)
        return
      }
      item.title = record.name
      item.gov = record.gov
      item.area = record.area
      item.gem = Boolean(record.gem)
      item.why = record.why
      item.img = record.img || ''
      item.verified = true
      scheduled.add(record.id)
    })
    day.items = day.items.filter((item) => !item.drop)
  })

  // a day that lost its stops is refilled from the pool in its governorate
  const govOrder = govs.length ? govs : [...new Set(days.flatMap((day) => day.items.map((item) => item.gov)).filter(Boolean))]
  // A day that loses its stops is refilled from the pool, and the refill follows
  // the same scoring the offline planner uses, so a change in the answers shows
  // up in the plan instead of the pool being read in a fixed order.
  const spare = (gov) => {
    const list = PLACES
      .filter((item) => item.gov === gov && !scheduled.has(item.id) && item.hours < 4 && !excluded(item, item.name, excludeTags, excludeWords))
      .sort((a, b) => scorePlace(b, answers) - scorePlace(a, answers))
    if (!list.length || !variation) return list
    const shift = variation % list.length
    return list.slice(shift).concat(list.slice(0, shift))
  }
  days.forEach((day, index) => {
    const stops = day.items.filter((item) => item.kind === 'sight' || item.kind === 'gem')
    // the model's own picks are the plan now, so a day that already has a stop
    // is left alone: the pool only fills a day that came back with nothing
    if (stops.length >= 1) return
    const gov = (stops[0] && stops[0].gov) || govOrder[Math.min(govOrder.length - 1, Math.floor((index * govOrder.length) / Math.max(1, days.length)))] || govOrder[0]
    // when the request leaves out most of what that governorate has, the day
    // draws on the other governorates of the trip rather than going empty
    let options = spare(gov)
    if (!options.length) options = govOrder.filter((other) => other !== gov).flatMap((other) => spare(other))
    let need = 1 - stops.length
    for (const record of options) {
      if (need <= 0) break
      scheduled.add(record.id)
      day.items.push({
        time: '15:00',
        title: record.name,
        note: `${record.area}. ${record.why}`,
        kind: record.gem ? 'gem' : 'sight',
        gem: Boolean(record.gem),
        gov: record.gov,
        area: record.area,
        why: record.why,
        img: record.img || '',
        verified: true,
        filled: true,
      })
      need -= 1
    }
    day.items.sort((a, b) => (a.time < b.time ? -1 : a.time > b.time ? 1 : 0))
    // a day with nothing left on it says so instead of showing an empty list
    if (!day.items.length) {
      day.items.push({
        time: '10:00',
        title: 'A free day',
        note: 'Nothing scheduled here: everything else in this area was left out of the plan.',
        kind: 'rest',
        gov,
      })
    }
  })

  // a day whose title names the wrong governorate is renamed to the one its
  // stops are actually in
  const allGovNames = Object.values(govNames)
  days.forEach((day) => {
    const stops = day.items.filter((item) => item.kind === 'sight' || item.kind === 'gem')
    if (!stops.length) return
    const counts = {}
    stops.forEach((item) => { const name = govNames[item.gov] || ''; if (name) counts[name] = (counts[name] || 0) + 1 })
    const dominant = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]
    if (!dominant) return
    const wrong = allGovNames.some((name) => name !== dominant[0] && String(day.title || '').toLowerCase().includes(name.toLowerCase()))
    if (wrong) day.title = `${dominant[0]} · ${stops[0].area || govNames[stops[0].gov] || ''}`.trim()
  })

  // the same place may not appear twice in one plan
  const usedTitles = new Set()
  days.forEach((day) => {
    day.items = day.items.filter((item) => {
      if (item.kind !== 'sight' && item.kind !== 'gem') return true
      const k = norm(item.title)
      if (!k || usedTitles.has(k)) return false
      usedTitles.add(k)
      return true
    })
  })

  // Whatever she typed on the first screen has to be in the plan. The model is
  // told to include it; this is the check that makes sure of it.
  const typedList = (Array.isArray(answers.customPlaces) ? answers.customPlaces : [])
    .map((name) => String(name || '').trim())
    .filter((name) => name.length >= 2 && name.length <= 60)
  const typedAlreadyThere = (name) => {
    const k = norm(name)
    if (!k) return true
    const pool = poolMatch(name)
    if (pool && usedTitles.has(norm(pool.name))) return true
    for (const used of usedTitles) {
      if (used === k || used.startsWith(k + ' ') || k.startsWith(used + ' ')) return true
    }
    return false
  }
  const missingTyped = typedList.filter((name) => !typedAlreadyThere(name))
  if (missingTyped.length && days.length) {
    const target = days.find((day) => day.items.some((item) => item.kind === 'sight' || item.kind === 'gem')) || days[0]
    missingTyped.forEach((name, index) => {
      usedTitles.add(norm(name))
      target.items.push({
        time: index === 0 ? '16:30' : '18:00',
        title: name,
        note: 'You asked for this one; check the opening times before you go.',
        kind: 'sight',
        gem: false,
        gov: (answers.govs || [])[0] || '',
        area: '',
        why: 'You asked for this one; check the opening times before you go.',
        img: '',
        unverified: true,
        userPicked: true,
      })
    })
    target.items.sort((a, b) => (a.time < b.time ? -1 : a.time > b.time ? 1 : 0))
  }

  const visited = []
  days.forEach((day) => {
    day.items.forEach((item) => {
      if (item.kind !== 'sight' && item.kind !== 'gem') return
      const key = norm(item.title)
      if (!key || visited.some((entry) => entry.key === key)) return
      visited.push({ key, title: item.title, gov: item.gov, area: item.area, gem: item.gem, why: item.why, img: item.img, unverified: Boolean(item.unverified), userPicked: Boolean(item.userPicked) })
    })
  })

  const places = visited.map((entry) => ({
    name: entry.title,
    area: entry.area || govNames[entry.gov] || '',
    gov: govNames[entry.gov] || '',
    tag: entry.userPicked ? 'Your pick' : entry.unverified ? 'AI suggestion' : (poolMatch(entry.title) || {}).tags ? poolMatch(entry.title).tags[0] : entry.gem ? 'Lesser known' : 'Worth seeing',
    why: entry.why || (poolMatch(entry.title) || {}).why || '',
    gem: Boolean(entry.gem),
    img: entry.img || '',
    unverified: Boolean(entry.unverified),
    userPicked: Boolean(entry.userPicked),
  }))

  // two places with almost the same name are told apart by their governorate
  const counts = {}
  places.forEach((place) => {
    const key = norm(place.name).split(' ').slice(0, 3).join(' ')
    counts[key] = (counts[key] || 0) + 1
  })
  places.forEach((place) => {
    const key = norm(place.name).split(' ').slice(0, 3).join(' ')
    if (counts[key] > 1 && place.gov && !place.name.includes('(')) place.name = `${place.name} (${place.gov})`
  })

  // A model answer without a usable budget is priced by our own rules, so a
  // plan is never shown with a made-up or missing total.
  const priced = plan.budget && plan.budget.total
    ? plan.budget
    : budgetBlock(
        answers,
        // every stop is priced, and a place we hold no record of is priced at
        // the middle tier rather than costing nothing
        days.flatMap((day) => day.items
          .filter((item) => item.kind === 'sight' || item.kind === 'gem')
          .map((item) => poolMatch(item.title) || { tier: 2 })),
        dayCount(answers.start, answers.end),
      )
  const total = String(priced.total || 'estimate only')
  return {
    title: String(plan.title || 'Your trip'),
    summary: String(plan.summary || ''),
    govs: govs.length ? govs.map((id) => govNames[id] || id) : places.map((p) => p.area).filter(Boolean).slice(0, 2),
    days,
    places,
    budget: {
      currency: priced.currency || answers.currency || 'USD',
      total,
      perPerson: priced.perPerson || '',
      lines: (priced.lines || []).map((line) => ({ label: String(line.label || ''), amount: String(line.amount || '') })),
      note: priced.note || 'Estimates for planning only, not quotes.',
    },
    notes: (plan.notes || []).map(String),
    answers,
  }
}

const usable = (plan) => plan && Array.isArray(plan.days) && plan.days.length && plan.days.every((day) => Array.isArray(day.items) && day.items.length)

const GOV_NAMES = { cairo: 'Cairo', giza: 'Giza', luxor: 'Luxor', aswan: 'Aswan', redsea: 'Red Sea', sinai: 'South Sinai', matrouh: 'Matrouh', fayoum: 'Fayoum', alexandria: 'Alexandria', newvalley: 'New Valley', minya: 'Minya', sohag: 'Sohag', qena: 'Qena', beheira: 'Beheira' }

// What the model is sent. The city chips on the first screen are an older
// question, so they are left out: the governorates are the destination, and
// sending both let the model plan a trip nobody asked for.
function forModel(answers) {
  const { cities, ...rest } = answers
  const govs = answers.govs || []
  // the pool goes along as reference only, so the model can see what the app
  // already has on file and spend its own choices on everything else
  const known = PLACES.filter((place) => govs.includes(place.gov)).map((place) => place.name).slice(0, 60)
  return {
    ...rest,
    governorates: govs.map((id) => GOV_NAMES[id] || id),
    known,
    alsoInclude: (answers.customPlaces || []).slice(0, 4),
    days: dayCount(answers.start, answers.end),
  }
}

export async function requestPlan(answers, onWait, options = {}) {
  const variation = Number(options.variation) || 0
  const avoid = (options.avoid || []).slice(0, 12)
  const exclude = answers.exclude || []
  const remote = await call('/api/plan', { answers: forModel(answers), variation, avoid, exclude }, onWait)
  if (remote && usable(remote.plan)) {
    const plan = fill(remote.plan, answers, { variation, avoid, excludeTags: exclude })
    // a plan that covers half the trip, or recommends two places, is not a
    // plan: the offline engine answers instead of showing something thin
    const expected = dayCount(answers.start, answers.end)
    if (plan.days.length >= Math.max(2, expected - 1) && plan.places.length >= 3) {
      return { ...plan, source: 'ai', variation }
    }
  }
  // the offline plan goes through the same reconciliation, so the cards, the
  // route and the schedule agree there too
  return { ...fill(buildPlan(answers, variation, avoid, exclude), answers, { variation, avoid, excludeTags: exclude }), source: remote && remote.quota ? 'quota' : 'offline', variation }
}

export async function requestEdit(plan, instruction, onWait) {
  // What the instruction asks for is read here too, so a removal the model
  // ignores is still applied by the page before the plan is shown.
  const request = parseRequest(instruction)
  const previous = (plan.answers || {}).exclude || []
  const exclude = [...new Set([...previous, ...request.excludeTags])]
  const answers = { ...(plan.answers || {}), exclude }
  const options = { variation: plan.variation || 0, excludeTags: exclude, excludeWords: request.excludeWords }
  const remote = await call('/api/plan/edit', { plan, instruction, exclude, lang: request.lang }, onWait)
  if (remote && usable(remote.plan)) {
    return {
      plan: { ...fill(remote.plan, answers, options), source: 'ai', variation: plan.variation || 0 },
      reply: remote.reply || (request.lang === 'ar' ? 'تم التعديل.' : 'Updated.'),
      exclude,
      lang: request.lang,
    }
  }
  const local = editPlan(plan, instruction)
  return {
    plan: { ...fill(local.plan, answers, options), source: remote && remote.quota ? 'quota' : 'offline', variation: plan.variation || 0 },
    reply: local.reply,
    exclude,
    lang: request.lang,
  }
}

export function savePlan(plan) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(plan))
    if (plan && plan.answers) sessionStorage.setItem(ANSWERS_KEY, JSON.stringify(plan.answers))
  } catch {
    /* private mode */
  }
}

// The answers the traveller gave last time, so "Change the answers" opens the
// wizard on what they chose instead of back on the defaults.
export function saveAnswers(answers) {
  try {
    sessionStorage.setItem(ANSWERS_KEY, JSON.stringify(answers))
  } catch {
    /* private mode */
  }
}

export function loadAnswers() {
  try {
    const raw = sessionStorage.getItem(ANSWERS_KEY)
    const saved = raw ? JSON.parse(raw) : null
    return saved && typeof saved === 'object' ? saved : null
  } catch {
    return null
  }
}

export function loadPlan() {
  try {
    const raw = sessionStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export const plannerService = BASE
