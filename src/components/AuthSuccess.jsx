import { Link } from 'react-router-dom'

// The brief confirmation the Stitch auth screens show after a successful log in
// or sign up, before the redirect back to the intended destination.
export default function AuthSuccess({ title, text, next, cta = 'Continue Now' }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-outline bg-card p-8 text-center">
      <span className="msym msym-fill text-[40px] text-success">check_circle</span>
      <h2 className="font-headline text-2xl font-semibold text-ink">{title}</h2>
      <p className="text-sm text-ink-soft">{text}</p>
      <Link to={next} replace className="btn-primary mt-2 w-full justify-center">
        {cta}
        <span className="msym text-[18px]">arrow_forward</span>
      </Link>
    </div>
  )
}
