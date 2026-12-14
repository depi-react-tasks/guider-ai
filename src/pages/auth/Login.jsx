import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import AuthHeader from '../../components/AuthHeader.jsx'
import AuthHero from '../../components/AuthHero.jsx'
import AuthSuccess from '../../components/AuthSuccess.jsx'
import { Field } from '../../components/ui.jsx'
import { useAuth } from '../../lib/auth.jsx'
import { intendedDestination } from '../../lib/nextLabel.js'

export default function Login() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const next = params.get('next') || '/'
  const { signIn } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)

  const submit = (event) => {
    event.preventDefault()
    const found = {}
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) found.email = 'Please enter a valid email address.'
    if (!password) found.password = 'Please enter your password.'
    setErrors(found)
    if (Object.keys(found).length > 0) return
    setLoading(true)
    setTimeout(() => {
      signIn({ name: 'Nadia El-Masry', email })
      setDone(true)
      setTimeout(() => navigate(next, { replace: true }), 2600)
    }, 500)
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <AuthHeader mode="login" next={next} />

      <main className="grid flex-1 grid-cols-1 lg:grid-cols-12">
        <AuthHero
          badge={`Intended Destination: ${intendedDestination(next)}`}
          title="Welcome Back to Guider"
          subtitle="Sign in to continue your journey and manage your travel experiences."
        />

        <section className="flex items-center justify-center bg-surface p-6 lg:col-span-6 lg:p-10">
          <div className="flex w-full max-w-md flex-col gap-6">
            {done ? (
              <AuthSuccess
                title="Login Successful"
                text="Redirecting you back to your intended destination..."
                next={next}
              />
            ) : (
              <div className="flex flex-col gap-4 rounded-2xl border border-outline bg-card p-6 lg:p-8">
                <div className="flex flex-col gap-1">
                  <h2 className="font-headline text-2xl font-semibold text-ink">Log In to Your Account</h2>
                  <p className="text-sm text-ink-soft">Enter your credentials to access your Guider account.</p>
                </div>

                <p className="rounded-lg bg-surface-low px-3 py-2 text-xs leading-5 text-ink-soft">
                  <span className="font-semibold text-ink">Demo sign-in.</span> Any valid email and password open the demo account.
                  Please don’t enter a real password.
                </p>

                <form onSubmit={submit} noValidate className="flex flex-col gap-4">
                  <Field label="Email Address" required error={errors.email}>
                    <div className="relative">
                      <span className="msym pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-ink-muted">mail</span>
                      <input
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        className="input py-2.5 pl-10"
                        placeholder="you@example.com"
                        type="email"
                        autoComplete="email"
                      />
                    </div>
                  </Field>

                  <Field label="Password" required error={errors.password}>
                    <div className="relative">
                      <span className="msym pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-ink-muted">lock</span>
                      <input
                        type={show ? 'text' : 'password'}
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        className="input py-2.5 pl-10 pr-11"
                        placeholder="Your password"
                        autoComplete="current-password"
                      />
                      <button
                        type="button"
                        onClick={() => setShow(!show)}
                        aria-label={show ? 'Hide password' : 'Show password'}
                        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-ink-soft"
                      >
                        <span className="msym text-[18px]">{show ? 'visibility_off' : 'visibility'}</span>
                      </button>
                    </div>
                  </Field>

                  <div className="flex items-center justify-between text-xs">
                    <label className="flex items-center gap-2 text-ink-soft">
                      <input type="checkbox" className="h-4 w-4 rounded border-outline" /> Remember me
                    </label>
                    <Link to={`/forgot-password?next=${encodeURIComponent(next)}`} className="font-semibold text-primary">Forgot Password?</Link>
                  </div>

                  <button type="submit" disabled={loading} className="btn-primary w-full justify-center disabled:opacity-60">
                    {loading ? <span className="msym animate-spin text-[18px]">progress_activity</span> : null} Log In
                  </button>
                </form>

                <p className="text-center text-xs text-ink-soft">
                  Don’t have an account?{' '}
                  <Link to={`/signup?next=${encodeURIComponent(next)}`} className="font-semibold text-primary">
                    Create an Account
                  </Link>
                </p>
              </div>
            )}

            <Link to="/" className="text-center text-xs font-semibold text-ink-soft hover:text-primary">
              Continue Browsing as Guest
            </Link>
          </div>
        </section>
      </main>
    </div>
  )
}
