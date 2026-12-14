import { Link } from 'react-router-dom'

const columns = [
  {
    title: 'Platform',
    links: [
      { label: 'Explore Destinations', to: '/explore' },
      { label: 'Curated Trips', to: '/trips' },
      { label: 'Tour Guides', to: '/guides' },
      { label: 'AI Trip Planner', to: '/planner' },
    ],
  },
  {
    title: 'Explore Categories',
    links: [
      { label: 'Historical Sites', to: '/explore' },
      { label: 'Museums & Culture', to: '/explore' },
      { label: 'Beaches & Nature', to: '/explore' },
      { label: 'Hidden Gems', to: '/explore' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Contact Us', to: '/contact' },
      { label: 'FAQs', to: '/faqs' },
      { label: 'My Account', to: '/account' },
      { label: 'Share a Hidden Gem', to: '/account/share-gem' },
    ],
  },
]

// Footer from the Stitch screens: navy block, Guider wordmark, three link columns.
export default function Footer() {
  return (
    <>
      <div className="mt-auto pt-16" aria-hidden="true" />
      <footer className="bg-footer text-white">
      <div className="container-page grid gap-8 py-12 md:grid-cols-4">
        <div className="flex flex-col gap-2">
          <span className="flex items-center gap-2.5">
            <img src="img/logo-mark-v3.png" alt="Guider logo" className="h-9 w-auto" />
            <span className="font-headline text-xl font-semibold text-white">Guider</span>
          </span>
          <p className="text-sm leading-relaxed text-white/80">
            Discover Egypt’s iconic landmarks, hidden gems, curated trips, and local tour guides.
          </p>
        </div>

        {columns.map((col) => (
          <div key={col.title} className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-white">{col.title}</span>
            {col.links.map((item) => (
              <Link key={item.label} to={item.to} className="text-sm text-white/80 hover:underline">
                {item.label}
              </Link>
            ))}
          </div>
        ))}
      </div>

      <div className="border-t border-white/15">
        <div className="container-page py-4 text-xs text-white/60">© 2026 Guider. All rights reserved.</div>
      </div>
      </footer>
    </>
  )
}
