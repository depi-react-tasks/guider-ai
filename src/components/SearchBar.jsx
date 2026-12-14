// The search strip used in the hero of the home page.
export default function SearchBar() {
  return (
    <form className="flex w-full max-w-3xl flex-col gap-2 rounded-3xl bg-card p-2 shadow-hover md:flex-row md:items-center md:rounded-full">
      <div className="flex min-w-0 flex-[1.6] items-center gap-2 px-4 py-2">
        <span className="msym text-ink-muted">search</span>
        <input
          type="text"
          placeholder="Search places, temples, food..."
          className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
        />
      </div>

      <div className="hidden h-8 w-px bg-muted2 md:block" />

      <div className="flex items-center gap-2 px-4 py-2">
        <span className="msym text-ink-muted">location_on</span>
        <select className="bg-transparent text-sm font-semibold text-ink focus:outline-none">
          <option>All Locations</option>
          <option>Cairo &amp; Giza</option>
          <option>Luxor &amp; Aswan</option>
          <option>Red Sea Coast</option>
          <option>Siwa &amp; Western Desert</option>
        </select>
      </div>

      <div className="hidden h-8 w-px bg-muted2 md:block" />

      <div className="flex items-center gap-2 px-4 py-2">
        <span className="msym text-ink-muted">calendar_month</span>
        <select className="bg-transparent text-sm font-semibold text-ink focus:outline-none">
          <option>Any Time</option>
          <option>This Weekend</option>
          <option>Next 30 Days</option>
          <option>Winter Season</option>
        </select>
      </div>

      <button className="btn-primary justify-center md:px-7">
        Search <span className="msym text-[18px]">arrow_forward</span>
      </button>
    </form>
  )
}
