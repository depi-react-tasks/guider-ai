import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import Navbar from '../../components/Navbar.jsx'
import Footer from '../../components/Footer.jsx'
import { Breadcrumbs, Stepper, Field } from '../../components/ui.jsx'
import { useAuth } from '../../lib/auth.jsx'
import { addBookingRequest, makeBookingRef, formatRequestDate } from '../../lib/demoStore.js'

const steps = ['Trip & Dates', 'Review Summary', 'Request Submitted']

const shortDate = (iso) => {
  if (!iso) return ''
  const [year, month, day] = String(iso).split('-').map(Number)
  if (!year || !month || !day) return iso
  return new Date(year, month - 1, day).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export default function PlanBooking() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const { user } = useAuth()

  const cities = params.get('cities') || 'Cairo,Luxor'
  const start = params.get('start') || ''
  const end = params.get('end') || ''
  const travellers = params.get('travellers') || '2'
  const cityLabel = cities.split(',').join(' & ')

  const nights = (() => {
    if (!start || !end) return ''
    const a = new Date(start)
    const b = new Date(end)
    const diff = Math.round((b - a) / 86400000)
    if (!Number.isFinite(diff) || diff < 0) return ''
    return `${diff + 1} Days`
  })()

  const dateLabel = start && end ? `${shortDate(start)} - ${shortDate(end)}` : 'Dates not set in the plan'

  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    date: start,
    travellers,
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    notes: '',
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(null)

  const set = (key) => (event) => setForm({ ...form, [key]: event.target.value })

  const validate = () => {
    const next = {}
    if (!form.date) next.date = 'Please select a preferred date.'
    if (!form.name.trim()) next.name = 'Full name is required.'
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) next.email = 'Valid email address is required.'
    if (!form.phone.trim()) next.phone = 'Phone number is required.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const goNext = () => {
    if (step === 1 && !validate()) return
    setStep(step + 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const submit = () => {
    // Demo only: the request stays in this browser so My Booking Requests can show it.
    const entry = addBookingRequest({
      ref: makeBookingRef('GDR-2026'),
      type: 'plan',
      title: `AI itinerary: ${cityLabel}`,
      slug: `ai-plan-${start || 'trip'}`,
      date: form.date,
      travellers: form.travellers,
      duration: nights || 'Flexible',
      destination: cityLabel,
      meta: [
        cityLabel,
        `Preferred Date: ${formatRequestDate(form.date)}`,
        nights,
        `${form.travellers} Travelers`,
      ]
        .filter(Boolean)
        .join(' - '),
      note: 'Your itinerary booking request is waiting for review.',
    })
    setSubmitted(entry)
    setStep(3)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />
      <div className="container-page pt-6">
        <Breadcrumbs items={[{ label: 'AI Trip Planner', to: '/planner' }, { label: 'Your Itinerary', to: `/planner/itinerary?cities=${encodeURIComponent(cities)}&start=${start}&end=${end}&travellers=${travellers}` }, { label: 'Booking Request' }]} />
      </div>

      <div className="container-page py-8">
        <Stepper steps={steps} current={step} />

        {step === 1 && (
          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
            <div className="card p-6">
              <h1 className="text-2xl font-bold text-primary-ink">Book the Trip You Planned</h1>
              <p className="mt-1 text-sm text-ink-soft">
                We carried over the destinations, dates and travelers from your itinerary. Add your contact details to send the request.
              </p>

              <h2 className="mt-6 text-sm font-bold text-primary-ink">From your itinerary</h2>
              <dl className="mt-3 grid gap-3 rounded-xl bg-surface-low p-4 text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-xs text-ink-soft">Destinations</dt>
                  <dd className="font-semibold text-primary-ink">{cityLabel}</dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-soft">Dates</dt>
                  <dd className="font-semibold text-primary-ink">{dateLabel}</dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-soft">Travelers</dt>
                  <dd className="font-semibold text-primary-ink">{travellers} Travelers</dd>
                </div>
              </dl>

              <h2 className="mt-6 text-sm font-bold text-primary-ink">Request details</h2>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <Field label="Preferred Start Date" required error={errors.date}>
                  <input type="date" value={form.date} onChange={set('date')} className="input py-2" />
                </Field>
                <Field label="Number of Travelers" required>
                  <input type="number" min="1" max="12" value={form.travellers} onChange={set('travellers')} className="input py-2" />
                </Field>
              </div>

              <h2 className="mt-6 text-sm font-bold text-primary-ink">Contact Details</h2>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <Field label="Full Name" required error={errors.name}>
                  <input value={form.name} onChange={set('name')} className="input py-2" placeholder="Your full name" />
                </Field>
                <Field label="Email Address" required error={errors.email}>
                  <input value={form.email} onChange={set('email')} className="input py-2" placeholder="you@example.com" />
                </Field>
                <Field label="Phone Number" required error={errors.phone}>
                  <input value={form.phone} onChange={set('phone')} className="input py-2" placeholder="+20 ..." />
                </Field>
              </div>
              <div className="mt-4">
                <Field label="Additional Notes (Optional)">
                  <textarea rows="3" value={form.notes} onChange={set('notes')} className="input py-2" placeholder="Anything you want changed in the plan?" />
                </Field>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <button type="button" onClick={() => navigate(-1)} className="btn-outline">
                  <span className="msym text-[18px]">arrow_back</span> Back to Itinerary
                </button>
                <button type="button" onClick={goNext} className="btn-primary">
                  Continue to Review <span className="msym text-[18px]">arrow_forward</span>
                </button>
              </div>
            </div>

            <aside className="card h-fit overflow-hidden">
              <img src="img/hero-cairo-v2.jpg" alt="" className="h-36 w-full object-cover" />
              <div className="p-5">
                <p className="text-xs text-ink-soft">{nights || 'Flexible dates'}</p>
                <h3 className="mt-1 text-sm font-bold text-primary-ink">{cityLabel}</h3>
                <p className="mt-3 text-xs text-ink-soft">Budget in your plan was an estimate, not a confirmed price.</p>
              </div>
            </aside>
          </div>
        )}

        {step === 2 && (
          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
            <div className="card p-6">
              <h1 className="text-2xl font-bold text-primary-ink">Review Your Booking Request</h1>
              <p className="mt-1 text-sm text-ink-soft">Please check your trip and contact details before submitting.</p>

              <dl className="mt-6 divide-y divide-muted2 text-sm">
                {[
                  ['Trip', `AI itinerary: ${cityLabel}`],
                  ['Duration', nights || 'Flexible'],
                  ['Preferred Date', formatRequestDate(form.date)],
                  ['Travelers', `${form.travellers} Travelers`],
                  ['Full Name', form.name],
                  ['Email & Phone', `${form.email} - ${form.phone}`],
                  ['Additional Notes', form.notes || 'None provided'],
                ].map(([label, value]) => (
                  <div key={label} className="flex flex-wrap justify-between gap-2 py-3">
                    <dt className="text-ink-soft">{label}</dt>
                    <dd className="font-semibold text-primary-ink">{value}</dd>
                  </div>
                ))}
              </dl>

              <p className="mt-4 flex items-start gap-2 rounded-xl bg-muted p-3 text-xs text-ink-soft">
                <span className="msym text-[16px] text-teal">schedule</span>
                Your request will wait for review. You’ll see any status update in My Booking Requests.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <button type="button" onClick={() => setStep(1)} className="btn-outline">
                  <span className="msym text-[18px]">edit</span> Edit Details
                </button>
                <button type="button" onClick={submit} className="btn-primary">Confirm Booking Request</button>
              </div>
            </div>
            <aside className="card h-fit p-5">
              <span className="eyebrow text-teal">Request, not a booking</span>
              <p className="mt-2 text-sm text-ink-soft">No payment is taken now, and nothing is sent to an organiser in this demo.</p>
            </aside>
          </div>
        )}

        {step === 3 && (
          <div className="mx-auto mt-6 max-w-2xl">
            <div className="card p-8 text-center">
              <span className="msym text-[40px] text-gold">hourglass_top</span>
              <h1 className="mt-2 text-2xl font-bold text-primary-ink">Your Booking Request Has Been Submitted!</h1>
              <p className="mt-2 text-sm text-ink-soft">The itinerary is now a booking request. You can follow its status in My Booking Requests.</p>
              <p className="mx-auto mt-4 max-w-md rounded-lg bg-surface-low px-3 py-2 text-left text-xs leading-5 text-ink-soft"><span className="font-semibold text-ink">Demo only.</span> Nothing was sent to an organiser and no booking exists on a server. The reference below is sample data.</p>
              <div className="mt-6 rounded-2xl bg-muted p-5 text-left">
                <dl className="space-y-3 text-sm">
                  {[
                    ['Booking Reference', submitted?.ref || 'GDR-2026-0000'],
                    ['Booking Status', 'Pending Review'],
                    ['Selected Trip', `AI itinerary: ${cityLabel}`],
                    ['Date & Travelers', `${formatRequestDate(submitted?.date || form.date)} - ${submitted?.travellers || form.travellers} Travelers`],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-3">
                      <dt className="text-ink-soft">{label}</dt>
                      <dd className="font-semibold text-primary-ink">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
                <Link to="/account/bookings" className="btn-primary justify-center">View My Booking Requests</Link>
                <Link
                  to={`/planner/itinerary?cities=${encodeURIComponent(cities)}&start=${start}&end=${end}&travellers=${travellers}`}
                  className="btn-outline justify-center"
                >
                  Back to Itinerary
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  )
}
