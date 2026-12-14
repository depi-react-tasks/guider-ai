// Turns the ?next= path a guest was sent to login from into the label the
// Stitch login screen shows ("Intended Destination: ...").
export function intendedDestination(next) {
  const path = (next || '/home').split('?')[0]
  if (path === '/' || path === '/home') return 'Home'
  if (path === '/account') return 'My Account Overview'
  if (path.startsWith('/account/trips')) return 'My Account: Saved AI Trips'
  if (path.startsWith('/account/bookings')) return 'My Booking Requests'
  if (path.startsWith('/account/share-gem')) return 'Share a Hidden Gem'
  if (path.startsWith('/explore/')) return 'Destination Details'
  if (path === '/explore') return 'Explore Destinations'
  if (/^\/trips\/[^/]+\/book/.test(path)) return 'Trip Booking Form'
  if (/^\/trips\/[^/]+/.test(path)) return 'Trip Details'
  if (path === '/trips') return 'Curated Trips'
  if (/^\/guides\/[^/]+\/book/.test(path)) return 'Guide Booking Request'
  if (/^\/guides\/[^/]+/.test(path)) return 'Guide Profile'
  if (path === '/guides') return 'Tour Guides'
  if (path.startsWith('/planner')) return 'AI Trip Planner'
  if (path === '/contact') return 'Contact Us'
  if (path === '/faqs') return 'FAQs'
  return 'Guider'
}
