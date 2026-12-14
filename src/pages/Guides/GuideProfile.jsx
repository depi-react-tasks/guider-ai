import { useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import Navbar from '../../components/Navbar.jsx'
import Footer from '../../components/Footer.jsx'
import { Breadcrumbs } from '../../components/ui.jsx'
import { findGuide } from '../../data/guides.js'
import { useAuth } from '../../lib/auth.jsx'
import PersonPhoto, { initialsOf } from '../../components/PersonPhoto.jsx'

export default function GuideProfile() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { loggedIn } = useAuth()
  const guide = findGuide(slug)
  const [params] = useSearchParams()
  // Coming back from sign-in: finish whatever the guest tapped first.
  const [showContact, setShowContact] = useState(params.get('contact') === '1')
  const [saved, setSaved] = useState(params.get('save') === '1')

  if (!guide) {
    return (
      <div className="flex min-h-screen flex-col bg-surface">
        <Navbar />
        <div className="container-page py-24 text-center">
          <h1 className="text-2xl font-bold text-primary-ink">Guide not found</h1>
          <Link to="/guides" className="btn-primary mt-6">Back to Tour Guides</Link>
        </div>
        <Footer />
      </div>
    )
  }

  const bookPath = `/guides/${guide.slug}/book`
  const profilePath = `/guides/${guide.slug}`
  const first = guide.name.split(' ')[0]

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />
      <div className="container-page pt-6">
        <Breadcrumbs items={[{ label: 'Tour Guides', to: '/guides' }, { label: guide.city, to: '/guides' }, { label: guide.name }]} />
      </div>

      <section className="relative mt-4 overflow-hidden bg-deep">
        <img src="img/hero-nubian-v2.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-r from-deep/95 via-deep/70 to-deep/30" />
        <div className="container-page relative flex flex-wrap items-end gap-6 py-12 text-white">
          <PersonPhoto
            src={guide.image}
            name={guide.name}
            alt={guide.name}
            className="h-24 w-24 rounded-2xl object-cover ring-4 ring-white/20"
            fallback={
              <span className="flex h-24 w-24 items-center justify-center rounded-2xl bg-white/10 font-headline text-2xl font-semibold text-white ring-4 ring-white/20">
                {initialsOf(guide.name)}
              </span>
            }
          />
          <div>
            <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold">{guide.specialization}</span>
            <h1 className="mt-2 text-3xl font-bold md:text-4xl">{guide.name}</h1>
            <p className="mt-1 text-sm text-white/80">{guide.city}, Egypt - Languages: {guide.languages.join(', ')}</p>
          </div>
          <div className="ml-auto flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() =>
                loggedIn
                  ? setShowContact(true)
                  : navigate(`/login?next=${encodeURIComponent(`${profilePath}?contact=1`)}`)
              }
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold backdrop-blur"
            >
              <span className="msym text-[18px]">mail</span> Contact Guide
            </button>
            <button type="button" onClick={() => (loggedIn ? navigate(bookPath) : navigate(`/login?next=${encodeURIComponent(bookPath)}`))} className="btn-primary">
              Book This Guide
            </button>
          </div>
        </div>
      </section>

      <section className="container-page grid gap-8 py-12 lg:grid-cols-[1fr_320px]">
        <div className="space-y-8">
          <div className="card p-5">
            <h2 className="text-sm font-bold text-primary-ink">Guide Overview</h2>
            <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-3">
              <div><dt className="text-xs text-ink-soft">Full Name</dt><dd className="font-semibold text-primary-ink">{guide.name}</dd></div>
              <div><dt className="text-xs text-ink-soft">Location</dt><dd className="font-semibold text-primary-ink">{guide.city}, Egypt</dd></div>
              <div><dt className="text-xs text-ink-soft">Experience</dt><dd className="font-semibold text-primary-ink">{guide.years} Years</dd></div>
            </dl>
          </div>

          <div>
            <h2 className="text-xl font-bold text-primary-ink">About Your Guide</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{guide.about}</p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="text-base font-bold text-primary-ink">Languages Spoken</h3>
              <ul className="mt-3 max-w-xs space-y-2 text-sm text-ink-soft">
                {guide.languageLevels.map((item) => (
                  <li key={item.name} className="flex justify-between"><span>{item.name}</span><span className="font-semibold text-ink">{item.level}</span></li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-base font-bold text-primary-ink">Specializations</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {guide.specializations.map((item) => (
                  <span key={item} className="rounded-full bg-primary-container px-3 py-1 text-xs font-semibold text-primary-ink">{item}</span>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-primary-ink">Professional Experience</h2>
            <ol className="mt-3 space-y-3">
              {guide.experience.map((item) => (
                <li key={item.years} className="card p-4">
                  <p className="text-xs font-bold text-teal">{item.years}</p>
                  <p className="text-sm font-bold text-primary-ink">{item.role} - {item.place}</p>
                  <p className="mt-1 text-sm text-ink-soft">{item.text}</p>
                </li>
              ))}
            </ol>
          </div>

          {showContact && (
            <div className="card p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-primary-ink">Contact {first}</h3>
                <button type="button" onClick={() => setShowContact(false)} className="rounded-full p-1 hover:bg-muted" aria-label="Close">
                  <span className="msym text-ink-soft">close</span>
                </button>
              </div>
              <p className="mt-2 text-sm text-ink-soft">Have a quick question before requesting a booking? Reach {first} directly.</p>
              <div className="mt-3 flex flex-col gap-2 text-sm">
                <span className="flex items-center gap-2"><span className="msym text-primary">mail</span>{guide.email}</span>
                <span className="flex items-center gap-2"><span className="msym text-primary">call</span>{guide.phone}</span>
              </div>
            </div>
          )}
        </div>

        <aside className="card sticky top-24 h-fit p-5">
          <h3 className="text-sm font-bold text-primary-ink">Explore with This Guide</h3>
          <p className="mt-2 text-sm text-ink-soft">Request a guided experience tailored to your travel plans. Choose your preferred date, duration, and meeting point.</p>
          <button type="button" onClick={() => (loggedIn ? navigate(bookPath) : navigate(`/login?next=${encodeURIComponent(bookPath)}`))} className="btn-primary mt-4 w-full justify-center">
            Book This Guide
          </button>
          <button
            type="button"
            onClick={() =>
              loggedIn
                ? setSaved(!saved)
                : navigate(`/login?next=${encodeURIComponent(`${profilePath}?save=1`)}`)
            }
            className="btn-outline mt-2 w-full justify-center"
          >
            <span className={`msym text-[18px] ${saved ? 'msym-fill' : ''}`}>favorite</span> {saved ? 'Saved' : 'Save Guide'}
          </button>
          <p className="mt-3 flex items-start gap-1 text-[11px] text-ink-soft">
            <span className="msym text-[14px] text-teal">info</span>
            Independent guide booking request: starts as Pending until {first} reviews and accepts your request.
          </p>
        </aside>
      </section>

      <Footer />
    </div>
  )
}
