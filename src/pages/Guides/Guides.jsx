import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar.jsx'
import Footer from '../../components/Footer.jsx'
import { GuideCard } from '../../components/cards.jsx'
import { PageHero, SectionHead, EmptyState } from '../../components/ui.jsx'
import { guides, guideCities, guideLanguages, guideSpecializations } from '../../data/guides.js'
import { useAuth } from '../../lib/auth.jsx'

export default function Guides() {
  const navigate = useNavigate()
  const { loggedIn } = useAuth()
  const [query, setQuery] = useState('')
  const [city, setCity] = useState('All Cities')
  const [language, setLanguage] = useState('All Languages')
  const [specialization, setSpecialization] = useState('All Specializations')
  const [saved, setSaved] = useState([])

  const filtered = useMemo(
    () =>
      guides.filter((guide) => {
        const matchQuery = !query || guide.name.toLowerCase().includes(query.toLowerCase()) || guide.city.toLowerCase().includes(query.toLowerCase())
        const matchCity = city === 'All Cities' || guide.city === city
        const matchLanguage = language === 'All Languages' || guide.languages.includes(language)
        const matchSpec = specialization === 'All Specializations' || guide.specializations.includes(specialization)
        return matchQuery && matchCity && matchLanguage && matchSpec
      }),
    [query, city, language, specialization],
  )

  const clearAll = () => {
    setQuery('')
    setCity('All Cities')
    setLanguage('All Languages')
    setSpecialization('All Specializations')
  }

  const onSave = (guide) => {
    if (!loggedIn) {
      navigate(`/login?next=${encodeURIComponent(`/guides/${guide.slug}`)}`)
      return
    }
    setSaved((list) => (list.includes(guide.slug) ? list.filter((item) => item !== guide.slug) : [...list, guide.slug]))
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />
      <PageHero
        eyebrow="Tour Guides"
        title="Find Your Perfect Local Tour Guide"
        subtitle="Discover experienced local guides who help you explore destinations, uncover hidden stories, and enjoy unforgettable experiences."
        image="img/hero-nubian-v2.jpg"
        align="center"
      >
        <div className="flex w-full max-w-xl items-center gap-2 rounded-full bg-card p-2 shadow-hover">
          <span className="msym pl-2 text-ink-muted">search</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search guides by name, city, or specialization..."
            className="w-full bg-transparent px-1 py-2 text-sm text-ink placeholder:text-ink-muted focus:outline-none"
          />
          <span className="btn-primary px-4 py-2 text-xs">Search</span>
        </div>
      </PageHero>

      <section className="container-page py-10">
        <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
          <aside className="card h-fit p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-primary-ink">Filter Guides</h3>
              <button type="button" onClick={clearAll} className="text-xs font-semibold text-primary">Clear All</button>
            </div>
            <div className="mt-4 space-y-4">
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-ink-soft">City</span>
                <select value={city} onChange={(event) => setCity(event.target.value)} className="input py-2 text-sm">
                  <option>All Cities</option>
                  {guideCities.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-ink-soft">Language</span>
                <select value={language} onChange={(event) => setLanguage(event.target.value)} className="input py-2 text-sm">
                  <option>All Languages</option>
                  {guideLanguages.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-ink-soft">Specialization</span>
                <select value={specialization} onChange={(event) => setSpecialization(event.target.value)} className="input py-2 text-sm">
                  <option>All Specializations</option>
                  {guideSpecializations.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
            </div>
          </aside>

          <div>
            <SectionHead
              title="Meet Our Tour Guides"
              subtitle="Find knowledgeable local guides ready to make your journey more meaningful."
              action={<span className="text-sm text-ink-soft">Showing {filtered.length} guides</span>}
            />
            {filtered.length === 0 ? (
              <EmptyState
                icon="person_search"
                title="No guides found"
                text="No guides found matching your search. Try adjusting your filters."
                action={<button type="button" onClick={clearAll} className="btn-primary mt-2">Reset Filters</button>}
              />
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((guide) => (
                  <GuideCard key={guide.slug} guide={guide} saved={saved.includes(guide.slug)} onSave={onSave} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}
