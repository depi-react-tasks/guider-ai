import { Link } from 'react-router-dom'
import Navbar from '../../components/Navbar.jsx'
import Footer from '../../components/Footer.jsx'
import { Breadcrumbs, EmptyState } from '../../components/ui.jsx'
import { savedAiTrips } from '../../data/bookings.js'

export default function SavedTrips() {
  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />
      <div className="container-page pt-6">
        <Breadcrumbs items={[{ label: 'My Account', to: '/account' }, { label: 'Saved AI Trips' }]} />
      </div>
      <section className="container-page py-8">
        <h1 className="text-2xl font-bold text-primary-ink">Saved AI Trips</h1>
        <p className="mt-1 text-sm text-ink-soft">Revisit, edit, or regenerate your personalized AI itineraries.</p>

        {savedAiTrips.length === 0 ? (
          <div className="mt-6">
            <EmptyState icon="auto_awesome" title="You haven’t saved any AI trips yet." text="Start planning your next adventure and save your personalized itinerary here." action={<Link to="/planner" className="btn-primary mt-2">Plan a Trip with AI</Link>} />
          </div>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {savedAiTrips.map((trip) => (
              <div key={trip.slug} className="card p-5">
                <span className="eyebrow text-teal">AI Itinerary</span>
                <p className="mt-1 text-xs text-ink-soft">{trip.area} - {trip.days}</p>
                <h2 className="mt-1 text-base font-bold text-primary-ink">{trip.title}</h2>
                <p className="mt-1 text-xs text-ink-soft">{trip.dates} - Est. Budget: {trip.budget}</p>
                <div className="mt-4 flex gap-2">
                  <Link to="/planner/itinerary" className="btn-primary px-3 py-1.5 text-xs">View Trip</Link>
                  <Link to="/planner" className="btn-outline px-3 py-1.5 text-xs">Edit</Link>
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
