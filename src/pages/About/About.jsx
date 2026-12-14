import { Link } from 'react-router-dom'
import Navbar from '../../components/Navbar.jsx'
import Footer from '../../components/Footer.jsx'
import { PageHero, SectionHead } from '../../components/ui.jsx'

export default function About() {
  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />
      <PageHero eyebrow="About Guider" title="Discover Beyond the Known" subtitle="Guider connects travelers with Egypt’s iconic landmarks, hidden gems, curated trips, and trusted local guides." image="img/hero-nile-v2.jpg" />
      <section className="container-page py-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
          <div className="space-y-6 text-sm leading-relaxed text-ink-soft">
            <p>Guider is built for travelers who want more than a checklist of monuments. We pair Egypt’s famous sites with the quieter places locals actually love, then give you three ways to turn that into a trip: browse destinations, request a curated trip, or plan a day-by-day itinerary with the AI Trip Planner.</p>
            <p>Every trip and every guide works on a booking request model. You send a request with your preferred date and group size, and the organiser reviews it before it is confirmed. No payment is collected when you submit a request, and nothing is confirmed until the organiser accepts.</p>
            <p>Local guides are independent. Each profile lists the languages they work in, their specialisations, and the experience behind them, so you can reach out before you book.</p>
          </div>
          <aside className="card h-fit p-5">
            <h2 className="text-sm font-bold text-primary-ink">Start here</h2>
            <div className="mt-3 flex flex-col gap-2">
              <Link to="/explore" className="btn-outline justify-center">Explore Destinations</Link>
              <Link to="/trips" className="btn-outline justify-center">Browse Trips</Link>
              <Link to="/guides" className="btn-outline justify-center">Find a Tour Guide</Link>
              <Link to="/planner" className="btn-primary justify-center">Plan with AI</Link>
            </div>
          </aside>
        </div>
      </section>
      <section className="container-page pb-12">
        <SectionHead eyebrow="How Guider Works" title="Three ways in, one place to manage it" />
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { icon: 'explore', title: 'Discover', text: 'Search destinations by city and category, save what you like to your wishlist.' },
            { icon: 'event_available', title: 'Request', text: 'Send a booking request for a curated trip or an independent guide. Pending until accepted.' },
            { icon: 'auto_awesome', title: 'Plan', text: 'Generate an AI itinerary from your cities, dates, budget and interests, then edit it by chat.' },
          ].map((item) => (
            <div key={item.title} className="card p-6">
              <span className="msym text-primary">{item.icon}</span>
              <h3 className="mt-2 text-base font-bold text-primary-ink">{item.title}</h3>
              <p className="mt-1 text-sm text-ink-soft">{item.text}</p>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  )
}
