// One destination / hidden-gem card.
export default function PlaceCard({ place }) {
  return (
    <article className="group overflow-hidden rounded-xl border border-muted2 bg-card shadow-card transition hover:shadow-hover">
      <div className="relative h-44 overflow-hidden">
        <img
          src={place.image}
          alt={place.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {place.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-gold/95 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-primary-ink">
            {place.badge}
          </span>
        )}
        <button className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-ink-soft hover:text-primary" aria-label="Save">
          <span className="msym text-[18px]">favorite</span>
        </button>
      </div>

      <div className="p-4">
        <h3 className="text-[17px] font-bold text-primary-ink">{place.name}</h3>
        <div className="mt-1 flex items-center justify-between text-xs text-ink-soft">
          <span className="flex items-center gap-1">
            <span className="msym text-[14px] text-ink-muted">location_on</span>
            {place.city}
          </span>
          <span className="flex items-center gap-1 font-semibold text-ink">
            <span className="msym text-[14px] text-gold">star</span>
            {place.rating}
            <span className="font-normal text-ink-muted">({place.reviews || '4k'})</span>
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-muted2 pt-3">
          <span className="text-sm font-bold text-primary">{place.price}</span>
          <button className="btn-outline px-3 py-1.5 text-xs">
            <span className="msym text-[14px]">add</span> Add to AI Trip
          </button>
        </div>
      </div>
    </article>
  )
}
