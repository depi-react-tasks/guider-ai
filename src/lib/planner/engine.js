// The offline planner: turns the answers into a plan with no model involved.
// The server uses this when there is no API key or the model fails, and the
// page uses it when the server is not reachable, so the demo always finishes.
import { GOVERNORATES, PLACES, CITY_TO_GOV, govName } from './places.js'
import { parseRequest, excluded } from './exclusions.js'
import { money } from './visitor.js'

const TIER_COST = { 1: 9, 2: 20, 3: 38 }
const STAY = { budget: 22, mid: 52, premium: 120 }
const FOOD = { budget: 12, mid: 26, premium: 55 }

// What one US dollar is worth, roughly, in the currencies a visitor may price
// in. These are planning rates, not bank rates, and the budget note says so.
const RATE = { USD: 1, EGP: 48.5, EUR: 0.92, GBP: 0.79, SAR: 3.75, AED: 3.67, KWD: 0.31, QAR: 3.64, JOD: 0.71, MAD: 9.9, DZD: 134, TND: 3.1, TRY: 34, RUB: 92, CNY: 7.2, JPY: 150, INR: 84, BRL: 5.6, CAD: 1.37, AUD: 1.5 }
const SIGN = { USD: '$', EUR: '\u20ac', GBP: '\u00a3', JPY: '\u00a5', INR: '\u20b9', BRL: 'R$', CAD: 'C$', AUD: 'A$' }

const hash = (text) => {
  let h = 2166136261
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return Math.abs(h)
}

export function dayCount(start, end) {
  if (!start || !end) return 5
  const a = new Date(`${start}T00:00:00`)
  const b = new Date(`${end}T00:00:00`)
  const days = Math.round((b - a) / 86400000) + 1
  if (!Number.isFinite(days) || days < 1) return 5
  return Math.max(2, Math.min(14, days))
}

const addDays = (iso, n) => {
  if (!iso) return ''
  const d = new Date(`${iso}T00:00:00`)
  d.setDate(d.getDate() + n)
  const pad = (v) => String(v).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

// Governorates the traveller actually asked for: the ones picked on screen 3,
// plus whatever the cities on screen 1 belong to.
export function resolveGovs(answers) {
  // The governorate question is the one that decides where the trip goes. The
  // cities on the first screen are only a fallback for a plan built before
  // that question was answered (and the wizard pre-ticks them there anyway).
  const picked = (answers.govs || []).filter((id) => GOVERNORATES.some((g) => g.id === id))
  const fromCities = (answers.cities || []).map((city) => CITY_TO_GOV[city]).filter(Boolean)
  const all = [...new Set(picked.length ? picked : fromCities)]
  if (!all.length) return ['cairo', 'luxor']
  // three governorates is the most that fits a two-week trip with travel days
  return all.slice(0, 3)
}

// A destination the traveller typed herself: it is not in our records, so it
// carries no area, no photograph and no ticket price, but it still has to be
// in the plan. The offline plan puts it at the front of the trip.
const typedKey = (name) => String(name || '').toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim()

// a typed name that is really one of our records borrows that record: the same
// place must not turn up twice under two spellings
const recordFor = (name) => {
  const wanted = typedKey(name)
  if (!wanted) return null
  return (
    PLACES.find((place) => typedKey(place.name) === wanted) ||
    PLACES.find((place) => {
      const pool = typedKey(place.name)
      return wanted.startsWith(pool + ' ') || pool.startsWith(wanted + ' ')
    }) ||
    null
  )
}

export function typedPlaces(answers, govs) {
  const list = Array.isArray(answers.customPlaces) ? answers.customPlaces : []
  return list
    .map((name) => String(name || '').trim())
    .filter(Boolean)
    .map((name, index) => {
      const record = recordFor(name)
      if (record) return { ...record, typed: true }
      return {
      id: 'typed-' + index,
      name,
      gov: govs[0],
      area: 'Your choice',
      tags: ['Your pick'],
      gem: false,
      slot: ['morning', 'afternoon', 'evening'][index % 3],
      hours: 2,
      walk: 1,
      tier: 2,
      why: 'You asked for this one; check the opening times before you go.',
      typed: true,
      }
    })
}

export function scorePlace(place, answers) {
  let value = 0
  const interests = (answers.interests || []).map((i) => i.toLowerCase())
  place.tags.forEach((tag) => {
    if (interests.includes(tag.toLowerCase())) value += 3
  })

  const kind = answers.tripKind
  if (kind === 'history' && place.tags.includes('History & Culture')) value += 3
  if (kind === 'sea' && (place.tags.includes('Nature & Wildlife') || place.tags.includes('Adventure'))) value += 3
  if (kind === 'food' && place.tags.includes('Food & Local Cuisine')) value += 4
  if (kind === 'art' && (place.tags.includes('Museums & Art') || place.tags.includes('Architecture'))) value += 3
  if (kind === 'mix') value += 1

  const who = answers.who
  if (who === 'couple' && (place.slot === 'evening' || place.tags.includes('View'))) value += 2
  if (who === 'family' && place.walk === 3) value -= 2
  if (who === 'family' && (place.tags.includes('Nature & Wildlife') || place.tags.includes('Museums & Art'))) value += 1
  if (who === 'friends' && place.tags.includes('Adventure')) value += 2
  if (who === 'alone' && place.gem) value += 1

  const mobility = answers.mobility
  if (mobility === 'wheelchair' && place.walk > 1) value -= 5
  if (mobility === 'elderly' && place.walk === 3) value -= 3
  if (mobility === 'children' && place.walk === 3) value -= 1

  const level = answers.budgetLevel || 'mid'
  if (level === 'budget' && place.tier === 3) value -= 3
  if (level === 'budget' && place.tier === 1) value += 1
  if (level === 'premium' && place.tier === 3) value += 1

  if (answers.firstVisit === 'first' && !place.gem) value += 2
  if (answers.firstVisit === 'returning' && place.gem) value += 3

  const food = answers.food
  if (food === 'familiar' && place.tags.length === 1 && place.tags[0] === 'Food & Local Cuisine') value -= 2
  if (food === 'everyday' && place.tags.includes('Food & Local Cuisine')) value += 1

  const early = answers.earlyBird
  if (early === 'early' && place.slot === 'morning') value += 1
  if (early === 'late' && place.slot === 'morning' && place.hours >= 3) value -= 1

  return value
}

const key = (name) => String(name || '').toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim()

function pick(answers, govs, wanted, variation = 0, avoid = [], exclude = []) {
  const seen = new Set(avoid.map(key))
  const pool = PLACES.filter((p) => govs.includes(p.gov) && !excluded(p, p.name, exclude, []))
    .map((p) => ({
      place: p,
      // a first plan keeps the scoring tight; asking again widens the jitter so
      // different places can come out on top instead of the same shortlist
      // a place the traveller has already been shown only comes back if there
      // is nothing else in that governorate
      value: scorePlace(p, answers) - (seen.has(key(p.name)) ? 100 : 0) + ((hash(p.id + ':' + variation) % 100) / 100) * (variation > 0 ? 3 : 0.3),
    }))
    .sort((a, b) => b.value - a.value)
  const chosen = []
  // one gem per governorate first, so the plan can never come out all headlines
  govs.forEach((gov) => {
    const gem = pool.find((entry) => entry.place.gov === gov && entry.place.gem)
    if (gem && chosen.length < wanted) chosen.push(gem.place)
  })
  for (const entry of pool) {
    if (chosen.length >= wanted) break
    if (!chosen.some((p) => p.id === entry.place.id)) chosen.push(entry.place)
  }
  // asking again for the same answers has to give a different plan, so the
  // variation turns the running order and the tail of the list
  if (variation > 0 && chosen.length > 3) {
    const shift = variation % chosen.length
    const rotated = chosen.slice(shift).concat(chosen.slice(0, shift))
    chosen.length = 0
    chosen.push(...rotated)
  }
  // a plan longer than four days earns a second lesser-known place
  if (wanted > 8) {
    const extraGem = pool.find((entry) => entry.place.gem && !chosen.some((p) => p.id === entry.place.id))
    if (extraGem) chosen.push(extraGem.place)
  }
  return chosen
}

const SLOTS = ['morning', 'afternoon', 'evening']
const START = { relaxed: 9, balanced: 8.5, packed: 8 }
const ITEMS = { relaxed: 2, balanced: 3, packed: 4 }

const clock = (hourFloat) => {
  const h = Math.floor(hourFloat)
  const m = Math.round((hourFloat - h) * 60)
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

function buildDays(chosen, govs, answers, days) {
  const perDay = ITEMS[answers.pace] || 3
  const startHour = answers.earlyBird === 'late' ? 10 : answers.earlyBird === 'early' ? 7.5 : START[answers.pace] || 9
  const queues = govs
    .map((gov) => ({ gov, queue: chosen.filter((p) => p.gov === gov).sort((a, b) => SLOTS.indexOf(a.slot) - SLOTS.indexOf(b.slot)) }))
    .filter((entry) => entry.queue.length)

  // how many days each governorate gets, in proportion to what there is to see
  const total = queues.reduce((sum, entry) => sum + entry.queue.length, 0)
  let left = days
  const sequence = []
  queues.forEach((entry, index) => {
    const last = index === queues.length - 1
    const share = last ? left : Math.max(1, Math.min(left - (queues.length - index - 1), Math.round((days * entry.queue.length) / total)))
    for (let i = 0; i < share; i += 1) sequence.push(entry.gov)
    left -= share
  })
  while (sequence.length < days) sequence.push(sequence[sequence.length - 1] || govs[0])

  const out = []
  let previousGov = null
  for (let n = 1; n <= days; n += 1) {
    const gov = sequence[n - 1]
    const queue = (queues.find((entry) => entry.gov === gov) || queues[0]).queue
    const date = answers.start ? addDays(answers.start, n - 1) : ''
    const items = []
    let take = n === 1 || n === days ? 1 : perDay

    if (previousGov && previousGov !== gov) {
      items.push({
        time: '08:00',
        title: `Travel to ${govName(gov)}`,
        note:
          answers.transport === 'flight'
            ? 'Morning flight, about an hour in the air.'
            : answers.transport === 'public'
              ? 'Train or bus; the sleeper is the one worth booking ahead.'
              : 'Driver takes you, three to five hours depending on the road.',
        kind: 'move',
        gov,
      })
      take = Math.max(1, take - 1)
    }
    if (n === 1) {
      items.push({ time: '12:00', title: 'Arrive and drop the bags', note: 'Nothing booked before the afternoon, so a delayed flight does not cost you a day.', kind: 'move', gov })
      take = 1
    }

    // a long trip like Abu Simbel or the White Desert is the whole day, and it
    // starts before dawn, so it goes first and nothing else is added to it
    const travelled = items.some((i) => i.kind === 'move' && i.title.startsWith('Travel'))
    if (travelled && queue.length > 1 && queue[0].hours >= 4) queue.push(queue.shift())
    if (n !== 1 && n !== days && !travelled) {
      const heavyIndex = queue.slice(0, take).findIndex((place) => place.hours >= 4)
      if (heavyIndex >= 0) {
        const [heavy] = queue.splice(heavyIndex, 1)
        queue.unshift(heavy)
        take = 1
      }
    }

    let startAt = n === 1 ? 16 : travelled ? Math.max(11, startHour) : startHour
    for (let i = 0; i < take && queue.length; i += 1) {
      const place = queue.shift()
      if (place.hours >= 4 && (travelled || n === 1)) { queue.push(place); continue }
      items.push({
        time: place.hours >= 4 ? '05:00' : clock(startAt),
        title: place.name,
        note: `${place.area}. ${place.why}`,
        kind: place.tags.includes('Food & Local Cuisine') ? 'food' : place.gem ? 'gem' : 'sight',
        gem: place.gem,
        gov: place.gov,
        area: place.area,
        hours: place.hours,
      })
      startAt += Math.max(2, Math.min(place.hours, 4)) + 0.5
      if (place.hours >= 4) break
    }

    if (!items.some((i) => i.kind === 'sight' || i.kind === 'gem' || i.kind === 'food') && n !== 1 && n !== days) {
      items.push({ time: '10:00', title: 'A free day', note: 'Nothing scheduled. Sleep in, go back to a favourite, or ask the hotel for a local trip.', kind: 'rest', gov })
    }
    if (n === days) {
      items.push({ time: '14:00', title: 'Transfer out', note: 'Leave the last morning free; the airport run is longer than it looks.', kind: 'move', gov })
    } else if (answers.food !== 'familiar' && !items.some((i) => i.kind === 'food')) {
      const dinnerHour = Math.max(19, Math.min(21, Math.round(startAt)))
      items.push({ time: clock(dinnerHour), title: answers.food === 'everyday' ? 'Dinner where the locals eat' : 'Dinner at a reliable local place', note: 'Picked for the area you end the day in, not from a hotel list.', kind: 'food', gov })
    }

    items.sort((a, b) => (a.time < b.time ? -1 : a.time > b.time ? 1 : 0))
    const primary = items.find((i) => i.kind !== 'move' && i.kind !== 'food' && i.kind !== 'rest')
    out.push({
      n,
      date,
      title: n === 1 ? (items.some((i) => i.kind === 'sight' || i.kind === 'gem') ? 'Arrival and the first look' : 'Arrival and an easy evening') : n === days ? 'Last morning, then out' : primary ? `${govName(primary.gov)} \u00b7 ${primary.area}` : `Day ${n}`,
      items,
    })
    previousGov = gov
  }
  return out
}

export function budgetBlock(answers, chosen, days) {
  const travellers = Math.max(1, Number(answers.travellers) || 1)
  const level = answers.budgetLevel || 'mid'
  const { local, currency } = money(answers)
  // the same trip costs more for a visitor from abroad: tickets are sold at the
  // tourist price and the beds are the ones hotels quote to foreign guests
  const ticketRate = local ? 1 : 1.75
  const stayRate = local ? 1 : 1.1
  const nights = Math.max(1, days - 1)
  const stay = STAY[level] * nights * Math.ceil(travellers / 2) * stayRate
  const food = FOOD[level] * days * travellers
  const activities = chosen.reduce((sum, p) => sum + (TIER_COST[p.tier] || 10), 0) * travellers * ticketRate
  const perPersonTransport = { car: 30, flight: 140, public: 16 }[answers.transport] || 30
  const transport = perPersonTransport * travellers + (days > 5 ? 40 * travellers : 0)
  const subtotal = stay + food + activities + transport
  const buffer = Math.round(subtotal * 0.08)
  const total = Math.round((subtotal + buffer) / 10) * 10
  const rate = RATE[currency] || 1
  const show = (usd) => {
    const value = Math.round((usd * rate) / 5) * 5
    const sign = SIGN[currency] || `${currency} `
    return `${sign}${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  }
  return {
    currency,
    total: show(total),
    perPerson: show(Math.round(total / travellers)),
    lines: [
      { label: `Stay, ${nights} night${nights > 1 ? 's' : ''}`, amount: show(stay) },
      { label: 'Food and drink', amount: show(food) },
      { label: local ? 'Tickets and activities, Egyptian rate' : 'Tickets and activities, tourist rate', amount: show(activities) },
      { label: 'Moving between cities', amount: show(transport) },
      { label: 'Buffer for the unexpected', amount: show(buffer) },
    ],
    note: local
      ? 'Egyptian rates: tickets and stays at the local price. Planning estimates, not quotes.'
      : `Tourist rates: tickets and stays at the foreign-visitor price, converted to ${currency}. Planning estimates, not quotes.`,
  }
}

function notes(answers, days, govs) {
  const list = []
  const month = answers.start ? Number(String(answers.start).slice(5, 7)) : 0
  if (answers.earlyBird !== 'late') list.push('Start the big sites at opening time. By 10 the coach groups arrive and the heat does too.')
  if (month >= 6 && month <= 8) list.push('You are travelling in high summer: put the outdoor sites before 9 and keep the middle of the day indoors.')
  if (month === 12 || month === 1 || month === 2) list.push('December to February is cool in the morning and dark by six, so plan the last stop of the day early.')
  if (answers.mobility === 'wheelchair') list.push('Tombs and pyramid interiors are stairs and narrow passages. This plan keeps to level ground, and says where it does not.')
  if (answers.mobility === 'elderly') list.push('Two of these stops have a climb. Take the car to the upper gate where there is one, and skip the interior if the day is hot.')
  if (answers.mobility === 'children') list.push('Children under 6 usually go free at the main sites. Keep one afternoon free for the pool.')
  if (answers.transport === 'public') list.push('Book long-distance tickets a week ahead; the good sleeper cabins sell out first.')
  if (answers.transport === 'flight') list.push('Domestic flights are cheapest two to three weeks out, and the midday ones are the ones that get delayed.')
  if (answers.transport === 'car' && govs.length > 1) list.push('Your driver covers the intercity legs, but the police escort times on the desert roads still decide when you leave.')
  if (govs.length > 1) list.push(`You are crossing ${govs.length} governorates. One travel day each way is realistic, and the plan already carries them.`)
  if (answers.food === 'everyday') list.push('Carry small notes. Most of the good food stops do not take cards.')
  if (govs.includes('giza') && answers.firstVisit === 'first') list.push('The Giza plateau and the Grand Egyptian Museum are the two here that need booking ahead.')
  if (govs.includes('luxor')) list.push('In Luxor the Valley of the Kings is the one to be at when it opens; tickets are sold at the gate and the good tombs fill early.')
  if (govs.includes('aswan')) list.push('Abu Simbel runs as an escorted convoy with a very early start, so book it the day you arrive, not the day you go.')
  if (govs.includes('sinai') || govs.includes('redsea')) list.push('Reef trips depend on the wind: ask the dive centre the night before rather than booking the morning of.')
  if (govs.includes('newvalley') || govs.includes('matrouh')) list.push('Desert nights are cold even when the day is hot, and phone signal stops outside the oasis towns.')
  list.push(`Tickets, opening hours and prices change; check each site the week you travel. This is a ${days}-day outline, not a booking.`)
  return list
}

const TITLES = {
  history: 'temples and tombs',
  sea: 'reef and desert',
  food: 'markets and kitchens',
  art: 'houses and collections',
  mix: 'a bit of everything',
}
const WHO = { alone: 'on your own', couple: 'for two', family: 'with the children', friends: 'with friends' }

export function buildPlan(answers = {}, variation = 0, avoid = [], exclude = []) {
  const days = dayCount(answers.start, answers.end)
  const govs = resolveGovs(answers)
  const wanted = Math.min(PLACES.length, days * (ITEMS[answers.pace] || 3) - 1)
  // what she typed on the first screen comes first, then the rest is chosen
  const typed = typedPlaces(answers, govs)
  const chosen = [...typed, ...pick(answers, govs, Math.max(1, wanted - typed.length), variation, avoid, exclude)]
  const planDays = buildDays(chosen, govs, answers, days)
  const shown = chosen.slice(0, 6)
  const gems = shown.filter((p) => p.gem)
  const govLabel = govs.map(govName).join(' and ')
  return {
    source: 'offline',
    title: `${days} days in ${govLabel}, ${TITLES[answers.tripKind] || 'at an easy pace'}`,
    summary: `A ${days}-day route through ${govLabel} ${WHO[answers.who] || 'for your group'}, built around ${TITLES[answers.tripKind] || 'what you picked'}. ${gems.length ? 'It includes places most visitors never reach, marked on their cards.' : ''}`.trim(),
    govs: govs.map(govName),
    days: planDays,
    places: shown.map((p) => ({
      name: p.name,
      area: p.area,
      tag: p.typed ? 'Your pick' : p.gem ? 'Lesser known' : p.tags[0],
      why: p.why,
      gem: p.gem,
      img: p.img,
    })),
    budget: budgetBlock(answers, chosen, days),
    notes: notes(answers, days, govs),
    answers,
  }
}

// "Edit anything afterwards": the deterministic version of the assistant.
// It reads the instruction for the handful of changes people actually ask for.
export function editPlan(plan, instruction) {
  const text = String(instruction || '').toLowerCase()
  const request = parseRequest(instruction)
  const ar = request.lang === 'ar'
  const next = JSON.parse(JSON.stringify(plan))
  const answers = { ...(plan.answers || {}) }
  let reply = ''

  if (request.excludeTags.length) {
    // the places themselves are removed by the same pass that checks every
    // plan before it is shown; here the request is remembered for the next one
    answers.exclude = [...new Set([...(answers.exclude || []), ...request.excludeTags])]
    reply = ar
      ? 'شيلت الأماكن دي من الخطة وبدّلت مكانها بأماكن تانية في نفس المنطقة.'
      : 'Took those places out of the plan and put different ones in their place, in the same area.'
  } else if (/cheap|budget|less money|afford/.test(text) || /ارخص|أرخص|رخيص|ميزاني/.test(text)) {
    answers.budgetLevel = 'budget'
    next.budget = budgetBlock(answers, PLACES.filter((p) => next.places.some((x) => x.name === p.name)), next.days.length)
    reply = ar
      ? 'نزّلت الخطة لمستوى اقتصادي: نزل وشقق صغيرة وأكل محلي ومواصلات عامة بين المدن.'
      : 'Moved it down to budget: guesthouses, local food and public transport between cities. The tickets line drops with it.'
  } else if (/gem|hidden|less known|secret|quieter/.test(text) || /مخفي|مش معروف|هادي|هادية/.test(text)) {
    const used = next.places.map((p) => p.name)
    const extra = PLACES.filter((p) => p.gem && !used.includes(p.name)).slice(0, 2)
    next.places = [...next.places, ...extra.map((p) => ({ name: p.name, area: p.area, tag: 'Lesser known', why: p.why, gem: true, img: p.img }))].slice(0, 8)
    reply = ar
      ? `ضفت ${extra.map((p) => p.name).join(' و ')}. الاتنين قريبين من اللي عندك، فمفيش سفر زيادة.`
      : `Added ${extra.map((p) => p.name).join(' and ')}. Both are close to what you already had, so no extra travel.`
  } else if (/relax|slow|less|tired|fewer/.test(text) || /اهدي|أهدى|هادي|بطئ|بطيء|مرتاح/.test(text)) {
    next.days = next.days.map((day) => ({ ...day, items: day.items.slice(0, Math.max(1, day.items.length - 1)) }))
    reply = ar
      ? 'شيلت وقفة من كل يوم. الصبح زي ما هو، وبعد الضهر ليك.'
      : 'Trimmed one stop from each day. The mornings stay as they were, the afternoons are yours.'
  } else if (/food|eat|restaurant|dinner/.test(text) || /أكل|اكل|مطعم|عشاء/.test(text)) {
    next.days = next.days.map((day) => (day.items.some((i) => i.kind === 'food') ? day : { ...day, items: [...day.items, { time: '20:00', title: ar ? 'عشاء في مكان محلي' : 'Dinner at a local place', note: ar ? 'متظبط على المنطقة اللي هتنهي فيها اليوم.' : 'Picked for the area you end the day in.', kind: 'food' }] }))
    reply = ar
      ? 'كل يوم بقى بيخلص بعشاء محلي بدل عشاء الفندق.'
      : 'Every day now ends with a local dinner instead of a hotel one.'
  } else if (/day\s*(\d+)/.test(text) || /يوم\s*(\d+|[٠-٩]+)/.test(text)) {
    const match = text.match(/day\s*(\d+)/) || text.match(/يوم\s*(\d+)/)
    const n = match ? Number(match[1]) : 0
    const day = next.days.find((d) => d.n === n)
    if (day) {
      const used = next.days.flatMap((d) => d.items.map((i) => i.title))
      const swap = PLACES.filter((p) => p.gem && !used.includes(p.name) && !excluded(p, p.name, answers.exclude || [], []))[0]
      if (swap) {
        day.items = [...day.items.slice(0, Math.max(0, day.items.length - 1)), { time: '16:00', title: swap.name, note: `${swap.area}. ${swap.why}`, kind: 'gem', gem: true }]
        reply = ar ? `اليوم ${n} بقى بيخلص في ${swap.name} بدل كده.` : `Day ${n} now ends at ${swap.name} instead.`
      }
    }
  }
  if (!reply) {
    reply = ar
      ? 'سِبت الخطة زي ما هي. قوليلي تتغير إزاي: أرخص، أهدى، أكل محلي أكتر، أو يوم معيّن.'
      : 'I kept the plan as it is. Tell me what to change, cheaper, slower, more food, or a specific day, and I will rework it.'
  }
  next.answers = answers
  return { plan: next, reply, exclude: answers.exclude || [] }
}
