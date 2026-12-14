// Static data for now. Later the backend will replace these arrays with API calls.

export const navLinks = [
  { label: 'Home', to: '/home' },
  { label: 'Explore', to: '/explore' },
  { label: 'Hidden Gems', to: '/hidden-gems' },
  { label: 'AI Planner', to: '/planner' },
  { label: 'Trips', to: '/trip' },
]

export const categories = [
  { label: 'Food & Drinks', icon: 'restaurant' },
  { label: 'Hotels', icon: 'hotel' },
  { label: 'Restaurants', icon: 'local_dining' },
  { label: 'Beaches', icon: 'beach_access' },
  { label: 'Nile Trips', icon: 'sailing' },
  { label: 'Attractions', icon: 'account_balance' },
  { label: 'Hidden Gems', icon: 'diamond' },
]

export const destinations = [
  {
    id: 'giza-pyramids',
    name: 'Giza Pyramids Complex',
    city: 'Giza, Greater Cairo',
    rating: 4.8,
    reviews: '24k',
    price: 'From $12',
    image: 'img/place-giza-v2.jpg',
    badge: 'Top Rated',
  },
  {
    id: 'islamic-cairo',
    name: 'Historic Islamic Cairo',
    city: 'Old Cairo',
    rating: 4.7,
    reviews: '12k',
    price: 'Free entry',
    image: 'img/place-islamic-cairo-v2.jpg',
  },
  {
    id: 'marsa-alam',
    name: 'Marsa Alam Marine Bay',
    city: 'Red Sea Coast',
    rating: 4.8,
    reviews: '8k',
    price: 'From $35',
    image: 'img/place-marsa-alam-v2.jpg',
  },
  {
    id: 'khan-el-khalili',
    name: 'Khan El Khalili Bazaar',
    city: 'El Gamaliya, Cairo',
    rating: 4.6,
    reviews: '7k',
    price: 'Free entry',
    image: 'img/place-khan-v2.jpg',
  },
]

export const hiddenGems = [
  {
    id: 'siwa-oasis',
    name: 'Siwa Oasis',
    city: 'Matrouh',
    rating: 4.9,
    price: 'From $60',
    image: 'img/gem-siwa-v2.jpg',
    badge: 'Hidden Gem',
  },
  {
    id: 'dahab-coast',
    name: 'Dahab Coast',
    city: 'South Sinai',
    rating: 4.7,
    price: 'From $25',
    image: 'img/gem-dahab-v2.jpg',
    badge: 'Hidden Gem',
  },
  {
    id: 'nubian-village',
    name: 'Nubian Village',
    city: 'Aswan',
    rating: 4.8,
    price: 'From $18',
    image: 'img/gem-nubian-v2.jpg',
    badge: 'Hidden Gem',
  },
  {
    id: 'fayoum-magic-lake',
    name: 'Fayoum Magic Lake',
    city: 'Fayoum',
    rating: 4.6,
    price: 'From $20',
    image: 'img/gem-fayoum-v2.jpg',
    badge: 'Hidden Gem',
  },
]

// Hero slides used by the home page carousel
export const heroSlides = [
  { image: 'img/hero-nile-v2.jpg', place: 'Feluccas on the Nile at Aswan' },
  { image: 'img/hero-siwa-v2.jpg', place: 'Siwa Oasis from the Shali fortress' },
  { image: 'img/hero-nubian-v2.jpg', place: 'Nubian Village, Aswan' },
  { image: 'img/hero-cairo-v2.jpg', place: 'Cairo skyline from the Nile' },
]

export const planSteps = [
  { day: '01', title: 'Giza Pyramids & Grand Egyptian Museum' },
  { day: '02', title: 'Old Cairo, Citadel & Khan El Khalili Spices' },
  { day: '03', title: 'Sunset Felucca on Nile & Authentic Dinner' },
]

// ---------- Stage 2 data: explore, hidden gems, saved, place details ----------

export const governorates = [
  'All Governorates',
  'Cairo & Giza',
  'Alexandria & Coast',
  'South Sinai (Dahab/Sharm)',
  'Siwa Oasis & Matrouh',
  'Fayoum Oasis',
  'Aswan & Nubia',
  'Luxor & Upper Egypt',
]

export const quickVibes = ['All Vibes', 'Hidden Gems Only', 'Ancient History', 'Eco & Healing', 'Authentic Food', 'Red Sea & Beaches']

export const exploreCategories = [
  { label: 'All Categories', icon: 'account_balance', count: 128 },
  { label: 'Hidden Gems', icon: 'diamond', count: 34 },
  { label: 'Pharaonic & Islamic', icon: 'mosque', count: 48 },
  { label: 'Food & Dining', icon: 'restaurant', count: 92 },
  { label: 'Boutique Ecolodges', icon: 'cottage', count: 56 },
  { label: 'Beaches & Diving', icon: 'scuba_diving', count: 29 },
  { label: 'Nile & Feluccas', icon: 'sailing', count: 18 },
  { label: 'Artisans & Souks', icon: 'shopping_bag', count: 41 },
]

export const explorePlaces = [
  {
    id: 'alexandria-library',
    name: 'Alexandria Library',
    city: 'Alexandria, Mediterranean',
    category: 'Cultural Landmark',
    rating: 4.8,
    reviews: '12k',
    price: '$10 Entry',
    image: 'img/place-alexandria-v2.jpg',
    badge: 'Cultural Landmark',
  },
  {
    id: 'siwa-oasis',
    name: 'Siwa Oasis & Salt Lakes',
    city: 'Siwa Oasis, Western Desert',
    category: 'Hidden Gem',
    rating: 4.9,
    reviews: '8k',
    price: 'From $35',
    image: 'img/gem-siwa-v2.jpg',
    badge: 'Hidden Gem',
  },
  {
    id: 'dahab-blue-hole',
    name: 'Dahab Coast & Blue Hole',
    city: 'Dahab, South Sinai',
    category: 'Diving & Snorkeling',
    rating: 4.7,
    reviews: '7k',
    price: 'Free / Dive $15',
    image: 'img/gem-dahab-v2.jpg',
    badge: 'Hidden Gem',
  },
  {
    id: 'giza-pyramids',
    name: 'Giza Pyramids Complex',
    city: 'Giza, Greater Cairo',
    category: 'Pharaonic Wonder',
    rating: 4.8,
    reviews: '24k',
    price: 'From $15',
    image: 'img/place-giza-v2.jpg',
    badge: 'Top Rated',
  },
  {
    id: 'islamic-cairo',
    name: 'Historic Islamic Cairo',
    city: 'Old Cairo',
    category: 'Heritage Walk',
    rating: 4.7,
    reviews: '12k',
    price: 'Free entry',
    image: 'img/place-islamic-cairo-v2.jpg',
  },
  {
    id: 'khan-el-khalili',
    name: 'Khan El Khalili Bazaar',
    city: 'Al-Muizz, Historic Cairo',
    category: 'Souks & Crafts',
    rating: 4.6,
    reviews: '7k',
    price: 'Free entry',
    image: 'img/place-khan-v2.jpg',
  },
]

export const gems = [
  {
    id: 'gayer-anderson',
    name: 'The Gayer-Anderson',
    city: 'Sayyida Zeinab, Cairo',
    tag: 'Secret Heritage',
    quiet: '94% Quiet • Low Crowd',
    rating: 4.9,
    reviews: '1.2k',
    price: 'From $6 / 180 EGP',
    action: 'Book Historian',
    image: 'img/place-islamic-cairo-v2.jpg',
    description:
      'Hidden twin Mamluk-Ottoman houses next to Ibn Tulun mosque, with secret passageways and preserved mashrabiya courtyards.',
  },
  {
    id: 'tunis-village',
    name: 'Tunis Village',
    city: 'Fayoum Oasis',
    tag: 'Artisan Village',
    quiet: '91% Quiet • Serene Retreat',
    rating: 4.9,
    reviews: '940',
    price: 'From $22 / day',
    action: 'Pottery Workshop',
    image: 'img/place-tunis-v2.jpg',
    description:
      'Eco-friendly mud-brick sanctuary founded by Evelyne Porret, known for handmade clay pottery studios and Lake Qarun birdwatching.',
  },
  {
    id: 'wadi-el-gemal',
    name: 'Wadi El Gemal',
    city: 'South Marsa Alam',
    tag: 'Eco-Sanctuary',
    quiet: '98% Quiet • Wild Marine',
    rating: 4.8,
    reviews: '680',
    price: 'From $35 / exp',
    action: 'Bedouin Guide',
    image: 'img/place-wadi-el-gemal-v2.jpg',
    description:
      'Untouched marine park with shallow mangrove deltas, endangered sea turtles and authentic Ababda nomadic hospitality.',
  },
  {
    id: 'crystal-valley',
    name: 'Crystal Valley',
    city: 'Farafra Oasis',
    tag: 'Stargazing Gem',
    quiet: '99% Quiet • Dark Sky Site',
    rating: 4.9,
    reviews: '1.5k',
    price: 'From $75 / night',
    action: 'Desert Camp',
    image: 'img/place-crystal-valley-v2.jpg',
    description:
      'Sleep under the Milky Way surrounded by giant chalk mushroom sculptures carved by Saharan winds over millions of years.',
  },
]

export const savedPlaces = [
  {
    id: 'giza-pyramids',
    name: 'Giza Pyramids',
    city: 'Giza, Greater Cairo',
    tag: 'Iconic Wonder',
    rating: 4.8,
    reviews: '24k',
    price: '$15',
    note: 'Half Day Exploration',
    image: 'img/place-giza-v2.jpg',
  },
  {
    id: 'marsa-alam',
    name: 'Marsa Alam',
    city: 'Red Sea Coast',
    tag: 'Diving & Eco-Beach',
    rating: 4.7,
    reviews: '8k',
    price: '$45/day',
    note: 'Best in Oct–Apr',
    image: 'img/place-marsa-alam-v2.jpg',
  },
  {
    id: 'khan-el-khalili',
    name: 'Khan El Khalili',
    city: 'Al-Muizz, Historic Cairo',
    tag: 'Heritage & Shopping',
    rating: 4.6,
    reviews: '7k',
    price: 'Free Entry',
    note: 'Local Guide Available',
    image: 'img/place-khan-v2.jpg',
  },
  {
    id: 'siwa-oasis',
    name: 'Siwa Oasis',
    city: 'Western Desert, Matrouh',
    tag: 'Hidden Gem',
    rating: 4.7,
    reviews: '8k',
    price: '$35/day',
    note: 'Eco-Lodge Ready',
    image: 'img/gem-siwa-v2.jpg',
  },
]

// Details for the single place page (stage 2 uses one sample place)
export const placeDetails = {
  'siwa-oasis': {
    name: 'Siwa Oasis & Salt Lakes',
    city: 'Matrouh Governorate',
    rating: 4.9,
    reviews: '8k',
    weather: '29°C · Best Oct – Apr',
    price: 'From $35',
    image: 'img/gem-siwa-v2.jpg',
    gallery: ['img/gem-siwa-v2.jpg', 'img/hero-siwa-v2.jpg', 'img/gem-fayoum-v2.jpg'],
    intro:
      'A tranquil desert sanctuary famous for hypersaline turquoise pools, palm groves and the old mud-brick town of Shali. Days here are slow, and the water is warm enough to float in.',
    highlights: [
      { icon: 'water', title: 'Salt Lakes', text: 'Float without effort in water saltier than the sea.' },
      { icon: 'wb_sunny', title: 'Cleopatra Spring', text: 'Natural spring inside the palm groves.' },
      { icon: 'temple_hindu', title: 'Temple of the Oracle', text: 'The temple Alexander the Great travelled to consult.' },
      { icon: 'nights_stay', title: 'Desert Camp', text: 'Sunset over the Great Sand Sea, then a night sky with no light pollution.' },
    ],
    guides: [
      { name: 'Salma Mansour', role: 'Pottery master & village host', rating: 4.9, image: 'img/host-salma-mansour.jpg' },
      { name: 'Osama Ramadan', role: 'Desert guide, 12 years', rating: 4.8, image: 'img/host-osama-ramadan.jpg' },
    ],
  },
}
