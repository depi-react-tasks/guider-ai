import { Link } from 'react-router-dom'
import PersonPhoto, { initialsOf } from './PersonPhoto.jsx'

export function DestinationCard({ place, onSave, saved }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-muted2 bg-card shadow-card transition hover:shadow-hover">
      <div className="relative h-48 overflow-hidden">
        <img src={place.image} alt={place.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <button
          type="button"
          onClick={() => onSave?.(place)}
          aria-label={saved ? 'Saved' : 'Save to wishlist'}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-card/95 transition hover:text-primary ${
            saved ? 'text-danger' : 'text-ink-soft'
          }`}
        >
          <span className={`msym text-[18px] ${saved ? 'msym-fill' : ''}`}>favorite</span>
        </button>
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <span className="text-[11px] font-semibold text-teal">
          {place.category} • {place.city}
        </span>
        <h3 className="text-xl font-semibold text-ink">{place.name}</h3>
        <p className="line-clamp-2 flex-1 text-sm text-ink-soft">{place.short}</p>
        <Link to={`/explore/${place.slug}`} className="mt-2 flex items-center gap-1 text-sm font-semibold text-primary hover:text-teal">
          View Destination <span className="msym text-[18px]">arrow_forward</span>
        </Link>
      </div>
    </article>
  )
}

export function TripCard({ trip }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-muted2 bg-card shadow-card transition hover:shadow-hover">
      <div className="relative h-44 overflow-hidden">
        <img src={trip.image} alt={trip.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <span className="text-[11px] font-semibold text-teal">{trip.category}</span>
        <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-ink-soft">
          <span className="flex items-center gap-1">
            <span className="msym text-[14px] text-ink-muted">location_on</span>
            {trip.destination}
          </span>
          <span className="flex items-center gap-1">
            <span className="msym text-[14px] text-ink-muted">schedule</span>
            {trip.duration}
          </span>
        </div>
        <h3 className="mt-2 text-lg font-semibold text-ink">{trip.name}</h3>
        <p className="mt-1 line-clamp-2 flex-1 text-sm text-ink-soft">{trip.short}</p>
        <div className="mt-4 flex items-center justify-between border-t border-muted2 pt-3">
          <span className="text-sm font-bold text-primary">From ${trip.price}</span>
          <Link to={`/trips/${trip.slug}`} className="btn-outline px-3 py-1.5 text-xs">
            View Details
          </Link>
        </div>
      </div>
    </article>
  )
}

export function GuideCard({ guide, onSave, saved }) {
  return (
    <article className="flex h-full flex-col overflow-hidden border border-outline bg-card shadow-card">
      <div className="relative h-40 overflow-hidden">
        <PersonPhoto
          src={guide.image}
          name={guide.name}
          alt={guide.name}
          className="h-full w-full object-cover object-[center_12%]"
          fallback={
            <div className="flex h-full w-full items-center justify-center bg-primary">
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white/10 font-headline text-2xl font-semibold text-white">
                {initialsOf(guide.name)}
              </span>
            </div>
          }
        />
        <button
          type="button"
          onClick={() => onSave?.(guide)}
          aria-label={saved ? 'Saved' : 'Save guide'}
          className={`absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-card/95 ${
            saved ? 'text-danger' : 'text-ink-soft'
          }`}
        >
          <span className={`msym text-[18px] ${saved ? 'msym-fill' : ''}`}>favorite</span>
        </button>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-1 text-xs text-ink-soft">
            <span className="msym text-[14px] text-ink-muted">location_on</span>
            {guide.city}
          </span>
          <span className="rounded-full bg-surface-low px-2.5 py-0.5 text-[11px] font-semibold text-ink-soft">
            {guide.specialization}
          </span>
        </div>
        <h3 className="break-words text-lg font-semibold leading-snug text-ink">{guide.name}</h3>
        <p className="line-clamp-3 flex-1 text-xs leading-relaxed text-ink-soft">{guide.about}</p>
        <div className="flex flex-wrap gap-1.5">
          {guide.languages.map((language) => (
            <span key={language} className="rounded-full border border-outline px-2 py-0.5 text-[11px] font-semibold text-ink-soft">
              {language}
            </span>
          ))}
        </div>
        <div className="mt-1 flex items-center gap-2">
          <Link to={`/guides/${guide.slug}/book`} className="btn-outline flex-1 justify-center px-3 py-2 text-xs">
            Contact Guide
          </Link>
          <Link to={`/guides/${guide.slug}`} className="btn-primary flex-1 justify-center px-3 py-2 text-xs">
            View Profile
          </Link>
        </div>
      </div>
    </article>
  )
}
