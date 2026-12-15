import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar.jsx'
import Footer from '../../components/Footer.jsx'
import { buildPlan } from '../../lib/planner/engine.js'
import { loadPlan, savePlan, requestEdit, requestPlan } from '../../lib/planner/client.js'
import { govName } from '../../lib/planner/places.js'

const shortDate = (iso) => {
  if (!iso) return ''
  const [year, month, day] = String(iso).split('-').map(Number)
  if (!year || !month || !day) return iso
  return new Date(year, month - 1, day).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

const CHIPS = ['Make it cheaper', 'Add something lesser known', 'Slow it down', 'More local food', 'Change day 2']

const KIND_ICON = { sight: 'account_balance', gem: 'diamond', food: 'restaurant', move: 'directions_car', rest: 'spa' }

// What the tags in answers.exclude mean to a traveller.
const EXCLUDED_LABEL = {
  'History & Culture': 'heritage sites',
  'Religious Sites': 'religious sites',
  'Museums & Art': 'museums',
  Shopping: 'markets and shopping',
  'Nature & Wildlife': 'nature',
  'Food & Local Cuisine': 'food stops',
  Adventure: 'adventure stops',
}

// Only a photo of the actual place goes on a card. Where there is none, the
// card says where it is instead of borrowing another monument's picture.
const SCENE = {
  Cairo: 'img/hero-cairo-v2.jpg',
  Giza: 'img/place-giza-v2.jpg',
  Luxor: 'img/place-karnak-v2.jpg',
  Aswan: 'img/hero-nubian-v2.jpg',
  'Red Sea': 'img/place-marsa-alam-v2.jpg',
  'South Sinai': 'img/place-ras-mohammed-v2.jpg',
  Matrouh: 'img/hero-siwa-v2.jpg',
  Fayoum: 'img/gem-fayoum-v2.jpg',
  Alexandria: 'img/place-alexandria-v2.jpg',
  'New Valley': 'img/place-white-desert-v2.jpg',
}

// A place card is either a photograph with its text under it, or a text card
// in the team palette. A place with no true photograph gets no empty frame:
// the text is the card.
function PlaceCard({ place, gov }) {
  const [failed, setFailed] = useState(false)
  const hasPhoto = Boolean(place.img) && !failed
  return (
    <div className={'flex h-full flex-col overflow-hidden rounded-lg border bg-card ' + (place.gem ? 'border-gold' : 'border-outline')}>
      {hasPhoto ? (
        <div className="relative">
          <img src={place.img} alt={place.name} loading="lazy" decoding="async" onError={() => setFailed(true)} className="h-24 w-full shrink-0 object-cover" />
          {place.gem && (
            <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-gold px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-on-gold">
              <span className="msym text-[13px]">diamond</span> Lesser known
            </span>
          )}
        </div>
      ) : (
        <div className={'flex items-center justify-between gap-2 px-4 py-3 ' + (place.gem ? 'bg-gold-container text-on-gold-container' : 'bg-primary-container text-on-primary-container')}>
          <span className="text-[11px] font-bold uppercase tracking-[0.08em]">{place.area || gov || 'Egypt'}</span>
          <span className="msym text-[18px]">{place.gem ? 'diamond' : 'place'}</span>
        </div>
      )}
      <div className="flex flex-col gap-1 p-4">
        {place.userPicked ? (
          <span className="inline-flex w-fit items-center gap-1 rounded-full bg-primary-container px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary-ink">
            <span className="msym text-[13px]">push_pin</span> Your pick
          </span>
        ) : place.unverified ? (
          <span className="inline-flex w-fit items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ink-soft">
            <span className="msym text-[13px]">auto_awesome</span> AI suggestion
          </span>
        ) : place.gem ? (
          <span className="inline-flex w-fit items-center gap-1 rounded-full bg-gold-container px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-on-gold-container">
            <span className="msym text-[13px]">diamond</span> Lesser known
          </span>
        ) : (
          <span className="text-xs font-semibold text-teal">{place.tag}</span>
        )}
        <h3 className="font-headline text-base font-bold text-ink">{place.name}</h3>
        <p className="line-clamp-3 text-xs leading-5 text-ink-soft">{place.why}</p>
      </div>
    </div>
  )
}

export default function Itinerary() {
  const navigate = useNavigate()
  const [plan, setPlan] = useState(() => loadPlan() || buildPlan({ cities: ['Cairo', 'Luxor'], travellers: 2, interests: ['History & Culture'], who: 'couple', budgetLevel: 'mid', tripKind: 'history', govs: [], food: 'some', firstVisit: 'first', pace: 'balanced', mobility: 'none', transport: 'flight', earlyBird: 'early' }))
  const [active, setActive] = useState(1)
  const [showAllPlaces, setShowAllPlaces] = useState(true)
  const [saved, setSaved] = useState(false)
  const [draft, setDraft] = useState('')
  const [reply, setReply] = useState('')
  const [working, setWorking] = useState(false)
  const [waking, setWaking] = useState(false)

  const answers = plan.answers || {}
  const dateLabel = answers.start && answers.end ? `${shortDate(answers.start)} - ${shortDate(answers.end)}` : 'Dates to be set'
  const day = plan.days.find((d) => d.n === active) || plan.days[0]
  // The places section follows the day tabs. "All places" shows the whole
  // trip; picking a day shows that day's stops in the order the day visits
  // them, and the lesser-known count describes whichever set is on screen.
  const dayPlaceNames = day.items
    .filter((item) => item.kind === 'sight' || item.kind === 'gem')
    .map((item) => item.title.toLowerCase().trim())
  const shownPlaces = showAllPlaces
    ? plan.places
    : dayPlaceNames
        .map((name) => plan.places.find((place) => place.name.toLowerCase().trim() === name || place.name.toLowerCase().includes(name) || name.includes(place.name.toLowerCase().trim())))
        .filter(Boolean)
  const gems = useMemo(() => shownPlaces.filter((p) => p.gem), [plan, showAllPlaces, active])

  // the hero follows the day too, when that day's first stop has a photograph
  const heroPhoto = (() => {
    if (!showAllPlaces) {
      const first = day.items.find((item) => item.img || item.kind === 'sight' || item.kind === 'gem')
      const card = first && plan.places.find((place) => place.name.toLowerCase().trim() === first.title.toLowerCase().trim())
      if (card && card.img) return card.img
    }
    return (plan.places.find((place) => place.img) || {}).img || SCENE[plan.govs[0]] || 'img/hero-nile-v2.jpg'
  })()
  // Each day belongs to the governorate of its first real stop, counted once,
  // so the route can never claim more days than the trip has.
  const route = plan.days.reduce((groups, item) => {
    const stop = item.items.find((entry) => entry.gov && entry.kind !== 'move')
    const key = stop ? govName(stop.gov) : 'On the road'
    const found = groups.find((group) => group.gov === key)
    const names = item.items.filter((entry) => entry.kind === 'sight' || entry.kind === 'gem').map((entry) => entry.title)
    if (found) {
      found.days.push(item.n)
      found.stops.push(...names)
    } else {
      groups.push({ gov: key, days: [item.n], stops: names })
    }
    return groups
  }, [])

  const apply = (next) => {
    setPlan(next)
    savePlan(next)
  }

  // Same answers, different trip: the previous places are handed back as
  // "avoid" and the variation goes up, so the next plan is not this one again.
  const another = async () => {
    if (working) return
    setWorking(true)
    setWaking(false)
    setReply('')
    const next = await requestPlan(plan.answers || {}, () => setWaking(true), {
      variation: (plan.variation || 0) + 1,
      avoid: (plan.places || []).map((place) => place.name),
    })
    apply(next)
    setActive(1)
    setShowAllPlaces(true)
    setWorking(false)
  }

  const changeAnswers = () => {
    const payload = encodeURIComponent(JSON.stringify(plan.answers || {}))
    navigate(`/planner?a=${payload}`)
  }

  const edit = async (instruction) => {
    const text = (instruction || draft).trim()
    if (!text || working) return
    setWorking(true)
    setReply('')
    setWaking(false)
    const result = await requestEdit(plan, text, () => setWaking(true))
    apply(result.plan)
    setReply(result.reply)
    setDraft('')
    setWorking(false)
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />
      <main className="container-page flex flex-col gap-8 py-10">
        <section className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-secondary-container px-3 py-1 text-xs font-semibold text-on-secondary-container">
              <span className="msym text-[15px]">auto_awesome</span>
              Your Personalized Trip Is Ready!
            </span>
            <h1 className="font-headline text-3xl font-bold text-ink md:text-4xl">{plan.title}</h1>
            <p className="mt-1 max-w-3xl text-sm text-ink-soft">{plan.summary}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={another} disabled={working} className="inline-flex items-center gap-1.5 rounded border border-primary bg-card px-4 py-2.5 text-sm font-semibold text-primary-ink hover:bg-primary-container disabled:opacity-60">
              <span className="msym text-[18px]">{working ? 'progress_activity' : 'refresh'}</span> {working ? 'Building another…' : 'Show me another plan'}
            </button>
            <button type="button" onClick={changeAnswers} className="inline-flex items-center gap-1.5 rounded border border-outline bg-card px-4 py-2.5 text-sm font-semibold text-ink hover:bg-surface-low">
              <span className="msym text-[18px]">tune</span> Change the answers
            </button>
            <button type="button" onClick={() => setSaved(true)} className="inline-flex items-center gap-1.5 rounded bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary-ink">
              <span className="msym text-[18px]">bookmark</span> {saved ? 'Trip Saved' : 'Save Trip'}
            </button>
          </div>
        </section>

        <section className="card grid grid-cols-12 items-center gap-6 p-6">
          <div className="col-span-12 overflow-hidden rounded-lg bg-surface-low md:col-span-4">
            <img
              src={heroPhoto}
              alt=""
              decoding="async"
              onError={(event) => { event.currentTarget.style.display = 'none' }}
              className="aspect-[4/3] w-full bg-primary-container object-cover"
            />
          </div>
          <div className="col-span-12 flex flex-col gap-4 md:col-span-8">
            <dl className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {[
                ['Destinations', plan.govs.join(' · '), false],
                ['Dates', dateLabel, false],
                ['Travellers', `${answers.travellers || 2}`, false],
                ['Est. Budget', plan.budget.total, true],
              ].map(([label, value, gold]) => (
                <div key={label}>
                  <dt className="text-xs font-semibold text-ink-soft">{label}</dt>
                  <dd className={'font-headline text-base font-bold ' + (gold ? 'text-gold' : 'text-ink')}>{value}</dd>
                </div>
              ))}
            </dl>
            {(answers.exclude || []).length > 0 && (
              <p className="flex items-center gap-1.5 rounded-lg bg-surface-low px-3 py-2 text-xs font-semibold text-primary-ink">
                <span className="msym text-[15px]">block</span>
                Left out of this plan: {(answers.exclude || []).map((tag) => EXCLUDED_LABEL[tag] || tag).join(', ')}
              </p>
            )}
            <p className="flex items-center gap-1.5 rounded-lg bg-muted px-3 py-2 text-xs text-ink-soft">
              <span className="msym text-[15px] text-teal">{plan.source === 'ai' ? 'bolt' : 'offline_bolt'}</span>
              {plan.source === 'ai'
                ? 'Built by the AI from your answers. Nothing here is booked.'
                : plan.source === 'quota'
                  ? 'The AI has used its daily allowance, so this plan came from the planner’s own rules. Nothing here is booked.'
                  : 'Built from your answers by the planner’s offline rules. Nothing here is booked.'}
              {(plan.places || []).some((place) => place.unverified)
                ? ' Places marked “AI suggestion” come from the model, not from our checked list.'
                : ''}
            </p>
          </div>
        </section>

        <div className="grid grid-cols-12 items-start gap-8">
          <div className="col-span-12 flex flex-col gap-8 lg:col-span-8">
            <section className="card p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-headline text-xl font-bold text-ink">Daily Schedule</h2>
                <div className="flex flex-wrap items-center gap-1">
                  {plan.days.map((item) => (
                    <button
                      key={item.n}
                      type="button"
                      onClick={() => { setActive(item.n); setShowAllPlaces(false) }}
                      className={
                        active === item.n && !showAllPlaces
                          ? 'rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground'
                          : 'rounded-full bg-surface-low px-3 py-1.5 text-xs font-semibold text-ink hover:bg-muted'
                      }
                    >
                      Day {item.n}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setShowAllPlaces(true)}
                    className={
                      showAllPlaces
                        ? 'rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground'
                        : 'rounded-full border border-outline px-3 py-1.5 text-xs font-semibold text-ink hover:bg-muted'
                    }
                  >
                    All places
                  </button>
                </div>
              </div>
              <div className="mt-4 flex flex-col gap-3 border-t border-outline pt-4">
                <div>
                  <h3 className="text-base font-bold text-ink">Day {day.n} — {day.title}{day.date ? ` · ${shortDate(day.date)}` : ''}</h3>
                  <ul className="mt-3 space-y-3 text-sm">
                    {day.items.map((item, index) => (
                      <li key={`${item.time}-${index}`} className="flex gap-3">
                        <span className="w-12 shrink-0 font-semibold tabular-nums text-primary-ink">{item.time}</span>
                        <span className="flex-1">
                          <span className="flex flex-wrap items-center gap-1.5 font-semibold text-ink">
                            <span className={'msym text-[16px] ' + (item.kind === 'gem' ? 'text-gold' : 'text-teal')}>{KIND_ICON[item.kind] || 'place'}</span>
                            {item.title}
                            {item.userPicked ? (
                              <span className="rounded-full bg-primary-container px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary-ink">Your pick</span>
                            ) : item.unverified ? (
                              <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ink-soft">AI suggestion</span>
                            ) : null}
                            {item.kind === 'gem' && <span className="rounded-full bg-gold-container px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-on-gold-container">Lesser known</span>}
                          </span>
                          <span className="mt-0.5 block text-xs leading-5 text-ink-soft">{item.note}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            <section className="flex flex-col gap-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-headline text-xl font-bold text-ink">{showAllPlaces ? 'Places picked for you' : `Day ${day.n} places`}</h2>
                <span className="text-xs text-ink-soft">
                  {gems.length} lesser-known {gems.length === 1 ? 'place' : 'places'} {showAllPlaces ? 'on this trip' : 'today'}
                </span>
              </div>
              <div className="grid auto-rows-fr items-stretch gap-4 sm:grid-cols-3">
                {shownPlaces.map((place) => (
                  <PlaceCard key={place.name} place={place} gov={plan.govs[0]} />
                ))}
                {!showAllPlaces && shownPlaces.length < 3 && (
                  <div className="flex flex-col justify-center gap-1 rounded-lg border border-dashed border-outline bg-surface-low p-4 text-xs text-ink-soft">
                    <span className="font-semibold text-ink">{shownPlaces.length === 0 ? 'A travel day' : 'A short day on purpose'}</span>
                    <span>
                      {shownPlaces.length === 0
                        ? 'Nothing is booked today. Ask the planner to add something if you would rather not have a free day.'
                        : 'The rest of the day is yours: the plan keeps the mornings full and the afternoons open.'}
                    </span>
                  </div>
                )}
              </div>
            </section>

            <div className="grid gap-6 md:grid-cols-2">
              <section className="card flex flex-col gap-4 p-6">
                <div>
                  <h2 className="font-headline text-lg font-bold text-ink">Estimated Budget</h2>
                  <p className="text-xs text-ink-soft">For {answers.travellers || 2} travellers, {plan.days.length} days.</p>
                </div>
                <dl className="flex flex-col gap-2 text-sm">
                  {plan.budget.lines.map((line) => (
                    <div key={line.label} className="flex justify-between gap-2">
                      <dt className="text-ink-soft">{line.label}</dt>
                      <dd className="font-medium tabular-nums text-ink">{line.amount}</dd>
                    </div>
                  ))}
                  <div className="flex justify-between gap-2 border-t border-outline pt-2 font-headline text-base font-bold text-primary-ink">
                    <dt>Estimated Total</dt>
                    <dd className="tabular-nums">{plan.budget.total} ({plan.budget.perPerson} / person)</dd>
                  </div>
                </dl>
                <p className="text-xs text-ink-soft">{plan.budget.note}</p>
              </section>

              <section className="card p-6">
                <h2 className="font-headline text-lg font-bold text-ink">Where you will be</h2>
                <p className="mt-1 text-xs text-ink-soft">The route in order, with the days you spend in each governorate.</p>
                <ul className="mt-3 flex flex-col gap-3 text-sm">
                  {route.map((group) => (
                    <li key={group.gov} className="border-b border-outline pb-3 last:border-0 last:pb-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-ink">{group.gov}</span>
                        <span className="text-xs text-ink-soft">{group.days.length} {group.days.length === 1 ? 'day' : 'days'}</span>
                      </div>
                      {group.stops.length > 0 && <p className="mt-1 text-xs leading-5 text-ink-soft">{group.stops.join(' · ')}</p>}
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <section className="card p-6">
              <h2 className="font-headline text-lg font-bold text-ink">Before you go</h2>
              <ul className="mt-3 space-y-2 text-sm text-ink-soft">
                {plan.notes.map((note) => (
                  <li key={note} className="flex gap-2"><span className="msym text-[16px] text-teal">info</span>{note}</li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="col-span-12 lg:col-span-4">
            <div id="trip-assistant" className="sticky top-24 flex flex-col overflow-hidden rounded-xl border border-teal/40 bg-card shadow-[var(--shadow-card)]">
              <div className="flex items-center justify-between gap-2 bg-primary px-4 py-3 text-primary-foreground">
                <div className="flex items-center gap-2">
                  <span className="msym text-[18px] text-gold">auto_awesome</span>
                  <h2 className="font-headline text-sm font-bold">Change anything</h2>
                </div>
                <span className="rounded-full bg-teal px-2 py-0.5 text-[11px] font-semibold text-white">Context active</span>
              </div>
              <div className="flex flex-col gap-3 bg-surface px-4 py-4">
                <p className="text-xs text-ink-soft">Tell the planner what to change and it reworks the plan itself, not just the chat.</p>
                <div className="flex flex-wrap gap-1.5">
                  {CHIPS.map((chip) => (
                    <button key={chip} type="button" onClick={() => edit(chip)} disabled={working} className="rounded-full border border-outline bg-card px-2.5 py-1 text-[11px] font-semibold text-ink-soft hover:border-primary hover:text-primary disabled:opacity-50">
                      {chip}
                    </button>
                  ))}
                </div>
                <textarea
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' && !event.shiftKey) {
                      event.preventDefault()
                      edit()
                    }
                  }}
                  rows={2}
                  placeholder="e.g. keep day 3 but end it somewhere quiet"
                  className="input text-sm"
                />
                <button type="button" onClick={() => edit()} disabled={working} className="btn-primary justify-center text-sm">
                  {working ? (waking ? 'Waking the AI…' : 'Reworking…') : 'Update the plan'}
                </button>
                {reply && (
                  <p className="rounded-lg border border-teal/30 bg-secondary-container px-3 py-2 text-xs text-on-secondary-container">{reply}</p>
                )}
              </div>
            </div>
          </aside>
        </div>

        <section className="card flex flex-wrap items-center justify-between gap-4 border border-outline p-6">
          <div>
            <h2 className="font-headline text-xl font-bold text-ink">Happy with this plan?</h2>
            <p className="mt-1 text-sm text-ink-soft">
              Turn it into a booking request. We carry over {plan.govs.join(' and ')}, {dateLabel} and {answers.travellers || 2} travellers, and you only add your contact details.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={changeAnswers} className="inline-flex items-center gap-1.5 rounded border border-outline bg-card px-4 py-2.5 text-sm font-semibold text-ink hover:bg-surface-low">
              <span className="msym text-[18px]">tune</span> Change the plan
            </button>
            <button type="button" onClick={() => navigate(`/planner/book?cities=${encodeURIComponent(plan.govs.join(','))}&start=${answers.start || ''}&end=${answers.end || ''}&travellers=${answers.travellers || 2}`)} className="btn-primary">
              <span className="msym text-[18px]">check_circle</span> Yes, I want this trip
            </button>
          </div>
        </section>
      </main>

      {saved && (
        <div className="fixed bottom-6 right-6 z-50 rounded-md bg-success px-4 py-3 text-sm font-semibold text-white shadow-lg">
          Your trip has been saved successfully!
        </div>
      )}
      <Footer />
    </div>
  )
}
