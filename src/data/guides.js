// Independent local tour guides. Guide booking is separate from trip booking.
export const guideCities = ['Luxor', 'Cairo', 'Aswan', 'Sinai', 'Alexandria', 'Siwa Oasis']
export const guideLanguages = ['English', 'Arabic', 'French', 'Spanish', 'German']
export const guideSpecializations = [
  'Historical Tours',
  'Cultural Experiences',
  'Museums',
  'Nature Tours',
  'City Tours',
]

export const guides = [
  {
    slug: 'karim-mansour',
    name: 'Karim Mansour',
    city: 'Luxor',
    specialization: 'Historical Tours',
    languages: ['English', 'Arabic', 'French'],
    years: 12,
    image: 'img/guide-karim-mansour.jpg',
    email: 'karim.mansour@guider.eg',
    phone: '+20 102 441 8820',
    about:
      'Born and raised in Luxor, Karim holds a degree in Egyptology from South Valley University and has spent the past twelve years guiding independent travelers, photographers, and families across Upper Egypt. His walks focus on storytelling, connecting hieroglyphic reliefs, daily ancient life, and modern Luxor traditions at a comfortable, unhurried pace.',
    languageLevels: [
      { name: 'English', level: 'Fluent' },
      { name: 'Arabic', level: 'Native' },
      { name: 'French', level: 'Fluent' },
    ],
    specializations: ['Historical Tours', 'Museums', 'Cultural Experiences'],
    experience: [
      { years: '2018 - Present', role: 'Independent Egyptologist & Private Guide', place: 'Luxor & Aswan', text: 'Custom private tours of Karnak, Valley of the Kings, Dendera, and Abydos.' },
      { years: '2014 - 2018', role: 'Heritage Docent', place: 'Luxor Museum', text: 'Led curatorial and archaeological briefings for international visiting groups.' },
    ],
  },
  {
    slug: 'salma-hassan',
    name: 'Salma Hassan',
    city: 'Cairo',
    specialization: 'Museums',
    languages: ['Arabic', 'English'],
    years: 8,
    image: 'img/guide-salma-hassan.jpg',
    email: 'salma.hassan@guider.eg',
    phone: '+20 100 224 7710',
    about:
      'Salma trained as a museum curator before guiding full time. She works mostly in the Grand Egyptian Museum and the Museum of Egyptian Antiquities, and builds family-friendly routes for first-time visitors.',
    languageLevels: [
      { name: 'Arabic', level: 'Native' },
      { name: 'English', level: 'Fluent' },
    ],
    specializations: ['Museums', 'Cultural Experiences', 'City Tours'],
    experience: [
      { years: '2019 - Present', role: 'Private Museum Guide', place: 'Cairo', text: 'Half and full day museum tours for families and small groups.' },
      { years: '2016 - 2019', role: 'Assistant Curator', place: 'Museum of Egyptian Antiquities', text: 'Collection documentation and visitor programming.' },
    ],
  },
  {
    slug: 'tariq-al-jebali',
    name: 'Tariq Al-Jebali',
    city: 'Sinai',
    specialization: 'Nature Tours',
    languages: ['Arabic', 'English', 'German'],
    years: 15,
    image: 'img/guide-tariq-al-jebali.jpg',
    email: 'tariq.jebali@guider.eg',
    phone: '+20 106 338 1190',
    about:
      'Tariq grew up in the mountains around St Catherine and has guided treks to Mount Sinai and the surrounding wadis for fifteen years. He works with local Bedouin families for camps and supplies.',
    languageLevels: [
      { name: 'Arabic', level: 'Native' },
      { name: 'English', level: 'Fluent' },
      { name: 'German', level: 'Conversational' },
    ],
    specializations: ['Nature Tours', 'Cultural Experiences'],
    experience: [
      { years: '2011 - Present', role: 'Mountain Guide', place: 'South Sinai', text: 'Night ascents of Mount Sinai, wadi treks and Bedouin camp logistics.' },
    ],
  },
  {
    slug: 'nour-abdel-rahman',
    name: 'Nour Abdel-Rahman',
    city: 'Aswan',
    specialization: 'Cultural Experiences',
    languages: ['Arabic', 'English', 'Spanish'],
    years: 9,
    image: 'img/guide-nour-abdel-rahman.jpg',
    email: 'nour.rahman@guider.eg',
    phone: '+20 109 771 4402',
    about:
      'Nour is from a Nubian family in Gharb Soheil and guides village walks, home meals and felucca afternoons around Aswan.',
    languageLevels: [
      { name: 'Arabic', level: 'Native' },
      { name: 'English', level: 'Fluent' },
      { name: 'Spanish', level: 'Conversational' },
    ],
    specializations: ['Cultural Experiences', 'Historical Tours'],
    experience: [
      { years: '2017 - Present', role: 'Cultural Guide', place: 'Aswan', text: 'Nubian village walks, home cooking afternoons and Philae visits.' },
    ],
  },
  {
    slug: 'youssef-fahmy',
    name: 'Youssef Fahmy',
    city: 'Alexandria',
    specialization: 'City Tours',
    languages: ['Arabic', 'English', 'French'],
    years: 6,
    image: 'img/guide-youssef-fahmy.jpg',
    email: 'youssef.fahmy@guider.eg',
    phone: '+20 101 664 2205',
    about:
      'Youssef guides walking tours of downtown Alexandria, the Bibliotheca and the Greco-Roman museum, with a stop for seafood on the corniche.',
    languageLevels: [
      { name: 'Arabic', level: 'Native' },
      { name: 'English', level: 'Fluent' },
      { name: 'French', level: 'Conversational' },
    ],
    specializations: ['City Tours', 'Museums'],
    experience: [
      { years: '2020 - Present', role: 'City Guide', place: 'Alexandria', text: 'Downtown walking tours and museum visits.' },
    ],
  },
  {
    slug: 'layla-mostafa',
    name: 'Layla Mostafa',
    city: 'Siwa Oasis',
    specialization: 'Nature Tours',
    languages: ['Arabic', 'English'],
    years: 7,
    image: 'img/guide-layla-mostafa.jpg',
    email: 'layla.mostafa@guider.eg',
    phone: '+20 105 220 9984',
    about:
      'Layla is a Siwan guide working on the salt lakes, the sand sea and the old Shali fortress, with a focus on the oasis’s Amazigh heritage.',
    languageLevels: [
      { name: 'Arabic', level: 'Native' },
      { name: 'English', level: 'Fluent' },
    ],
    specializations: ['Nature Tours', 'Cultural Experiences'],
    experience: [
      { years: '2019 - Present', role: 'Oasis Guide', place: 'Siwa', text: 'Salt lake days, sand sea 4x4 trips and heritage walks.' },
    ],
  },
]

export function findGuide(slug) {
  return guides.find((guide) => guide.slug === slug)
}
