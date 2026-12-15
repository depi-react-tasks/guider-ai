// Who is travelling and where from: this decides the currency the plan is
// priced in and whether it uses Egyptian rates or the tourist ones.
export const COUNTRIES = [
  { code: 'US', name: 'United States', currency: 'USD' },
  { code: 'GB', name: 'United Kingdom', currency: 'GBP' },
  { code: 'DE', name: 'Germany', currency: 'EUR' },
  { code: 'FR', name: 'France', currency: 'EUR' },
  { code: 'IT', name: 'Italy', currency: 'EUR' },
  { code: 'ES', name: 'Spain', currency: 'EUR' },
  { code: 'NL', name: 'Netherlands', currency: 'EUR' },
  { code: 'SA', name: 'Saudi Arabia', currency: 'SAR' },
  { code: 'AE', name: 'United Arab Emirates', currency: 'AED' },
  { code: 'KW', name: 'Kuwait', currency: 'KWD' },
  { code: 'QA', name: 'Qatar', currency: 'QAR' },
  { code: 'JO', name: 'Jordan', currency: 'JOD' },
  { code: 'MA', name: 'Morocco', currency: 'MAD' },
  { code: 'DZ', name: 'Algeria', currency: 'DZD' },
  { code: 'TN', name: 'Tunisia', currency: 'TND' },
  { code: 'TR', name: 'Turkey', currency: 'TRY' },
  { code: 'RU', name: 'Russia', currency: 'RUB' },
  { code: 'CN', name: 'China', currency: 'CNY' },
  { code: 'JP', name: 'Japan', currency: 'JPY' },
  { code: 'IN', name: 'India', currency: 'INR' },
  { code: 'BR', name: 'Brazil', currency: 'BRL' },
  { code: 'CA', name: 'Canada', currency: 'CAD' },
  { code: 'AU', name: 'Australia', currency: 'AUD' },
  { code: 'OTHER', name: 'Somewhere else', currency: 'USD' },
]

export const currencyFor = (countryCode) => (COUNTRIES.find((country) => country.code === countryCode) || {}).currency || 'USD'

// An Egyptian visitor is priced in Egyptian pounds at the local rate; a visitor
// from abroad in their own currency at the tourist rate.
export function money(answers = {}) {
  const local = answers.visitor !== 'foreign'
  return {
    local,
    currency: local ? 'EGP' : currencyFor(answers.country),
    country: local ? 'Egypt' : (COUNTRIES.find((c) => c.code === answers.country) || {}).name || 'abroad',
  }
}
