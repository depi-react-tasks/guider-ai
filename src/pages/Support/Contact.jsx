import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../../components/Navbar.jsx'
import Footer from '../../components/Footer.jsx'
import { PageHero, Field } from '../../components/ui.jsx'

const subjects = ['General Inquiry', 'Technical Support', 'Booking Inquiry', 'Tour Guides', 'AI Trip Planner', 'Hidden Gems & Contributions', 'Other']

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: 'Select a topic...', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const set = (key) => (event) => setForm({ ...form, [key]: event.target.value })

  const submit = (event) => {
    event.preventDefault()
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your full name.'
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) next.email = 'Please enter a valid email address.'
    if (form.subject === 'Select a topic...') next.subject = 'Please select a subject.'
    if (!form.message.trim()) next.message = 'Please enter your message before continuing.'
    setErrors(next)
    if (Object.keys(next).length === 0) setSent(true)
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />
      <PageHero eyebrow="Support" title="How Can We Help You?" subtitle="Have a question or need assistance? Send us a message and our team will get back to you." image="img/hero-cairo-v2.jpg" />

      <section className="container-page grid gap-8 py-10 lg:grid-cols-[1fr_320px]">
        {sent ? (
          <div className="card p-8 text-center">
            <span className="msym text-[40px] text-primary">check_circle</span>
            <h2 className="mt-2 text-xl font-bold text-primary-ink">Message Received (Demo)</h2>
            <p className="mt-2 text-sm text-ink-soft">Thank you for writing to Guider.</p>
            <p className="mx-auto mt-4 max-w-md rounded-lg bg-surface-low px-3 py-2 text-left text-xs leading-5 text-ink-soft"><span className="font-semibold text-ink">Demo only.</span> This form has no server behind it, so nothing was emailed and no one at Guider has seen your message.</p>
            <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
              <Link to="/home" className="btn-primary justify-center">Back to Home</Link>
              <Link to="/faqs" className="btn-outline justify-center">Browse FAQs</Link>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} className="card space-y-4 p-6">
            <div>
              <h1 className="text-xl font-bold text-primary-ink">Send Us a Message</h1>
              <p className="mt-1 text-sm text-ink-soft">No account required. Fields marked with * are required.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full Name" required error={errors.name}>
                <input value={form.name} onChange={set('name')} className="input py-2" />
              </Field>
              <Field label="Email Address" required error={errors.email}>
                <input value={form.email} onChange={set('email')} className="input py-2" />
              </Field>
            </div>
            <Field label="Subject" required error={errors.subject}>
              <select value={form.subject} onChange={set('subject')} className="input py-2">
                <option>Select a topic...</option>
                {subjects.map((item) => <option key={item}>{item}</option>)}
              </select>
            </Field>
            <Field label="Message" required error={errors.message}>
              <textarea rows="5" value={form.message} onChange={set('message')} className="input py-2" />
            </Field>
            <button type="submit" className="btn-primary w-full justify-center">Review Message</button>
          </form>
        )}

        <aside className="space-y-4">
          <div className="card p-5">
            <h2 className="text-sm font-bold text-primary-ink">Contact Channels</h2>
            <p className="mt-1 text-xs text-ink-soft">Reach our support team directly or connect through our official channels.</p>
            <div className="mt-3 space-y-2 text-sm">
              <p className="flex items-center gap-2"><span className="msym text-primary">mail</span> support@guider.example</p>
              <p className="flex items-center gap-2"><span className="msym text-primary">public</span> Social channels via the footer</p>
            </div>
          </div>
          <div className="card p-5">
            <h2 className="text-sm font-bold text-primary-ink">Looking for quick answers?</h2>
            <p className="mt-1 text-xs text-ink-soft">Browse the FAQ about booking requests, AI trip planning, and tour guides.</p>
            <Link to="/faqs" className="btn-outline mt-3 w-full justify-center">Browse FAQs <span className="msym text-[16px]">arrow_forward</span></Link>
          </div>
        </aside>
      </section>
      <Footer />
    </div>
  )
}
