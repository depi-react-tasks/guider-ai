import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Navbar from '../../components/Navbar.jsx'
import Footer from '../../components/Footer.jsx'
import { Breadcrumbs } from '../../components/ui.jsx'
import { findDestination } from '../../data/destinations.js'
import { useAuth } from '../../lib/auth.jsx'
import { saveDestination } from '../../lib/demoStore.js'

export default function DestinationDetails() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { loggedIn } = useAuth()
  const place = findDestination(slug)
  const [params] = useSearchParams()
  // Coming back from login after tapping Save: the item is saved already.
  const [saved, setSaved] = useState(params.get('save') === '1')

  if (!place) {
    return (
      <div className="flex min-h-screen flex-col bg-surface">
        <Navbar />
        <div className="container-page py-24 text-center">
          <h1 className="text-2xl font-bold text-primary-ink">Destination not found</h1>
          <Link to="/explore" className="btn-primary mt-6">Back to Explore</Link>
        </div>
        <Footer />
      </div>
    )
  }

  const wishlistItem = {
    slug: place?.slug,
    title: place?.name,
    meta: `${place?.area} - ${place?.category}`,
    image: place?.image,
  }

  useEffect(() => {
    // Returning from sign-in for this action finishes the save.
    if (loggedIn && params.get('save') === '1' && place) {
      saveDestination({ slug: place.slug, title: place.name, meta: `${place.area} - ${place.category}`, image: place.image })
      setSaved(true)
    }
  }, [loggedIn])

  const onSave = () => {
    if (!loggedIn) {
      // Straight to login, as the Stitch auth-redirect screen shows; coming
      // back marks the destination as saved.
      navigate(`/login?next=${encodeURIComponent(`/explore/${place.slug}?save=1`)}`)
      return
    }
    saveDestination(wishlistItem)
    setSaved(true)
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />
      <div className="container-page pt-6">
        <Breadcrumbs items={[{ label: 'Explore', to: '/explore' }, { label: place.name }]} />
      </div>

      <section className="relative mt-4 overflow-hidden bg-deep">
        <img src={place.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-deep/95 via-deep/70 to-deep/30" />
        <div className="container-page relative py-12 text-white md:py-16">
          <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold">{place.category}</span>
          <h1 className="mt-3 text-3xl font-bold md:text-4xl">{place.name}</h1>
          <p className="mt-2 text-sm text-white/80">{place.area} - {place.tagline}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={onSave} className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold backdrop-blur">
              <span className={`msym text-[18px] ${saved ? 'msym-fill' : ''}`}>favorite</span>
              {saved ? 'Saved to Wishlist' : 'Save to Wishlist'}
            </button>
            <Link to="/planner" className="btn-primary">
              <span className="msym text-[18px]">auto_awesome</span> Plan Visit with AI
            </Link>
          </div>
          {saved && (
            <p className="mt-3 text-sm text-white/85">
              Saved to your wishlist.{' '}
              <Link to="/account/wishlist" className="font-bold underline decoration-white/40 underline-offset-4">View Wishlist</Link>
            </p>
          )}
        </div>
      </section>

      <section className="container-page grid gap-8 py-12 lg:grid-cols-[1fr_320px]">
        <div className="space-y-8">
          <div>
            <h2 className="text-xl font-bold text-primary-ink">Overview</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{place.description}</p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-primary-ink">Things to Do</h2>
            <ul className="mt-3 space-y-2">
              {place.thingsToDo.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-ink-soft">
                  <span className="msym text-[18px] text-primary">check_circle</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-bold text-primary-ink">Nearby Places</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {place.nearby.map((item) => (
                <div key={item.name} className="card p-4">
                  <h3 className="text-sm font-bold text-primary-ink">{item.name}</h3>
                  <p className="text-xs text-ink-soft">{item.distance} - {item.type}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="card h-fit p-5">
          <h2 className="text-sm font-bold text-primary-ink">Visitor Information</h2>
          <dl className="mt-4 space-y-4 text-sm">
            <div className="flex gap-2">
              <span className="msym text-primary">schedule</span>
              <div>
                <dt className="text-xs font-semibold text-ink-soft">Opening Hours</dt>
                <dd className="text-ink">{place.info.hours}</dd>
              </div>
            </div>
            <div className="flex gap-2">
              <span className="msym text-primary">payments</span>
              <div>
                <dt className="text-xs font-semibold text-ink-soft">Entry Fees</dt>
                <dd className="text-ink">{place.info.fees}</dd>
              </div>
            </div>
            <div className="flex gap-2">
              <span className="msym text-primary">wb_sunny</span>
              <div>
                <dt className="text-xs font-semibold text-ink-soft">Best Time to Visit</dt>
                <dd className="text-ink">{place.info.bestTime}</dd>
              </div>
            </div>
            <div className="flex gap-2">
              <span className="msym text-primary">location_on</span>
              <div>
                <dt className="text-xs font-semibold text-ink-soft">Location</dt>
                <dd className="text-ink">{place.info.address}</dd>
                <dd className="text-xs text-ink-soft">{place.info.coords}</dd>
              </div>
            </div>
          </dl>
        </aside>
      </section>

      <Footer />
    </div>
  )
}
