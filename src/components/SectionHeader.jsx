import { Link } from 'react-router-dom'

// Section title row: icon + title + subtitle on the left, "View All" on the right.
export default function SectionHeader({ icon, title, subtitle, to = '/' }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div>
        <h2 className="flex items-center gap-2 text-2xl font-bold text-primary-ink">
          <span className="msym text-primary">{icon}</span>
          {title}
        </h2>
        {subtitle && <p className="mt-1 text-sm text-ink-soft">{subtitle}</p>}
      </div>
      <Link to={to} className="flex items-center gap-1 whitespace-nowrap text-sm font-semibold text-primary">
        View All <span className="msym text-[18px]">arrow_forward</span>
      </Link>
    </div>
  )
}
