import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar.jsx'
import Footer from '../../components/Footer.jsx'
import { DestinationCard, TripCard } from '../../components/cards.jsx'
import { SectionHead } from '../../components/ui.jsx'
import { destinations, destinationCategories } from '../../data/destinations.js'
import { trips } from '../../data/trips.js'

export default function Home() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const featured = destinations.slice(0, 3)
  const popular = trips.slice(0, 2)

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />

      {/* Hero — photo over navy, sand pill, display headline, search card */}
      <section className="relative overflow-hidden bg-deep text-white">
        <img src="img/hero-nile-v2.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <div className="container-page relative z-10 flex flex-col gap-6 py-12 md:py-16">
          <div className="flex max-w-2xl flex-col gap-4">
            <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-gold px-3 py-1 text-xs font-semibold text-on-gold">
              Discover Egypt with Local Insight
            </span>
            <h1 className="font-headline text-[32px] font-bold leading-[38px] tracking-[-0.5px] md:text-[48px] md:leading-[56px] md:tracking-[-0.75px]">
              Explore Iconic Landmarks, Hidden Gems &amp; Guided Journeys
            </h1>
            <p className="max-w-xl text-sm leading-6 text-white md:text-base">
              Browse curated destinations, request trips, connect with vetted local tour guides, or build your own
              itinerary with the AI Trip Planner.
            </p>
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault()
              navigate(`/explore${query ? `?q=${encodeURIComponent(query)}` : ''}`)
            }}
            className="flex max-w-3xl flex-col gap-2 rounded-2xl bg-card p-3 text-ink shadow-lg md:flex-row md:items-center"
          >
            <div className="flex flex-1 items-center gap-2 px-3">
              <span className="msym text-[20px] text-ink-muted">search</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search Cairo, Luxor, Siwa Oasis, or Red Sea..."
                className="w-full border-0 bg-transparent py-2 text-sm text-ink outline-none placeholder:text-ink-muted"
              />
            </div>
            <Link to="/explore" className="btn-primary justify-center">
              Explore Destinations
            </Link>
            <Link to="/planner" className="btn-secondary justify-center">
              <span className="msym text-[18px]">auto_awesome</span> AI Trip Planner
            </Link>
          </form>
        </div>
      </section>

      {/* Categories */}
      <section className="container-page py-14">
        <SectionHead
          title="Explore by Category"
          subtitle="Start with what inspires your next trip."
          action={
            <Link to="/explore" className="flex items-center gap-1 text-sm font-semibold text-teal hover:text-primary">
              View All Destinations <span className="msym text-[18px]">arrow_forward</span>
            </Link>
          }
        />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {destinationCategories.map((category) => (
            <Link
              key={category.label}
              to="/explore"
              className="group flex flex-col items-center gap-2 rounded-2xl border border-muted2 bg-card px-3 py-6 text-center transition hover:border-primary hover:shadow-card"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-container text-primary-ink">
                <span className="msym">{category.icon}</span>
              </span>
              <span className="text-xs font-bold text-primary-ink">{category.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured destinations */}
      <section className="container-page pb-14">
        <SectionHead
          title="Featured Destinations"
          subtitle="Handpicked places across Egypt to explore at your own pace."
          action={
            <Link to="/explore" className="flex items-center gap-1 text-sm font-semibold text-teal hover:text-primary">
              Explore All <span className="msym text-[18px]">arrow_forward</span>
            </Link>
          }
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((place) => (
            <DestinationCard key={place.slug} place={place} onSave={() => navigate('/login?next=%2Fhome')} />
          ))}
        </div>
      </section>

      {/* Trips */}
      <section className="bg-card py-14">
        <div className="container-page">
          <SectionHead
            title="Popular Curated Trips"
            subtitle="Multi-day journeys you can request as they are."
            action={
              <Link to="/trips" className="flex items-center gap-1 text-sm font-semibold text-teal hover:text-primary">
                Browse Trips <span className="msym text-[18px]">arrow_forward</span>
              </Link>
            }
          />
          <div className="grid gap-5 md:grid-cols-2">
            {popular.map((trip) => (
              <TripCard key={trip.slug} trip={trip} />
            ))}
          </div>
        </div>
      </section>

      {/* AI planner + guide */}
      <section className="container-page py-14">
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl bg-primary p-8 text-white">
            <span className="eyebrow text-primary-container">AI Trip Planner</span>
            <h2 className="mt-2 text-2xl font-bold md:text-3xl">Want a personal itinerary built around your pace?</h2>
            <p className="mt-3 text-sm text-white/80">
              Set your cities, travel dates, budget, and interests, then refine your daily schedule in conversation with
              our AI assistant.
            </p>
            <Link to="/planner" className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-primary-ink">
              Start Planning with AI <span className="msym text-[18px]">arrow_forward</span>
            </Link>
          </div>
          <div className="rounded-2xl border border-outline bg-card p-8">
            <span className="eyebrow text-teal">Tour Guides</span>
            <h2 className="mt-2 text-2xl font-bold text-ink md:text-3xl">Find a local guide</h2>
            <p className="mt-3 text-sm text-ink-soft">
              Vetted Egyptologists and local guides across Luxor, Cairo, Aswan and Sinai. Contact them directly or send a
              booking request.
            </p>
            <Link to="/guides" className="btn-outline mt-6">
              Browse Tour Guides <span className="msym text-[18px]">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Hidden gem contribution */}
      <section className="container-page pb-4">
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-outline bg-muted p-8 md:flex-row md:items-center">
          <div>
            <span className="eyebrow text-teal">Hidden Gems</span>
            <h2 className="mt-2 text-xl font-bold text-ink">Know a quiet spot worth sharing?</h2>
            <p className="mt-1 max-w-xl text-sm text-ink-soft">
              Contribute your favorite local cafe, desert viewpoint, or artisan village to Guider’s Hidden Gems
              collection.
            </p>
          </div>
          <Link to="/account/share-gem" className="btn-primary">
            Share a Hidden Gem
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
