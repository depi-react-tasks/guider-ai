// The pool the planner draws from: governorates plus every place record.
// Kept in three files so each one stays readable.
import { CAIRO_GIZA } from './places-cairo.js'
import { LUXOR_ASWAN } from './places-south.js'
import { OTHER_GOVERNORATES } from './places-other.js'

export const GOVERNORATES = [
  { id: 'cairo', name: 'Cairo', city: 'Cairo', base: 'Cairo' },
  { id: 'giza', name: 'Giza', city: 'Giza', base: 'Giza' },
  { id: 'luxor', name: 'Luxor', city: 'Luxor', base: 'Luxor' },
  { id: 'aswan', name: 'Aswan', city: 'Aswan', base: 'Aswan' },
  { id: 'redsea', name: 'Red Sea', city: 'Hurghada', base: 'Hurghada' },
  { id: 'sinai', name: 'South Sinai', city: 'Dahab', base: 'Dahab' },
  { id: 'matrouh', name: 'Matrouh', city: 'Siwa Oasis', base: 'Siwa Oasis' },
  { id: 'fayoum', name: 'Fayoum', city: 'Fayoum', base: 'Fayoum' },
  { id: 'alexandria', name: 'Alexandria', city: 'Alexandria', base: 'Alexandria' },
  { id: 'newvalley', name: 'New Valley', city: 'Farafra', base: 'Farafra' },
  { id: 'minya', name: 'Minya', city: 'Minya', base: 'Minya' },
  { id: 'sohag', name: 'Sohag', city: 'Sohag', base: 'Sohag' },
  { id: 'qena', name: 'Qena', city: 'Qena', base: 'Qena' },
  { id: 'beheira', name: 'Beheira', city: 'Rosetta', base: 'Rosetta' },
]

export const PLACES = [...CAIRO_GIZA, ...LUXOR_ASWAN, ...OTHER_GOVERNORATES]

// The first screen offers cities rather than governorates, so a city picked
// there has to be turned into the governorate that owns it.
export const CITY_TO_GOV = {
  Cairo: 'cairo',
  Giza: 'giza',
  Luxor: 'luxor',
  Aswan: 'aswan',
  'Siwa Oasis': 'matrouh',
  Fayoum: 'fayoum',
  Dahab: 'sinai',
  Alexandria: 'alexandria',
  Hurghada: 'redsea',
  Minya: 'minya',
  Sohag: 'sohag',
  Rosetta: 'beheira',
  Farafra: 'newvalley',
  Qena: 'qena',
}

export const govName = (id) => (GOVERNORATES.find((g) => g.id === id) || {}).name || id
export const govOf = (place) => govName(place.gov)
export const placesIn = (govId) => PLACES.filter((p) => p.gov === govId)
export const gemPool = (govIds) => PLACES.filter((p) => p.gem && govIds.includes(p.gov))
