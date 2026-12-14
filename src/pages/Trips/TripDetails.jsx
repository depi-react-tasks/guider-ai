import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Navbar from '../../components/Navbar.jsx'
import Footer from '../../components/Footer.jsx'
import { Breadcrumbs } from '../../components/ui.jsx'
import { findTrip } from '../../data/trips.js'
import { useAuth } from '../../lib/auth.jsx'

export default function TripDetails() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { loggedIn } = useAuth()
  const trip = findTrip(slug)
  const [travellers, setTravellers] = useState(2)
  const [date, setDate] = useState('')

  if (!trip) {
    return (
      <div className="flex min-h-screen flex-col bg-surface">
        <Navbar />
        <div className="container-page py-24 text-center">
          <h1 className="text-2xl font-bold text-primary-ink">Trip not found</h1>
          <Link to="/trips" className="btn-primary mt-6">Back to Trips</Link>
        </div>
        <Footer />
      </div>
    )
  }

  const bookingPath = `/trips/${trip.slug}/book${date ? `?date=${date}&travellers=${travellers}` : `?travellers=${travellers}`}`

  const onBook = () => {
    if (!loggedIn) {
      navigate(`/login?next=${encodeURIComponent(bookingPath)}`)
      return
    }
    navigate(bookingPath)
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />
      <div className="container-page pt-6">
        <Breadcrumbs
          items={[{ label: 'Trips', to: '/trips' }, { label: trip.destination, to: '/trips' }, { label: trip.name }]}
        />
      </div>

      <section className="relative mt-4 overflow-hidden bg-deep">
        <img src={trip.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-deep/95 via-deep/70 to-deep/30" />
        <div className="container-page relative py-12 text-white md:py-16">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-white/15 px-3 py-1 font-bold">{trip.category}</span>
            <span className="flex items-center gap-1"><span className="msym text-[16px]">location_on</span>{trip.location}</span>
            <span className="flex items-center gap-1"><span className="msym text-[16px]">schedule</span>{trip.durationLong}</span>
          </div>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold md:text-4xl">{trip.name}</h1>
          <p className="mt-2 text-sm text-white/80">From ${trip.price} per traveler</p>
        </div>
      </section>

      <section className="container-page grid gap-8 py-12 lg:grid-cols-[1fr_340px]">
        <div className="space-y-10">
          <div>
            <h2 className="text-xl font-bold text-primary-ink">Trip Overview</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{trip.overview}</p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="text-base font-bold text-primary-ink">Trip Highlights</h3>
              <ul className="mt-3 space-y-2">
                {trip.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-ink-soft">
                    <span className="msym text-[18px] text-primary">check_circle</span>{item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-base font-bold text-primary-ink">Main Attractions</h3>
              <ul className="mt-3 space-y-2">
                {trip.attractions.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-ink-soft">
                    <span className="msym text-[18px] text-teal">place</span>{item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-primary-ink">Day-by-Day Itinerary</h2>
            <ol className="mt-4 space-y-4">
              {trip.itinerary.map((day) => (
                <li key={day.day} className="card p-5">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">{day.day}</span>
                    <h3 className="text-sm font-bold text-primary-ink">{day.title}</h3>
                  </div>
                  <p className="mt-2 text-sm text-ink-soft">{day.text}</p>
                  <p className="mt-2 text-xs text-ink-muted">Destinations: {day.places} - Meals: {day.meals}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="text-base font-bold text-primary-ink">What’s Included</h3>
              <ul className="mt-3 space-y-2">
                {trip.included.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-ink-soft">
                    <span className="msym text-[18px] text-primary">check</span>{item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-base font-bold text-primary-ink">What’s Not Included</h3>
              <ul className="mt-3 space-y-2">
                {trip.notIncluded.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-ink-soft">
                    <span className="msym text-[18px] text-danger">close</span>{item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-muted2 bg-muted p-5">
            <h3 className="text-sm font-bold text-primary-ink">Pricing & Booking Request Conditions</h3>
            <p className="mt-2 text-sm text-ink-soft">{trip.pricingNote}</p>
          </div>
        </div>

        <aside className="card sticky top-24 h-fit p-5">
          <p className="text-2xl font-bold text-primary-ink">${trip.price} <span className="text-xs font-semibold text-ink-soft">/ traveler</span></p>
          <p className="mt-1 text-xs text-ink-soft">{trip.durationLong}</p>
          <label className="mt-4 block">
            <span className="mb-1 block text-xs font-semibold text-ink-soft">Preferred Date</span>
            <input type="date" value={date} onChange={(event) => setDate(event.target.value)} className="input py-2 text-sm" />
          </label>
          <div className="mt-4">
            <span className="mb-1 block text-xs font-semibold text-ink-soft">Travelers</span>
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => setTravellers((value) => Math.max(1, value - 1))} className="h-9 w-9 rounded-full border border-outline text-lg font-bold text-primary-ink">-</button>
              <span className="w-8 text-center text-sm font-bold text-primary-ink">{travellers}</span>
              <button type="button" onClick={() => setTravellers((value) => Math.min(12, value + 1))} className="h-9 w-9 rounded-full border border-outline text-lg font-bold text-primary-ink">+</button>
            </div>
          </div>
          <button type="button" onClick={onBook} className="btn-primary mt-5 w-full justify-center">Book This Trip</button>
          <p className="mt-3 flex items-start gap-1 text-[11px] text-ink-soft">
            <span className="msym text-[14px] text-teal">info</span>
            Request-based booking: your request starts as Pending until the organizer reviews it. No payment is charged now.
          </p>
        </aside>
      </section>

      <Footer />
    </div>
  )
}
