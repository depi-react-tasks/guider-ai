import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../../components/Navbar.jsx'
import Footer from '../../components/Footer.jsx'
import { Breadcrumbs, EmptyState } from '../../components/ui.jsx'
import { getSavedDestinations, removeDestination } from '../../lib/demoStore.js'
import { destinations } from '../../data/destinations.js'

// Saved entries only carry the slug, so the card always shows the current photo and copy.
const withCurrentData = (item) => {
  const live = destinations.find((entry) => entry.slug === item.slug)
  if (!live) return item
  return { ...item, title: live.name, meta: `${live.city} - ${live.category}`, image: live.image }
}

export default function Wishlist() {
  const [items, setItems] = useState(() => getSavedDestinations().map(withCurrentData))

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />
      <div className="container-page pt-6">
        <Breadcrumbs items={[{ label: 'My Account', to: '/account' }, { label: 'Wishlist' }]} />
      </div>
      <section className="container-page py-8">
        <h1 className="text-2xl font-bold text-primary-ink">Wishlist</h1>
        <p className="mt-1 text-sm text-ink-soft">Places you saved while exploring. Saved on this device only in the demo.</p>

        {items.length === 0 ? (
          <div className="mt-6">
            <EmptyState
              icon="favorite"
              title="Nothing saved yet."
              text="Open a destination and choose Save to Wishlist. It shows up here, and on your account overview."
              action={<Link to="/explore" className="btn-primary mt-2">Explore Destinations</Link>}
            />
          </div>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {items.map((item) => (
              <div key={item.slug} className="card overflow-hidden">
                {item.image ? (
                  <img src={item.image} alt="" className="h-40 w-full object-cover" />
                ) : (
                  <div className="flex h-40 w-full items-center justify-center bg-primary">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/10 font-headline text-xl font-semibold text-white">
                      {item.title.split(' ').map((part) => part[0]).slice(0, 2).join('')}
                    </span>
                  </div>
                )}
                <div className="p-5">
                  <p className="text-xs text-ink-soft">{item.meta}</p>
                  <h2 className="mt-1 text-lg font-bold text-primary-ink">{item.title}</h2>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Link to={`/explore/${item.slug}`} className="btn-primary px-3 py-1.5 text-xs">View Destination</Link>
                    <button
                      type="button"
                      onClick={() => setItems(removeDestination(item.slug).map(withCurrentData))}
                      className="btn-outline px-3 py-1.5 text-xs"
                    >
                      <span className="msym text-[16px]">heart_minus</span> Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
      <Footer />
    </div>
  )
}
