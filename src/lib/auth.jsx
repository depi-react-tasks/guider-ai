import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { currentUser, demoSession, isLoggedIn, signOut as clearSession } from './api.js'

// Keeps the signed-in user in one place so every page and the navbar agree.
// The demo has no backend: signing in stores a small user in the browser.
const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => (isLoggedIn() ? currentUser() : null))

  useEffect(() => {
    setUser(isLoggedIn() ? currentUser() : null)
  }, [])

  const value = useMemo(
    () => ({
      user,
      loggedIn: Boolean(user),
      signIn: ({ name, email }) => {
        const next = demoSession(name || 'Nadia El-Masry', email || 'nadia.elmasry@example.com')
        setUser(next)
        return next
      },
      signOut: () => {
        clearSession()
        setUser(null)
      },
    }),
    [user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}

// Where to send someone back to after they sign in.
export function withNext(path) {
  return `/login?next=${encodeURIComponent(path)}`
}
