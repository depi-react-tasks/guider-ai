import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../lib/auth.jsx'
import { currentTheme, toggleTheme } from '../lib/theme.js'

const links = [
  { label: 'Home', to: '/home' },
  { label: 'Explore', to: '/explore' },
  { label: 'Tour Guides', to: '/guides' },
  { label: 'Trips', to: '/trips' },
  { label: 'About', to: '/about' },
]

// Header from the Stitch screens: white bar, navy wordmark, plain text links
// with an underline on the current page. Guest state shows Log In + Sign Up;
// signed-in state shows the My Account pill (Guider — Auth Redirect & Navigation).
export default function Navbar() {
  const { pathname } = useLocation()
  const { loggedIn, user } = useAuth()
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState(() => currentTheme())
  const navigate = useNavigate()

  const isActive = (to) => pathname === to || pathname.startsWith(`${to}/`)
  const firstName = user?.name?.split(' ')[0]

  return (
    <header className="sticky top-0 z-40 border-b border-outline bg-card">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link to="/home" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <img src="img/logo-mark-v3.png" alt="Guider logo" className="h-9 w-auto" />
          <span className="font-headline text-xl font-semibold text-primary">Guider</span>
        </Link>

        <nav aria-label="Main Navigation" className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={
                isActive(link.to)
                  ? 'border-b-2 border-primary pb-0.5 text-sm font-semibold text-primary'
                  : 'text-sm font-semibold text-ink-soft transition hover:text-primary'
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={() => setTheme(toggleTheme())}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-outline text-ink-soft transition hover:bg-surface-low"
          >
            <span className="msym text-[20px]">{theme === 'dark' ? 'light_mode' : 'dark_mode'}</span>
          </button>
          {loggedIn ? (
            <Link
              to="/account"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-primary px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-primary-ink"
            >
              <span className="msym text-[18px]">account_circle</span>
              {firstName || 'My Account'}
            </Link>
          ) : (
            <>
              <Link to="/login" className="btn-outline shrink-0 whitespace-nowrap px-3.5 py-2">
                Log In
              </Link>
              <Link to="/signup" className="btn-primary shrink-0 whitespace-nowrap px-3.5 py-2">
                Sign Up
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-surface-low lg:hidden"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="msym text-ink">{open ? 'close' : 'menu'}</span>
        </button>
      </div>

      {open && (
        <div className="border-t border-outline bg-card lg:hidden">
          <div className="container-page flex flex-col gap-1 py-4">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={
                  isActive(link.to)
                    ? 'rounded-lg bg-primary-container px-4 py-3 text-sm font-semibold text-primary'
                    : 'rounded-lg px-4 py-3 text-sm font-semibold text-ink-soft hover:bg-surface-low'
                }
              >
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => setTheme(toggleTheme())}
              className="mt-2 flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-ink-soft hover:bg-surface-low"
            >
              <span className="msym text-[20px]">{theme === 'dark' ? 'light_mode' : 'dark_mode'}</span>
              {theme === 'dark' ? 'Light theme' : 'Dark theme'}
            </button>
            <div className="mt-2 flex flex-col gap-2 border-t border-outline pt-3">
              {loggedIn ? (
                <Link to="/account" onClick={() => setOpen(false)} className="btn-primary justify-center">
                  <span className="msym text-[18px]">account_circle</span> {firstName || 'My Account'}
                </Link>
              ) : (
                <>
                  <Link to="/login" onClick={() => setOpen(false)} className="btn-outline justify-center">
                    Log In
                  </Link>
                  <Link to="/signup" onClick={() => setOpen(false)} className="btn-primary justify-center">
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
