import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Navbar from '../../components/Navbar.jsx'
import Footer from '../../components/Footer.jsx'
import { Breadcrumbs, Stepper, Field } from '../../components/ui.jsx'
import { findGuide } from '../../data/guides.js'
import { useAuth } from '../../lib/auth.jsx'
import { addBookingRequest, makeBookingRef, formatRequestDate } from '../../lib/demoStore.js'
import PersonPhoto, { initialsOf } from '../../components/PersonPhoto.jsx'

const steps = ['Guide Request Details', 'Review Summary', 'Request Submitted']

export default function GuideBooking() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { user, loggedIn } = useAuth()
  const guide = findGuide(slug)
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    date: '',
    duration: 'Full Day (8 Hours)',
    travellers: '2',
    language: 'English',
    meeting: '',
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    notes: '',
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(null)

  if (!guide) {
    return (
      <div className="flex min-h-screen flex-col bg-surface">
        <Navbar />
        <div className="container-page py-24 text-center">
          <h1 className="text-2xl font-bold text-primary-ink">Guide not found</h1>
          <Link to="/guides" className="btn-primary mt-6">Back to Tour Guides</Link>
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
            <h1 className="mt-2 text-xl font-bold text-primary-ink">Sign in to book this guide</h1>
            <p className="mt-2 text-sm text-ink-soft">You will return right to {guide.name}’s profile to complete your booking request.</p>
            <button type="button" onClick={() => navigate(`/login?next=${encodeURIComponent(`/guides/${guide.slug}/book`)}`)} className="btn-primary mt-6 w-full justify-center">
              Log In & Continue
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
    if (!form.meeting.trim()) next.meeting = 'Please specify a preferred meeting location.'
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
      ref: makeBookingRef('GDR-G-2026'),
      type: 'guide',
      title: `${guide.name} — ${guide.specialization || 'Private Guide'}`,
      slug: guide.slug,
      date: form.date,
      travellers: form.travellers,
      duration: form.duration,
      language: form.language,
      meeting: form.meeting,
      city: guide.city,
    })
    setSubmitted(entry)
    setStep(3)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />
      <div className="container-page pt-6">
        <Breadcrumbs items={[{ label: 'Tour Guides', to: '/guides' }, { label: guide.name, to: `/guides/${guide.slug}` }, { label: 'Guide Booking Request' }]} />
      </div>
      <div className="container-page py-8">
        <Stepper steps={steps} current={step} />

        {step === 1 && (
          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
            <div className="card p-6">
              <h1 className="text-2xl font-bold text-primary-ink">Request a Private Tour Guide</h1>
              <p className="mt-1 text-sm text-ink-soft">Independent guide booking request. No payment is collected upfront.</p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Field label="Preferred Date" required error={errors.date}>
                  <input type="date" value={form.date} onChange={set('date')} className="input py-2" />
                </Field>
                <Field label="Duration" required>
                  <select value={form.duration} onChange={set('duration')} className="input py-2">
                    <option>Half Day (4 Hours)</option>
                    <option>Full Day (8 Hours)</option>
                    <option>Multi-Day (2+ Days)</option>
                  </select>
                </Field>
                <Field label="Number of Travelers" required>
                  <input type="number" min="1" max="12" value={form.travellers} onChange={set('travellers')} className="input py-2" />
                </Field>
                <Field label="Preferred Language" required>
                  <select value={form.language} onChange={set('language')} className="input py-2">
                    {guide.languages.map((item) => <option key={item}>{item}</option>)}
                  </select>
                </Field>
                <Field label="Meeting Location" required error={errors.meeting}>
                  <input value={form.meeting} onChange={set('meeting')} className="input py-2" placeholder="Karnak Temple Main Entrance" />
                </Field>
                <Field label="Full Name" required error={errors.name}>
                  <input value={form.name} onChange={set('name')} className="input py-2" />
                </Field>
                <Field label="Email Address" required error={errors.email}>
                  <input value={form.email} onChange={set('email')} className="input py-2" />
                </Field>
                <Field label="Phone Number" required error={errors.phone}>
                  <input value={form.phone} onChange={set('phone')} className="input py-2" placeholder="+20 ..." />
                </Field>
              </div>
              <div className="mt-4">
                <Field label="Additional Notes (Optional)">
                  <textarea rows="3" value={form.notes} onChange={set('notes')} className="input py-2" placeholder="Tell the guide about any special requests..." />
                </Field>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <Link to={`/guides/${guide.slug}`} className="btn-outline"><span className="msym text-[18px]">arrow_back</span> Back to Guide Profile</Link>
                <button type="button" onClick={next} className="btn-primary">Continue to Booking Summary <span className="msym text-[18px]">arrow_forward</span></button>
              </div>
            </div>
            <aside className="card h-fit p-5">
              <PersonPhoto
                src={guide.image}
                name={guide.name}
                alt={guide.name}
                className="h-32 w-full rounded-xl object-cover object-[center_12%]"
                fallback={
                  <div className="flex h-32 w-full items-center justify-center rounded-xl bg-primary">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/10 font-headline text-xl font-semibold text-white">
                      {initialsOf(guide.name)}
                    </span>
                  </div>
                }
              />
              <p className="mt-3 text-xs text-ink-soft">{guide.city}, Egypt</p>
              <h3 className="text-sm font-bold text-primary-ink">{guide.name}</h3>
              <p className="mt-1 text-xs font-semibold text-teal">{guide.specialization}</p>
            </aside>
          </div>
        )}

        {step === 2 && (
          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
            <div className="card p-6">
              <h1 className="text-2xl font-bold text-primary-ink">Review Guide Booking Request</h1>
              <p className="mt-1 text-sm text-ink-soft">Confirm your details before sending your request to {guide.name}.</p>
              <dl className="mt-6 divide-y divide-muted2 text-sm">
                {[
                  ['Selected Guide', `${guide.name} (${guide.city})`],
                  ['Preferred Date', formatRequestDate(form.date)],
                  ['Duration', form.duration],
                  ['Travelers & Language', `${form.travellers} Travelers - ${form.language}`],
                  ['Meeting Location', form.meeting],
                  ['Contact Name', form.name],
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
                Your booking request will be sent to the guide for review. Your booking is not confirmed until the request is accepted.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <button type="button" onClick={() => setStep(1)} className="btn-outline"><span className="msym text-[18px]">edit</span> Edit Details</button>
                <button type="button" onClick={submit} className="btn-primary">Submit Booking Request</button>
              </div>
            </div>
            <aside className="card h-fit p-5">
              <span className="eyebrow text-teal">Request, not a booking</span>
              <p className="mt-2 text-sm text-ink-soft">No payment is taken now. {guide.name} reviews your date and accepts or rejects the request.</p>
            </aside>
          </div>
        )}

        {step === 3 && (
          <div className="mx-auto mt-6 max-w-2xl">
            <div className="card p-8 text-center">
              <span className="msym text-[40px] text-gold">hourglass_top</span>
              <h1 className="mt-2 text-2xl font-bold text-primary-ink">Your Guide Booking Request Has Been Submitted!</h1>
              <p className="mt-2 text-sm text-ink-soft">Thank you! Your request has been received. You’ll be notified once its status is updated.</p>
              <p className="mx-auto mt-4 max-w-md rounded-lg bg-surface-low px-3 py-2 text-left text-xs leading-5 text-ink-soft"><span className="font-semibold text-ink">Demo only.</span> Nothing was sent to {guide.name.split(' ')[0]} and no booking exists on a server. The reference below is sample data.</p>
              <div className="mt-6 rounded-2xl bg-muted p-5 text-left">
                <dl className="space-y-3 text-sm">
                  {[
                    ['Booking Reference', submitted?.ref || 'GDR-G-2026-0000'],
                    ['Booking Status', 'Pending'],
                    ['Selected Guide', `${guide.name} (${guide.city})`],
                    ['Date & Travelers', `${formatRequestDate(submitted?.date || form.date)} - ${submitted?.travellers || form.travellers} Travelers`],
                    ['Meeting Location', submitted?.meeting || form.meeting],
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
                <Link to="/guides" className="btn-outline justify-center">Back to Tour Guides</Link>
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  )
}
