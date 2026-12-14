import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../../components/Navbar.jsx'
import Footer from '../../components/Footer.jsx'
import { Breadcrumbs, Field } from '../../components/ui.jsx'
import { addGem } from '../../lib/demoStore.js'

export default function ShareGem() {
  const [form, setForm] = useState({ name: '', city: '', category: 'Hidden Gems', description: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [review, setReview] = useState(false)

  const set = (key) => (event) => setForm({ ...form, [key]: event.target.value })

  const submit = (event) => {
    event.preventDefault()
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter the place name.'
    if (!form.city.trim()) next.city = 'Please enter the city or area.'
    if (!form.description.trim()) next.description = 'Please add a short description.'
    setErrors(next)
    if (Object.keys(next).length === 0) setReview(true)
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />
      <div className="container-page pt-6">
        <Breadcrumbs items={[{ label: 'My Account', to: '/account' }, { label: 'Share a Hidden Gem' }]} />
      </div>
      <section className="container-page py-8">
        <div className="mx-auto max-w-2xl">
          <h1 className="text-2xl font-bold text-primary-ink">Share a Hidden Gem</h1>
          <p className="mt-1 text-sm text-ink-soft">Recommend a lesser-known place worth exploring. Submissions are reviewed before publishing.</p>

          {sent ? (
            <div className="card mt-6 p-8 text-center">
              <span className="msym text-[40px] text-gold">hourglass_top</span>
              <h2 className="mt-2 text-xl font-bold text-primary-ink">Your Hidden Gem has been submitted successfully!</h2>
              <p className="mt-2 text-sm text-ink-soft">Thank you for sharing your discovery with the Guider community. Your recommendation is now pending review.</p>
              <p className="mx-auto mt-4 max-w-md rounded-lg bg-surface-low px-3 py-2 text-left text-xs leading-5 text-ink-soft"><span className="font-semibold text-ink">Demo only.</span> There is no review queue in this demo, so this stays pending and nothing is published.</p>
              <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
                <Link to="/account" className="btn-primary justify-center">View My Contributions</Link>
                <button type="button" onClick={() => { setSent(false); setForm({ name: '', city: '', category: 'Hidden Gems', description: '' }) }} className="btn-outline justify-center">Share another place</button>
              </div>
            </div>
          ) : (
            review ? (
            <div className="card mt-6 space-y-4 p-6">
              <h2 className="text-lg font-bold text-primary-ink">Review Submission</h2>
              <p className="text-sm text-ink-soft">Check the details below, then submit your recommendation.</p>
              <dl className="space-y-3 rounded-2xl bg-muted p-5 text-sm">
                {[
                  ['Place Name', form.name],
                  ['Location / City', form.city],
                  ['Category', form.category],
                  ['Description', form.description],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4">
                    <dt className="text-ink-soft">{label}</dt>
                    <dd className="max-w-[60%] text-right font-semibold text-primary-ink">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex flex-wrap justify-between gap-2">
                <button type="button" onClick={() => setReview(false)} className="btn-outline"><span className="msym text-[18px]">edit</span> Edit Details</button>
                <button
                  type="button"
                  onClick={() => {
                    addGem({ title: form.name, city: form.city, category: form.category, description: form.description })
                    setSent(true)
                  }}
                  className="btn-primary"
                >Submit Recommendation</button>
              </div>
            </div>
            ) : (
            <form onSubmit={submit} className="card mt-6 space-y-4 p-6">
              <Field label="Place Name" required error={errors.name}>
                <input value={form.name} onChange={set('name')} className="input py-2" placeholder="Tunis Village Pottery Alley" />
              </Field>
              <Field label="Location / City" required error={errors.city}>
                <input value={form.city} onChange={set('city')} className="input py-2" placeholder="Fayoum" />
              </Field>
              <Field label="Category" required>
                <select value={form.category} onChange={set('category')} className="input py-2">
                  <option>Hidden Gems</option>
                  <option>Nature</option>
                  <option>Historical Sites</option>
                  <option>Beaches</option>
                </select>
              </Field>
              <Field label="Description" required error={errors.description}>
                <textarea rows="4" value={form.description} onChange={set('description')} className="input py-2" placeholder="What makes this place worth the trip?" />
              </Field>
              <div className="rounded-xl border border-dashed border-outline p-6 text-center text-xs text-ink-soft">
                <span className="msym text-[24px] text-ink-muted">add_photo_alternate</span>
                <p className="mt-1">Photo upload isn’t wired up in this demo, so no file is read or sent.</p>
              </div>
              <div className="flex flex-wrap justify-between gap-2">
                <Link to="/account" className="btn-outline">Cancel</Link>
                <button type="submit" className="btn-primary">Continue to Review</button>
              </div>
            </form>
            )
          )}
        </div>
      </section>
      <Footer />
    </div>
  )
}
