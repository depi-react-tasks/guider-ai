import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../../components/Navbar.jsx'
import Footer from '../../components/Footer.jsx'
import { Breadcrumbs, StatusBadge, EmptyState } from '../../components/ui.jsx'
import { bookingRequests } from '../../data/bookings.js'
import { getBookingRequests, formatRequestDate } from '../../lib/demoStore.js'

const tabs = ['pending', 'accepted', 'rejected']

const metaLine = (item) =>
  item.meta ||
  [
    item.destination || item.city,
    item.date ? `Preferred Date: ${formatRequestDate(item.date)}` : '',
    item.duration,
    item.travellers ? `${item.travellers} Travelers` : '',
  ]
    .filter(Boolean)
    .join(' - ')

const fallbackNote = {
  pending: 'Your request is waiting for review.',
  accepted: 'Your booking request has been accepted.',
  rejected: 'Unfortunately, your booking request was not accepted.',
}

export default function Bookings() {
  const [tab, setTab] = useState('pending')
  const [openRef, setOpenRef] = useState(null)

  // Requests submitted in this browser come first; the rest are the demo account's samples.
  const stored = getBookingRequests()
  const all = [...stored, ...bookingRequests]
  const list = all.filter((item) => item.status === tab)

  const details = (item) => {
    const rows = [
      ['Booking Reference', item.ref],
      ['Status', item.status === 'pending' ? 'Pending review' : item.status === 'accepted' ? 'Accepted' : 'Not accepted'],
      ['Preferred Date', formatRequestDate(item.date) || item.date || 'See summary'],
      ['Travelers', item.travellers ? `${item.travellers} Travelers` : 'See summary'],
    ]
    if (item.type === 'guide') {
      if (item.duration) rows.push(['Duration', item.duration])
      if (item.language) rows.push(['Language', item.language])
      if (item.meeting) rows.push(['Meeting Location', item.meeting])
    } else {
      if (item.duration) rows.push(['Duration', item.duration])
      if (item.destination) rows.push(['Route', item.destination])
    }
    return rows
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />
      <div className="container-page pt-6">
        <Breadcrumbs items={[{ label: 'My Account', to: '/account' }, { label: 'My Booking Requests' }]} />
      </div>
      <section className="container-page py-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-primary-ink">My Booking Requests</h1>
            <p className="mt-1 text-sm text-ink-soft">Track your independent tour guide and curated trip requests.</p>
          </div>
          <div className="flex gap-2">
            <Link to="/guides" className="btn-outline px-3 py-1.5 text-xs">Browse Guides</Link>
            <Link to="/trips" className="btn-outline px-3 py-1.5 text-xs">Browse Trips</Link>
          </div>
        </div>

        <p className="mt-4 rounded-lg bg-surface-low px-3 py-2 text-xs leading-5 text-ink-soft">
          <span className="font-semibold text-ink">Demo only.</span> Requests you submit here are saved in this browser only. Nothing was sent to an organiser or guide, and no one reviews them.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {tabs.map((item) => {
            const count = all.filter((request) => request.status === item).length
            return (
              <button
                key={item}
                type="button"
                onClick={() => setTab(item)}
                className={tab === item ? 'btn-primary px-4 py-2 text-xs capitalize' : 'btn-outline px-4 py-2 text-xs capitalize'}
              >
                {item} ({count})
              </button>
            )
          })}
        </div>

        <div className="mt-5 space-y-4">
          {list.length === 0 ? (
            <EmptyState icon="event_note" title={`No ${tab} booking requests yet`} text="When you send a request it shows up here with its status." />
          ) : (
            list.map((item) => (
              <article key={item.ref} className="card p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold text-ink-soft">{item.type === 'guide' ? 'Guide' : 'Trip'} Booking Ref: {item.ref}</p>
                  <StatusBadge status={item.status} />
                </div>
                <h2 className="mt-2 text-base font-bold text-primary-ink">{item.title}</h2>
                <p className="mt-1 text-xs text-ink-soft">{metaLine(item)}</p>
                <p className="mt-2 text-sm text-ink-soft">{item.note || fallbackNote[item.status]}</p>

                {openRef === item.ref && (
                  <dl className="mt-3 space-y-2 rounded-xl bg-muted p-4 text-sm">
                    {details(item).map(([label, value]) => (
                      <div key={label} className="flex flex-wrap justify-between gap-2">
                        <dt className="text-ink-soft">{label}</dt>
                        <dd className="font-semibold text-primary-ink">{value}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                <div className="mt-3 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setOpenRef(openRef === item.ref ? null : item.ref)}
                    className="text-xs font-bold text-primary"
                  >
                    {openRef === item.ref ? 'Hide Details' : 'View Details'}
                  </button>
                  {item.type === 'guide' ? (
                    <Link to={`/guides/${item.slug}`} className="text-xs font-bold text-primary">View Guide</Link>
                  ) : (
                    <Link to={`/trips/${item.slug}`} className="text-xs font-bold text-primary">View Trip</Link>
                  )}
                </div>
              </article>
            ))
          )}
        </div>
      </section>
      <Footer />
    </div>
  )
}
