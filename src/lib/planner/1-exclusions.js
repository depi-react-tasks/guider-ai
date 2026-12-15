// What a request like "remove the archaeological places" means, in Arabic and
// English, mapped onto the tags our own pool uses. The page enforces this
// itself, so a request is honoured even when the model ignores it.
export const GROUPS = [
  {
    id: 'heritage',
    tags: ['History & Culture', 'Religious Sites'],
    // the words that mean "antiquities" outright also take the museums with
    // them, because that is what someone asking for no archaeological places
    // means by it
    strong: ['اثر', 'أثر', 'اثار', 'آثار', 'اثرى', 'أثرى', 'اثرية', 'أثرية', 'archaeolog', 'ancient', 'antiquit', 'pharaon', 'فرعون'],
    alsoTags: ['Museums & Art'],
    words: [
      'اثر', 'أثر', 'اثار', 'آثار', 'اثرى', 'أثرى', 'اثرية', 'أثرية', 'معبد', 'معابد', 'مقبر', 'مقابر',
      'فرعون', 'فراعنة', 'تاريخ', 'تاريخي', 'حضار', 'حضارة', 'ديني', 'دينية',
      'archaeolog', 'ancient', 'historic', 'history', 'heritage', 'temple', 'temples', 'tomb', 'tombs',
      'pyramid', 'pharaon', 'ruin', 'monument', 'religio',
    ],
  },
  {
    id: 'museums',
    tags: ['Museums & Art'],
    words: ['متحف', 'متاحف', 'museum', 'museums', 'gallery'],
  },
  {
    id: 'shopping',
    tags: ['Shopping'],
    words: ['سوق', 'أسواق', 'اسواق', 'تسوق', 'شرا', 'shop', 'shopping', 'market', 'bazaar', 'souvenir'],
  },
  {
    id: 'nature',
    tags: ['Nature & Wildlife'],
    words: ['طبيعة', 'طبيعي', 'بحر', 'شاطئ', 'شواطئ', 'صحرا', 'صحراء', 'بحير', 'nature', 'beach', 'sea', 'desert', 'reef', 'park', 'lake'],
  },
  {
    id: 'food',
    tags: ['Food & Local Cuisine'],
    words: ['أكل', 'اكل', 'طعام', 'مطعم', 'مطاعم', 'food', 'restaurant', 'dinner', 'lunch', 'eat'],
  },
  {
    id: 'adventure',
    tags: ['Adventure'],
    words: ['مغامر', 'هايكنج', 'مشي', 'adventure', 'hike', 'trek', 'diving', 'snorkel', 'climb'],
  },
]

// Words that turn a category into "take this out of my plan".
const REMOVE = [
  'شيل', 'اشيل', 'أشيل', 'امسح', 'احذف', 'حذف', 'بدون', 'من غير', 'مش عايز', 'مش عاوز', 'مش محتاج',
  'مابغاش', 'مش حابب', 'لا اريد', 'لا أريد', 'استبعد', 'بطل',
  'remove', 'drop', 'without', 'no ', 'not ', 'exclude', 'skip', "don't", 'dont', 'avoid', 'take out', 'get rid', 'leave out',
]

export function parseRequest(text) {
  const t = String(text || '').toLowerCase()
  const lang = /[\u0600-\u06FF]/.test(t) ? 'ar' : 'en'
  const removing = REMOVE.some((word) => t.includes(word))
  const tags = new Set()
  const words = new Set()
  if (removing) {
    GROUPS.forEach((group) => {
      if (!group.words.some((word) => t.includes(word))) return
      group.tags.forEach((tag) => tags.add(tag))
      group.words.forEach((word) => words.add(word))
      if (group.strong && group.strong.some((word) => t.includes(word))) {
        (group.alsoTags || []).forEach((tag) => tags.add(tag))
      }
    })
  }
  return { lang, removing, excludeTags: [...tags], excludeWords: [...words] }
}

// Does this place fall into something the traveller asked to leave out?
export function excluded(record, title, excludeTags = [], excludeWords = []) {
  if (!excludeTags.length && !excludeWords.length) return false
  if (record && (record.tags || []).some((tag) => excludeTags.includes(tag))) return true
  const name = String(title || '').toLowerCase()
  return excludeWords.some((word) => word.length > 2 && name.includes(word))
}
