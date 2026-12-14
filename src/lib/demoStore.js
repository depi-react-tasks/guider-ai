// Local-only persistence for the demo: saved destinations and hidden-gem
// submissions live in this browser. Nothing is sent to a server.
const WISHLIST_KEY = 'guider_wishlist_v1'
const GEMS_KEY = 'guider_gems_v1'
const BOOKINGS_KEY = 'guider_bookings_v1'

function read(key) {
  try {
    const raw = window.localStorage.getItem(key)
    const value = raw ? JSON.parse(raw) : []
    return Array.isArray(value) ? value : []
  } catch {
    return []
  }
}

function write(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage full or blocked: the demo keeps working for this view */
  }
}

export function getSavedDestinations() {
  return read(WISHLIST_KEY)
}

export function saveDestination(item) {
  const list = getSavedDestinations().filter((entry) => entry.slug !== item.slug)
  write(WISHLIST_KEY, [item, ...list])
  return getSavedDestinations()
}

export function removeDestination(slug) {
  write(WISHLIST_KEY, getSavedDestinations().filter((entry) => entry.slug !== slug))
  return getSavedDestinations()
}

export function getGems() {
  return read(GEMS_KEY)
}

export function addGem(gem) {
  write(GEMS_KEY, [{ ...gem, submittedAt: new Date().toISOString() }, ...getGems()])
  return getGems()
}

export function getBookingRequests() {
  return read(BOOKINGS_KEY)
}

// Stores only what My Booking Requests needs: no contact details, no notes.
export function addBookingRequest(request) {
  const entry = { ...request, status: 'pending', submittedAt: new Date().toISOString() }
  write(BOOKINGS_KEY, [entry, ...getBookingRequests()])
  return entry
}

export function makeBookingRef(prefix) {
  const used = new Set(getBookingRequests().map((item) => item.ref))
  let ref
  do {
    ref = `${prefix}-${1000 + Math.floor(Math.random() * 9000)}`
  } while (used.has(ref))
  return ref
}

export function formatRequestDate(iso) {
  if (!iso) return ''
  const [year, month, day] = String(iso).split('-').map(Number)
  if (!year || !month || !day) return iso
  return new Date(year, month - 1, day).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}
