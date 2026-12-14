import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../../components/Navbar.jsx'
import Footer from '../../components/Footer.jsx'
import { PageHero, EmptyState } from '../../components/ui.jsx'
import { faqGroups } from '../../data/faqs.js'

export default function Faqs() {
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState('All Questions')
  const [open, setOpen] = useState(null)

  const results = useMemo(
    () =>
      faqGroups
        .filter((section) => group === 'All Questions' || section.label === group)
        .map((section) => ({
          ...section,
          items: section.items.filter(
            (item) => !query || item.q.toLowerCase().includes(query.toLowerCase()) || item.a.toLowerCase().includes(query.toLowerCase()),
          ),
        }))
        .filter((section) => section.items.length > 0),
    [query, group],
  )

  const total = results.reduce((sum, section) => sum + section.items.length, 0)

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />
      <PageHero eyebrow="Help Center" title="Frequently Asked Questions" subtitle="Find answers to common questions about Guider, trip planning, bookings, and more." />

      <section className="container-page py-10">
        <div className="mx-auto max-w-3xl">
          <div className="flex items-center gap-2 rounded-full border border-outline bg-card p-2">
            <span className="msym pl-2 text-ink-muted">search</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search questions..." className="w-full bg-transparent px-1 py-2 text-sm focus:outline-none" />
            {query && <button type="button" onClick={() => setQuery('')} className="px-2 text-xs font-bold text-primary">Clear</button>}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={() => setGroup('All Questions')} className={group === 'All Questions' ? 'btn-primary px-3 py-1.5 text-xs' : 'btn-outline px-3 py-1.5 text-xs'}>All Questions</button>
            {faqGroups.map((section) => (
              <button key={section.id} type="button" onClick={() => setGroup(section.label)} className={group === section.label ? 'btn-primary px-3 py-1.5 text-xs' : 'btn-outline px-3 py-1.5 text-xs'}>
                {section.label}
              </button>
            ))}
          </div>

          <div className="mt-6 space-y-6">
            {total === 0 ? (
              <EmptyState icon="help_outline" title="No results found" text="We couldn’t find an answer matching your search. Try different keywords or contact our team." action={<Link to="/contact" className="btn-primary mt-2">Contact Us</Link>} />
            ) : (
              results.map((section) => (
                <div key={section.id}>
                  <h2 className="text-sm font-bold text-primary-ink">{section.label}</h2>
                  <div className="mt-2 divide-y divide-muted2 overflow-hidden rounded-2xl border border-muted2 bg-card">
                    {section.items.map((item) => {
                      const key = `${section.id}-${item.q}`
                      const isOpen = open === key
                      return (
                        <div key={key}>
                          <button type="button" onClick={() => setOpen(isOpen ? null : key)} className="flex w-full items-center justify-between gap-3 p-4 text-left">
                            <span className="text-sm font-semibold text-primary-ink">{item.q}</span>
                            <span className="msym text-ink-muted">{isOpen ? 'expand_less' : 'expand_more'}</span>
                          </button>
                          {isOpen && <p className="px-4 pb-4 text-sm text-ink-soft">{item.a}</p>}
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="mt-8 rounded-2xl bg-muted p-6 text-center">
            <h2 className="text-base font-bold text-primary-ink">Still need help?</h2>
            <p className="mt-1 text-sm text-ink-soft">Our support team is ready to assist with any question.</p>
            <Link to="/contact" className="btn-primary mt-4">Contact Us</Link>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}
