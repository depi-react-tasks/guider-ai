import { useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import Navbar from '../../components/Navbar.jsx'
import Footer from '../../components/Footer.jsx'
import { Breadcrumbs, Stepper, Field } from '../../components/ui.jsx'
import { findTrip } from '../../data/trips.js'
import { useAuth } from '../../lib/auth.jsx'
import { addBookingRequest, makeBookingRef, formatRequestDate } from '../../lib/demoStore.js'

const steps = ['Booking Request', 'Review Summary', 'Request Submitted']

export default function BookingRequest() {
  const { slug } = useParams()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const { user, loggedIn } = useAuth()
  const trip = findTrip(slug)

  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    date: params.get('date') || '',
    travellers: params.get('travellers') || '2',
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    notes: '',
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(null)

  if (!trip) {
    return (
      <div className="flex min-h-screen flex-col bg-surface">
        <Navbar />
        <div className="container-page py-24 text-center">
          <h1 className="text-2xl font-bold text-primary-ink">Trip not found</h1>
          <Link to="/trips" className="btn-primary mt-6">Back to Trips</Link>
        </div>
        <Footer />
      </div>
    )
  }

  if (!loggedIn) {
    return (
      <div className="flex min-h-screen flex-col bg-surface">
        <Navbar />
        <div className="container-page py-20">
          <div className="card mx-auto max-w-lg p-8 text-center">
            <span className="msym text-[32px] text-primary">lock</span>
            <h1 className="mt-2 text-xl font-bold text-primary-ink">Sign in to request this booking</h1>
            <p className="mt-2 text-sm text-ink-soft">You will return directly to {trip.name} to complete your request.</p>
            <button
              type="button"
              onClick={() => {
                const query = params.toString()
                navigate(`/login?next=${encodeURIComponent(`/trips/${trip.slug}/book${query ? `?${query}` : ''}`)}`)
              }}
              className="btn-primary mt-6 w-full justify-center"
            >
              Log In & Continue Booking
            </button>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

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

  const next = () => {
    if (step === 1 && !validate()) return
    setStep(step + 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const submit = () => {
    // Demo only: the request is kept in this browser so My Booking Requests can show it.
    const entry = addBookingRequest({
      ref: makeBookingRef('GDR-2026'),
      type: 'trip',
      title: trip.name,
      slug: trip.slug,
      date: form.date,
      travellers: form.travellers,
      duration: trip.durationLong,
      destination: trip.destination,
      price: trip.price,
    })
    setSubmitted(entry)
    setStep(3)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />
      <div className="container-page pt-6">
        <Breadcrumbs items={[{ label: 'Trips', to: '/trips' }, { label: trip.name, to: `/trips/${trip.slug}` }, { label: 'Booking Request' }]} />
      </div>

      <div className="container-page py-8">
        <Stepper steps={steps} current={step} />

        {step === 1 && (
          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
            <div className="card p-6">
              <h1 className="text-2xl font-bold text-primary-ink">Request Your Trip Booking</h1>
              <p className="mt-1 text-sm text-ink-soft">Complete your trip preferences and contact details. No payment is required now.</p>

              <h2 className="mt-6 text-sm font-bold text-primary-ink">Trip Information</h2>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <Field label="Preferred Date" required error={errors.date}>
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
                  <textarea rows="3" value={form.notes} onChange={set('notes')} className="input py-2" placeholder="Tell us about any special requests or additional information..." />
                </Field>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <Link to={`/trips/${trip.slug}`} className="btn-outline">
                  <span className="msym text-[18px]">arrow_back</span> Back to Trip Details
                </Link>
                <button type="button" onClick={next} className="btn-primary">
                  Continue to Booking Summary <span className="msym text-[18px]">arrow_forward</span>
                </button>
              </div>
            </div>

            <aside className="card h-fit overflow-hidden">
              <img src={trip.image} alt={trip.name} className="h-36 w-full object-cover" />
              <div className="p-5">
                <p className="text-xs text-ink-soft">{trip.destination} - {trip.durationLong}</p>
                <h3 className="mt-1 text-sm font-bold text-primary-ink">{trip.name}</h3>
                <p className="mt-3 text-lg font-bold text-primary">${trip.price} <span className="text-xs font-semibold text-ink-soft">per traveler</span></p>
              </div>
            </aside>
          </div>
        )}

        {step === 2 && (
          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
            <div className="card p-6">
              <h1 className="text-2xl font-bold text-primary-ink">Review Your Booking Request</h1>
              <p className="mt-1 text-sm text-ink-soft">Please review your trip and contact details before submitting your request.</p>

              <dl className="mt-6 divide-y divide-muted2 text-sm">
                {[
                  ['Trip', `${trip.name} (${trip.destination})`],
                  ['Duration & Price', `${trip.durationLong} - $${trip.price} per traveler`],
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
                Your booking request will be sent for review. You’ll receive an update once it’s accepted or rejected.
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
              <p className="mt-2 text-sm text-ink-soft">No payment is taken now. The organiser reviews your date and travellers, then accepts or rejects the request.</p>
            </aside>
          </div>
        )}

        {step === 3 && (
          <div className="mx-auto mt-6 max-w-2xl">
            <div className="card p-8 text-center">
              <span className="msym text-[40px] text-gold">hourglass_top</span>
              <h1 className="mt-2 text-2xl font-bold text-primary-ink">Your Booking Request Has Been Submitted!</h1>
              <p className="mt-2 text-sm text-ink-soft">Thank you! We’ve received your request. You’ll be notified once its status is updated.</p>
              <p className="mx-auto mt-4 max-w-md rounded-lg bg-surface-low px-3 py-2 text-left text-xs leading-5 text-ink-soft"><span className="font-semibold text-ink">Demo only.</span> Nothing was sent to an organiser and no booking exists on a server. The reference below is sample data.</p>
              <div className="mt-6 rounded-2xl bg-muted p-5 text-left">
                <dl className="space-y-3 text-sm">
                  {[
                    ['Booking Reference', submitted?.ref || 'GDR-2026-0000'],
                    ['Booking Status', 'Pending Review'],
                    ['Selected Trip', trip.name],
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
                <Link to="/trips" className="btn-outline justify-center">Back to Trips</Link>
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  )
}
