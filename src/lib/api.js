// Talks to the backend in /server.
//
// On the live demo (GitHub Pages) there is no backend running, so every call
// here quietly falls back to the local mock data. That way the site always
// works when someone opens the link, and the same code uses the real API
// when you run `npm run server` locally.
//
// To point the frontend at a deployed backend later, set VITE_API_URL,
// for example: VITE_API_URL=https://guider-api.example.com npm run build

const BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000'

async function request(path, options = {}) {
  try {
    const response = await fetch(`${BASE}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    })
    const data = await response.json().catch(() => ({}))
    if (!response.ok) return { error: data.error || `API ${response.status}` }
    return data
  } catch (error) {
    // No backend reachable: the caller decides what to show instead.
    return null
  }
}

export const api = {
  health: () => request('/api/health'),

  places: (params = '') => request(`/api/places${params}`),
  place: (id) => request(`/api/places/${id}`),

  signup: (body) => request('/api/auth/signup', { method: 'POST', body: JSON.stringify(body) }),
  login: (body) => request('/api/auth/login', { method: 'POST', body: JSON.stringify(body) }),

  bookings: (userId) => request(`/api/bookings?userId=${userId}`),
  createBooking: (body) => request('/api/bookings', { method: 'POST', body: JSON.stringify(body) }),
  cancelBooking: (id) => request(`/api/bookings/${id}`, { method: 'DELETE' }),

  saved: (userId) => request(`/api/saved?userId=${userId}`),
  savePlace: (body) => request('/api/saved', { method: 'POST', body: JSON.stringify(body) }),
  unsavePlace: (placeId, userId) => request(`/api/saved/${placeId}?userId=${userId}`, { method: 'DELETE' }),

  chat: (message, history) =>
    request('/api/chat', { method: 'POST', body: JSON.stringify({ message, history }) }),
}

// Login state for the demo.
// A brand-new visitor starts at login; once someone logs in or registers we
// remember them so they go straight into the app next time.
// We write to both localStorage and sessionStorage because some in-app
// browsers (WhatsApp, Instagram) clear one of them between pages.
function setItem(key, value) {
  try {
    localStorage.setItem(key, value)
  } catch (e) {
    /* storage can be blocked in private mode */
  }
  try {
    sessionStorage.setItem(key, value)
  } catch (e) {
    /* ignore */
  }
}

function getItem(key) {
  try {
    const value = localStorage.getItem(key)
    if (value) return value
  } catch (e) {
    /* ignore */
  }
  try {
    return sessionStorage.getItem(key)
  } catch (e) {
    return null
  }
}

function removeItem(key) {
  try {
    localStorage.removeItem(key)
  } catch (e) {
    /* ignore */
  }
  try {
    sessionStorage.removeItem(key)
  } catch (e) {
    /* ignore */
  }
}

export function saveSession(data) {
  if (!data) return
  setItem('guider_token', data.token || '')
  setItem('guider_user', JSON.stringify(data.user || {}))
}

// The live demo has no backend, so a click on Login still has to count as
// logged in. This saves a small demo user and the navbar reacts to it.
export function demoSession(name = 'Nour Mansour', email = 'demo@guider.eg') {
  const user = { id: 'usr_demo', name, email, demo: true }
  setItem('guider_token', 'demo-token')
  setItem('guider_user', JSON.stringify(user))
  return user
}

export function isLoggedIn() {
  return Boolean(getItem('guider_token'))
}

export function signOut() {
  removeItem('guider_token')
  removeItem('guider_user')
}

export function currentUser() {
  try {
    return JSON.parse(getItem('guider_user') || 'null')
  } catch {
    return null
  }
}
