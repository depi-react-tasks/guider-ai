import { useMemo, useState } from 'react'
import Navbar from '../../components/Navbar.jsx'
import Footer from '../../components/Footer.jsx'
import { TripCard } from '../../components/cards.jsx'
import { PageHero, SectionHead, EmptyState } from '../../components/ui.jsx'
import { trips, tripCategories } from '../../data/trips.js'

const priceBands = ['Any Price', 'Under $300', '$300 - $600', '$600+']
const durations = ['Any Duration', '1-2 Days', '3-4 Days', '5+ Days']
const destinationsList = ['All Destinations', 'Luxor to Aswan', 'Cairo & Giza', 'Farafra Oasis', 'Dahab', 'Siwa Oasis', 'Sinai', 'Aswan']

export default function Trips() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All Categories')
  const [destination, setDestination] = useState('All Destinations')
  const [duration, setDuration] = useState('Any Duration')
  const [price, setPrice] = useState('Any Price')
  const [sort, setSort] = useState('Most Popular')

  const filtered = useMemo(() => {
    let list = trips.filter((trip) => {
      const matchQuery =
        !query ||
        trip.name.toLowerCase().includes(query.toLowerCase()) ||
        trip.destination.toLowerCase().includes(query.toLowerCase())
      const matchCategory = category === 'All Categories' || trip.category === category
      const matchDestination = destination === 'All Destinations' || trip.destination === destination
      const days = Number(trip.duration.split(' ')[0])
      const matchDuration =
        duration === 'Any Duration' ||
        (duration === '1-2 Days' && days <= 2) ||
        (duration === '3-4 Days' && days >= 3 && days <= 4) ||
        (duration === '5+ Days' && days >= 5)
      const matchPrice =
        price === 'Any Price' ||
        (price === 'Under $300' && trip.price < 300) ||
        (price === '$300 - $600' && trip.price >= 300 && trip.price <= 600) ||
        (price === '$600+' && trip.price > 600)
      return matchQuery && matchCategory && matchDestination && matchDuration && matchPrice
    })
    if (sort === 'Price: Low to High') list = [...list].sort((a, b) => a.price - b.price)
    else if (sort === 'Price: High to Low') list = [...list].sort((a, b) => b.price - a.price)
    else if (sort === 'Recently Added') list = [...list].sort((a, b) => (a.added < b.added ? 1 : -1))
    else list = [...list].sort((a, b) => b.popularity - a.popularity)
    return list
  }, [query, category, destination, duration, price, sort])

  const clearAll = () => {
    setQuery('')
    setCategory('All Categories')
    setDestination('All Destinations')
    setDuration('Any Duration')
    setPrice('Any Price')
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />
      <PageHero
        eyebrow="Trips"
        title="Find Your Next Unforgettable Journey"
        subtitle="Explore curated trips, discover new destinations, and find the perfect experience for your next adventure."
        image="img/hero-nubian-v2.jpg"
      >
        <div className="flex w-full max-w-xl items-center gap-2 rounded-full bg-card p-2 shadow-hover">
          <span className="msym pl-2 text-ink-muted">search</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search trips or destinations..."
            className="w-full bg-transparent px-1 py-2 text-sm text-ink placeholder:text-ink-muted focus:outline-none"
          />
          <span className="btn-primary px-4 py-2 text-xs">Search</span>
        </div>
      </PageHero>

      <section className="container-page py-12">
        <SectionHead eyebrow="Popular Trips" title="Explore experiences travelers love" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {trips.slice(0, 3).map((trip) => (
            <TripCard key={trip.slug} trip={trip} />
          ))}
        </div>
      </section>

      <section className="container-page pb-6">
        <SectionHead eyebrow="Browse" title="Browse trips by category" />
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCategory('All Categories')}
            className={category === 'All Categories' ? 'btn-primary px-4 py-2 text-xs' : 'btn-outline px-4 py-2 text-xs'}
          >
            All Categories
          </button>
          {tripCategories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={category === item ? 'btn-primary px-4 py-2 text-xs' : 'btn-outline px-4 py-2 text-xs'}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      <section className="container-page pb-14">
        <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
          <aside className="card h-fit p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-primary-ink">Filter Trips</h3>
              <button type="button" onClick={clearAll} className="text-xs font-semibold text-primary">Clear All</button>
            </div>
            <div className="mt-4 space-y-4">
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-ink-soft">Destination</span>
                <select value={destination} onChange={(event) => setDestination(event.target.value)} className="input py-2 text-sm">
                  {destinationsList.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-ink-soft">Duration</span>
                <select value={duration} onChange={(event) => setDuration(event.target.value)} className="input py-2 text-sm">
                  {durations.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-ink-soft">Price Range</span>
                <select value={price} onChange={(event) => setPrice(event.target.value)} className="input py-2 text-sm">
                  {priceBands.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
            </div>
          </aside>

          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold text-primary-ink">Showing {filtered.length} curated trips</p>
              <select value={sort} onChange={(event) => setSort(event.target.value)} className="input w-auto py-2 text-xs">
                <option>Most Popular</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Recently Added</option>
              </select>
            </div>
            {filtered.length === 0 ? (
              <EmptyState
                icon="luggage"
                title="No trips match your filters"
                text="Try adjusting your duration, price range, or destination filters to discover more curated trips."
                action={<button type="button" onClick={clearAll} className="btn-primary mt-2">Clear All Filters</button>}
              />
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((trip) => <TripCard key={trip.slug} trip={trip} />)}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-card py-14">
        <div className="container-page">
          <SectionHead eyebrow="Why Choose Guider?" title="Requests, not instant bookings" />
          <div className="grid gap-4 md:grid-cols-4">
            {[
              { icon: 'verified', title: 'Curated Travel Experiences', text: 'Thoughtfully paced itineraries crafted by regional travel specialists.' },
              { icon: 'explore', title: 'Discover Unique Destinations', text: 'Reach hidden oases, coastal reefs, and historic quarters effortlessly.' },
              { icon: 'auto_awesome', title: 'Personalized Travel', text: 'Tailor group size, preferred dates, and special requests directly.' },
              { icon: 'event_available', title: 'Easy Booking Requests', text: 'Submit a request in minutes with no upfront payment required.' },
            ].map((item) => (
              <div key={item.title} className="card p-5">
                <span className="msym text-primary">{item.icon}</span>
                <h3 className="mt-2 text-sm font-bold text-primary-ink">{item.title}</h3>
                <p className="mt-1 text-xs text-ink-soft">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
