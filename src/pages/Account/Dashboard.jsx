import { Link } from 'react-router-dom'
import Navbar from '../../components/Navbar.jsx'
import Footer from '../../components/Footer.jsx'
import { StatusBadge, Breadcrumbs } from '../../components/ui.jsx'
import { useAuth } from '../../lib/auth.jsx'
import { bookingRequests, savedAiTrips, wishlist, contributions } from '../../data/bookings.js'
import { getSavedDestinations, getGems, getBookingRequests, formatRequestDate } from '../../lib/demoStore.js'
import { destinations } from '../../data/destinations.js'

const tabs = [
  { label: 'Overview', icon: 'dashboard', to: '/account' },
  { label: 'My Trips', icon: 'luggage', to: '/account/trips' },
  { label: 'Wishlist', icon: 'favorite', to: '/account/wishlist' },
  { label: 'My Booking Requests', icon: 'event_note', to: '/account/bookings' },
  { label: 'My Contributions', icon: 'auto_awesome', to: '/account' },
  { label: 'Share a Hidden Gem', icon: 'add_location_alt', to: '/account/share-gem' },
]

export default function Dashboard() {
  const { user, signOut } = useAuth()
  const pending = [...getBookingRequests(), ...bookingRequests].filter((item) => item.status === 'pending')
  const recentRequest = pending[0]
  const savedHere = getSavedDestinations().map((item) => {
    const live = destinations.find((entry) => entry.slug === item.slug)
    return live ? { ...item, title: live.name, meta: `${live.city} - ${live.category}`, image: live.image } : item
  })
  const wishlistItems = [...savedHere, ...wishlist.filter((item) => !savedHere.some((saved) => saved.slug === item.slug))]
  const gemItems = getGems().map((gem) => ({
    city: gem.city,
    status: 'pending',
    title: gem.title,
    note: 'Your recommendation has been submitted and is currently pending review.',
  }))
  const contributionItems = [...gemItems, ...contributions]

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />
      <div className="container-page pt-6">
        <Breadcrumbs items={[{ label: 'My Account' }]} />
      </div>

      <section className="container-page py-8">
        <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
          <aside className="card h-fit p-4">
            <div className="flex items-center gap-3 border-b border-muted2 pb-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-container text-sm font-bold text-primary-ink">
                {(user?.name || 'Nadia El-Masry').split(' ').map((part) => part[0]).slice(0, 2).join('')}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-primary-ink">{user?.name || 'Nadia El-Masry'}</p>
                <p className="truncate text-xs text-ink-soft">{user?.email || 'nadia.elmasry@example.com'}</p>
              </div>
            </div>
            <nav className="mt-3 flex flex-col gap-1">
              {tabs.map((tab) => (
                <Link
                  key={tab.label}
                  to={tab.to}
                  className={
                    tab.label === 'Overview'
                      ? 'flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-xs font-bold text-white'
                      : 'flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-ink-soft hover:bg-muted'
                  }
                >
                  <span className="msym text-[18px]">{tab.icon}</span> {tab.label}
                </Link>
              ))}
              <button type="button" onClick={signOut} className="mt-2 flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-danger hover:bg-muted">
                <span className="msym text-[18px]">logout</span> Logout
              </button>
            </nav>
          </aside>

          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-primary-ink">Welcome Back, {(user?.name || 'Nadia').split(' ')[0]}</h1>
              <p className="mt-1 text-sm text-ink-soft">Manage your trips, saved destinations, booking requests, and contributions all in one place.</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-4">
              {[
                { icon: 'luggage', label: 'My Trips', value: savedAiTrips.length + 1, to: '/account/trips' },
                { icon: 'favorite', label: 'Wishlist Items', value: wishlist.length, to: '/account' },
                { icon: 'event_note', label: 'Pending Requests', value: pending.length, to: '/account/bookings' },
                { icon: 'auto_awesome', label: 'Contributions', value: contributions.length, to: '/account' },
              ].map((stat) => (
                <Link key={stat.label} to={stat.to} className="card p-4 hover:shadow-hover">
                  <span className="msym text-primary">{stat.icon}</span>
                  <p className="mt-2 text-2xl font-bold text-primary-ink">{stat.value}</p>
                  <p className="text-xs text-ink-soft">{stat.label}</p>
                </Link>
              ))}
            </div>

            <div className="card p-5">
              <h2 className="text-sm font-bold text-primary-ink">Recent Activity</h2>
              <ul className="mt-3 space-y-3 text-sm">
                <li className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-ink-soft">
                    {recentRequest
                      ? `Pending review - ${recentRequest.type === 'guide' ? 'Guide' : 'Trip'} Booking Request: ${recentRequest.title}${recentRequest.date ? ` (${formatRequestDate(recentRequest.date)})` : ''}`
                      : 'No pending booking requests'}
                  </span>
                  <Link to="/account/bookings" className="text-xs font-bold text-primary">View Details</Link>
                </li>
                <li className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-ink-soft">Accepted - Trip Booking: Giza Plateau & Grand Museum Heritage</span>
                  <Link to="/account/bookings" className="text-xs font-bold text-primary">View Trip</Link>
                </li>
              </ul>
            </div>

            <div className="card p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-primary-ink">My Trips</h2>
                <Link to="/account/trips" className="text-xs font-bold text-primary">Saved AI Trips ({savedAiTrips.length})</Link>
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {savedAiTrips.map((trip) => (
                  <div key={trip.slug} className="rounded-xl border border-muted2 p-4">
                    <p className="text-xs text-ink-soft">{trip.area} - {trip.days}</p>
                    <p className="mt-1 text-sm font-bold text-primary-ink">{trip.title}</p>
                    <p className="mt-1 text-xs text-ink-soft">{trip.dates} - Est. {trip.budget}</p>
                    <div className="mt-3 flex gap-2">
                      <Link to="/planner/itinerary" className="btn-outline px-3 py-1 text-xs">View Trip</Link>
                      <Link to="/planner" className="btn-soft px-3 py-1 text-xs">Edit</Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-primary-ink">Wishlist</h2>
                <Link to="/account/wishlist" className="text-xs font-bold text-primary">View Wishlist</Link>
              </div>
              <ul className="mt-3 divide-y divide-muted2">
                {wishlistItems.slice(0, 3).map((item) => (
                  <li key={item.title} className="flex items-center gap-3 py-3">
                    {item.image ? (
                      <img src={item.image} alt="" className="h-12 w-16 rounded-lg object-cover" />
                    ) : (
                      <span className="flex h-12 w-16 items-center justify-center rounded-lg bg-primary text-xs font-semibold text-white">
                        {item.title.split(' ').map((part) => part[0]).slice(0, 2).join('')}
                      </span>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-primary-ink">{item.title}</p>
                      <p className="text-xs text-ink-soft">{item.meta}</p>
                    </div>
                    <Link to={item.type === 'guide' ? `/guides/${item.slug}` : `/explore/${item.slug}`} className="text-xs font-bold text-primary">
                      {item.type === 'guide' ? 'View Profile' : 'View Destination'}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-primary-ink">My Contributions</h2>
                <Link to="/account/share-gem" className="btn-outline px-3 py-1.5 text-xs"><span className="msym text-[16px]">add_location_alt</span> Share a Hidden Gem</Link>
              </div>
              <ul className="mt-3 space-y-3">
                {contributionItems.map((item) => (
                  <li key={item.title} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-muted2 p-3">
                    <div>
                      <p className="text-xs text-ink-soft">{item.city}</p>
                      <p className="text-sm font-bold text-primary-ink">{item.title}</p>
                      <p className="text-xs text-ink-soft">{item.note}</p>
                    </div>
                    <StatusBadge status={item.status} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}
