import { useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import Navbar from '../../components/Navbar.jsx'
import Footer from '../../components/Footer.jsx'
import { DestinationCard } from '../../components/cards.jsx'
import { PageHero, SectionHead, EmptyState } from '../../components/ui.jsx'
import { destinations, destinationCategories, cities } from '../../data/destinations.js'
import { useAuth } from '../../lib/auth.jsx'

const PAGE_SIZE = 6

export default function Explore() {
  const navigate = useNavigate()
  const { loggedIn } = useAuth()
  const [params] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') || '')
  const [city, setCity] = useState('All Cities in Egypt')
  const [category, setCategory] = useState('All Categories')
  const [sort, setSort] = useState('Most Popular')
  const [page, setPage] = useState(1)
  const [saved, setSaved] = useState([])

  const filtered = useMemo(() => {
    let list = destinations.filter((place) => {
      const matchQuery =
        !query ||
        place.name.toLowerCase().includes(query.toLowerCase()) ||
        place.city.toLowerCase().includes(query.toLowerCase())
      const matchCity = city === 'All Cities in Egypt' || place.city === city
      const matchCategory = category === 'All Categories' || place.category === category
      return matchQuery && matchCity && matchCategory
    })
    if (sort === 'Recently Added') list = [...list].sort((a, b) => (a.added < b.added ? 1 : -1))
    else list = [...list].sort((a, b) => b.popularity - a.popularity)
    return list
  }, [query, city, category, sort])

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const shown = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const clearAll = () => {
    setQuery('')
    setCity('All Cities in Egypt')
    setCategory('All Categories')
    setPage(1)
  }

  const onSave = (place) => {
    if (!loggedIn) {
      navigate(`/login?next=${encodeURIComponent(`/explore/${place.slug}?save=1`)}`)
      return
    }
    setSaved((list) => (list.includes(place.slug) ? list.filter((item) => item !== place.slug) : [...list, place.slug]))
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />
      <PageHero
        eyebrow="Explore"
        title="Discover Places Worth Exploring"
        subtitle="Explore Egypt’s iconic destinations, hidden gems, and unforgettable places."
        image="img/hero-nile-v2.jpg"
      >
        <div className="flex w-full max-w-2xl items-center gap-2 rounded-full bg-card p-2 shadow-hover">
          <span className="msym pl-2 text-ink-muted">search</span>
          <input
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setPage(1)
            }}
            placeholder="Search destinations, cities, or places..."
            className="w-full bg-transparent px-1 py-2 text-sm text-ink placeholder:text-ink-muted focus:outline-none"
          />
          {query && (
            <button type="button" onClick={clearAll} className="btn-primary px-4 py-2 text-xs">
              Clear
            </button>
          )}
        </div>
      </PageHero>

      <section className="container-page py-10">
        <SectionHead eyebrow="Explore by Categories" title="Pick a theme" />
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCategory('All Categories')}
            className={category === 'All Categories' ? 'btn-primary px-4 py-2 text-xs' : 'btn-outline px-4 py-2 text-xs'}
          >
            All Categories
          </button>
          {destinationCategories.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                setCategory(item.label)
                setPage(1)
              }}
              className={category === item.label ? 'btn-primary px-4 py-2 text-xs' : 'btn-outline px-4 py-2 text-xs'}
            >
              <span className="msym text-[16px]">{item.icon}</span> {item.label}
            </button>
          ))}
        </div>
      </section>

      <section className="container-page pb-14">
        <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
          <aside className="card h-fit p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-primary-ink">Filters</h3>
              <button type="button" onClick={clearAll} className="text-xs font-semibold text-primary">
                Clear All
              </button>
            </div>
            <div className="mt-4 space-y-4">
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-ink-soft">Location / City</span>
                <select value={city} onChange={(event) => setCity(event.target.value)} className="input py-2 text-sm">
                  <option>All Cities in Egypt</option>
                  {cities.map((name) => (
                    <option key={name}>{name}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-ink-soft">Category</span>
                <select value={category} onChange={(event) => setCategory(event.target.value)} className="input py-2 text-sm">
                  <option>All Categories</option>
                  {destinationCategories.map((item) => (
                    <option key={item.label}>{item.label}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-ink-soft">Sort by</span>
                <select value={sort} onChange={(event) => setSort(event.target.value)} className="input py-2 text-sm">
                  <option>Most Popular</option>
                  <option>Highest Rated</option>
                  <option>Recently Added</option>
                </select>
              </label>
            </div>
          </aside>

          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold text-primary-ink">Showing {filtered.length} destinations</p>
              <p className="text-xs text-ink-soft">Page {page} of {pages}</p>
            </div>

            {shown.length === 0 ? (
              <EmptyState
                title="No destinations found"
                text="We could not find any places matching your current search or filters. Try adjusting your keywords or clearing all filters."
                action={
                  <button type="button" onClick={clearAll} className="btn-primary mt-2">
                    Clear All Filters
                  </button>
                }
              />
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {shown.map((place) => (
                  <DestinationCard key={place.slug} place={place} saved={saved.includes(place.slug)} onSave={onSave} />
                ))}
              </div>
            )}

            {pages > 1 && (
              <div className="mt-8 flex items-center justify-center gap-2">
                <button type="button" onClick={() => setPage((p) => Math.max(1, p - 1))} className="btn-outline px-3 py-1.5 text-xs">
                  Previous
                </button>
                {Array.from({ length: pages }, (_, index) => index + 1).map((number) => (
                  <button
                    key={number}
                    type="button"
                    onClick={() => setPage(number)}
                    className={
                      number === page
                        ? 'h-8 w-8 rounded-full bg-primary text-xs font-bold text-white'
                        : 'h-8 w-8 rounded-full border border-outline text-xs font-semibold text-ink-soft'
                    }
                  >
                    {number}
                  </button>
                ))}
                <button type="button" onClick={() => setPage((p) => Math.min(pages, p + 1))} className="btn-outline px-3 py-1.5 text-xs">
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-card py-14">
        <div className="container-page">
          <SectionHead
            eyebrow="Curated Discovery"
            title="Discover Hidden Gems"
            subtitle="Go beyond the usual tourist spots and uncover places worth remembering."
            action={
              <Link to="/explore" className="flex items-center gap-1 text-sm font-semibold text-primary">
                Explore All Hidden Gems <span className="msym text-[18px]">arrow_forward</span>
              </Link>
            }
          />
          <div className="grid gap-5 md:grid-cols-3">
            {destinations
              .filter((place) => place.hiddenGem)
              .slice(0, 3)
              .map((place) => (
                <article key={place.slug} className="overflow-hidden rounded-2xl border border-muted2">
                  <img src={place.image} alt={place.name} className="h-40 w-full object-cover" />
                  <div className="p-4">
                    <span className="eyebrow text-teal">Hidden Gem</span>
                    <h3 className="mt-1 text-base font-bold text-primary-ink">{place.name}</h3>
                    <p className="mt-1 line-clamp-2 text-sm text-ink-soft">{place.short}</p>
                  </div>
                </article>
              ))}
          </div>
        </div>
      </section>

      <section className="container-page py-14">
        <SectionHead eyebrow="Why Guider?" title="From inspiration to a local-first itinerary" />
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { icon: 'explore', title: 'Discover Unique Destinations', text: 'Browse iconic landmarks alongside lesser-known oases, coastal coves, and cultural quarters across Egypt.' },
            { icon: 'verified_user', title: 'Find Trusted Local Tour Guides', text: 'Connect directly with vetted local historians and guides who bring each place’s stories to life.' },
            { icon: 'auto_awesome', title: 'Plan Personalized Travel with AI', text: 'Turn your saved Wishlist into a balanced day-by-day route tailored to your pace and interests.' },
          ].map((item) => (
            <div key={item.title} className="card p-6">
              <span className="msym text-primary">{item.icon}</span>
              <h3 className="mt-3 text-base font-bold text-primary-ink">{item.title}</h3>
              <p className="mt-1 text-sm text-ink-soft">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}
