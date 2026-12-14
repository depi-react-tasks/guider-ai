import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Home from './pages/Home/Home.jsx'
import Explore from './pages/Explore/Explore.jsx'
import DestinationDetails from './pages/Explore/DestinationDetails.jsx'
import Trips from './pages/Trips/Trips.jsx'
import TripDetails from './pages/Trips/TripDetails.jsx'
import BookingRequest from './pages/Trips/BookingRequest.jsx'
import Guides from './pages/Guides/Guides.jsx'
import GuideProfile from './pages/Guides/GuideProfile.jsx'
import GuideBooking from './pages/Guides/GuideBooking.jsx'
import Planner from './pages/Planner/Planner.jsx'
import Itinerary from './pages/Planner/Itinerary.jsx'
import PlanBooking from './pages/Planner/PlanBooking.jsx'
import Dashboard from './pages/Account/Dashboard.jsx'
import SavedTrips from './pages/Account/SavedTrips.jsx'
import Wishlist from './pages/Account/Wishlist.jsx'
import Bookings from './pages/Account/Bookings.jsx'
import ShareGem from './pages/Account/ShareGem.jsx'
import Contact from './pages/Support/Contact.jsx'
import Faqs from './pages/Support/Faqs.jsx'
import About from './pages/About/About.jsx'
import Login from './pages/auth/Login.jsx'
import Signup from './pages/auth/Signup.jsx'
import ForgotPassword from './pages/auth/ForgotPassword.jsx'
import { useAuth } from './lib/auth.jsx'
import AssistantWidget from './components/AssistantWidget.jsx'

// Guests browse everything: the home page is the entry point, not the login
// screen (Guider — Auth Redirect & Navigation States). Only the account pages
// are gated, and they come back to themselves after sign-in.
function RequireAuth({ children }) {
  const { loggedIn } = useAuth()
  const location = useLocation()
  if (!loggedIn) {
    const next = `${location.pathname}${location.search}`
    return <Navigate to={`/login?next=${encodeURIComponent(next)}`} replace />
  }
  return children
}

export default function App() {
  return (
    <>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/home" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/explore" element={<Explore />} />
      <Route path="/explore/:slug" element={<DestinationDetails />} />
      <Route path="/trips" element={<Trips />} />
      <Route path="/trips/:slug" element={<TripDetails />} />
      <Route path="/trips/:slug/book" element={<RequireAuth><BookingRequest /></RequireAuth>} />
      <Route path="/guides" element={<Guides />} />
      <Route path="/guides/:slug" element={<GuideProfile />} />
      <Route path="/guides/:slug/book" element={<RequireAuth><GuideBooking /></RequireAuth>} />
      <Route path="/planner" element={<RequireAuth><Planner /></RequireAuth>} />
      <Route path="/planner/itinerary" element={<RequireAuth><Itinerary /></RequireAuth>} />
      <Route path="/planner/book" element={<RequireAuth><PlanBooking /></RequireAuth>} />
      <Route path="/account" element={<RequireAuth><Dashboard /></RequireAuth>} />
      <Route path="/account/trips" element={<RequireAuth><SavedTrips /></RequireAuth>} />
      <Route path="/account/wishlist" element={<RequireAuth><Wishlist /></RequireAuth>} />
      <Route path="/account/bookings" element={<RequireAuth><Bookings /></RequireAuth>} />
      <Route path="/account/share-gem" element={<RequireAuth><ShareGem /></RequireAuth>} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/faqs" element={<Faqs />} />
      <Route path="/about" element={<About />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    <AssistantWidget />
    </>
  )
}
