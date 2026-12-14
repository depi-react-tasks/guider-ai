// The demo chat brain: a small scripted knowledge base in English and Arabic.
// No API key needed, which is why the live demo always answers.
// When a real model is connected (see server/chat.js) the page uses that instead.

// Every topic has an English and an Arabic answer.
const topics = [
  {
    keys: ['hello', 'hi', 'hey', 'salam', 'مرحبا', 'اهلا', 'أهلا', 'السلام'],
    en: 'Hello! I am Guider, your Egypt travel assistant. Tell me how many days you have and what you like (history, sea, desert) and I will suggest a route.',
    ar: 'أهلاً بك! أنا جايدر، مساعدك للسفر في مصر. قل لي عدد الأيام التي لديك وما تحبه (تاريخ، بحر، صحراء) وسأقترح لك برنامجاً.',
  },
  {
    keys: ['cairo', 'giza', 'pyramid', 'القاهرة', 'الجيزة', 'الأهرامات', 'الاهرامات'],
    en: 'Cairo and Giza need two full days: the pyramids and the Grand Egyptian Museum on day one, then Islamic Cairo, Khan El Khalili and the Citadel on day two. Tickets to the Giza plateau are about 540 EGP for foreigners, and the GEM is about 1,200 EGP.',
    ar: 'القاهرة والجيزة تحتاجان يومين كاملين: الأهرامات والمتحف المصري الكبير في اليوم الأول، ثم القاهرة الإسلامية وخان الخليلي والقلعة في اليوم الثاني. تذكرة هضبة الأهرامات حوالي ٥٤٠ جنيهاً للأجانب، والمتحف الكبير حوالي ١٢٠٠ جنيه.',
  },
  {
    keys: ['luxor', 'karnak', 'valley of the kings', 'الأقصر', 'الكرنك', 'وادي الملوك'],
    en: 'Luxor is best over two days: Karnak and Luxor temple on the east bank, then the Valley of the Kings, Hatshepsut temple and the Colossi of Memnon on the west bank. Go at 7:00 in the morning, the sites are empty and cool. A private guide for a day is about 1,500 EGP.',
    ar: 'الأقصر تكفيها يومان: الكرنك ومعبد الأقصر في البر الشرقي، ثم وادي الملوك ومعبد حتشبسوت وتمثالا ممنون في البر الغربي. ابدأ الساعة السابعة صباحاً، الأماكن تكون هادئة والجو ألطف. المرشد الخاص ليوم كامل حوالي ١٥٠٠ جنيه.',
  },
  {
    keys: ['aswan', 'abu simbel', 'nubian', 'أسوان', 'ابو سمبل', 'أبو سمبل', 'النوبة'],
    en: 'From Aswan: a felucca sunset is about 900 EGP for two, a Nubian village dinner about 700 EGP, and the Abu Simbel day trip leaves at 3:30 in the morning and costs around 1,200 EGP with the convoy and entry.',
    ar: 'من أسوان: رحلة فلوكة عند الغروب حوالي ٩٠٠ جنيه لشخصين، وعشاء في قرية نوبية حوالي ٧٠٠ جنيه، ورحلة أبو سمبل تبدأ الثالثة والنصف صباحاً وتكلف حوالي ١٢٠٠ جنيه مع القافلة والتذكرة.',
  },
  {
    keys: ['siwa', 'سيوة', 'واحة'],
    en: 'Siwa is best from October to April. Two nights covers the salt lakes, Shali fortress, Cleopatra\'s bath and a sunset in the Great Sand Sea. Budget about 4,000 EGP per person per day with a driver and an eco-lodge. The drive from Cairo is long, so most people fly to Marsa Matrouh first.',
    ar: 'سيوة أجمل من أكتوبر إلى أبريل. ليلتان تكفيان لبحيرات الملح وقلعة شالي وعين كليوباترا وغروب في البحر الرملي الكبير. الميزانية حوالي ٤٠٠٠ جنيه للفرد يومياً مع سائق وإيكو لودج. الطريق من القاهرة طويل، لذلك الأفضل الطيران إلى مرسى مطروح أولاً.',
  },
  {
    keys: ['fayoum', 'fayyum', 'tunis', 'الفيوم', 'تونس'],
    en: 'Fayoum works as a day trip from Cairo: Tunis Village pottery, lunch on Lake Qarun and Magic Lake at sunset. It is about 100 km each way, so leave by 8:00 to skip the midday heat. A pottery class is around 1,150 EGP and the park entry is 250 EGP.',
    ar: 'الفيوم تصلح رحلة يوم من القاهرة: فخار قرية تونس، وغداء على بحيرة قارون، وغروب عند البحيرة السحرية. المسافة حوالي ١٠٠ كم لكل اتجاه، فاخرج الثامنة صباحاً لتجنب حرارة الظهر. ورشة الفخار حوالي ١١٥٠ جنيهاً ودخول المحمية ٢٥٠ جنيهاً.',
  },
  {
    keys: ['dahab', 'sinai', 'blue hole', 'دهب', 'سيناء', 'البحيرة الزرقاء'],
    en: 'Dahab is the easy diving base: shore diving at the Blue Hole, guesthouses on the beach, and a 4x4 into the desert canyons. A fun dive with gear is about 1,200 EGP. October and April have the best water and air temperatures.',
    ar: 'دهب أفضل قاعدة للغوص: غوص من الشاطئ عند البحيرة الزرقاء، ونزل بسيطة على البحر، ورحلة بسيارة دفع رباعي إلى الوديان. الغوصة مع العدة حوالي ١٢٠٠ جنيه. أكتوبر وأبريل أفضل وقت لحرارة الماء والجو.',
  },
  {
    keys: ['hurghada', 'marsa alam', 'red sea', 'diving', 'snorkel', 'الغردقة', 'مرسى علم', 'البحر الأحمر', 'غوص'],
    en: 'For the Red Sea, Hurghada is the easiest to reach and Marsa Alam has the quietest reefs with turtles and dugongs. A two-dive boat day is about 2,200 EGP including lunch. March to November is the season.',
    ar: 'للبحر الأحمر، الغردقة أسهل في الوصول ومرسى علم فيها أهدأ الشعاب مع السلاحف والأطوم. يوم غوصتين بالقارب حوالي ٢٢٠٠ جنيه شامل الغداء. الموسم من مارس إلى نوفمبر.',
  },
  {
    keys: ['alexandria', 'الإسكندرية', 'اسكندرية'],
    en: 'Alexandria is a good two-day stop: the Bibliotheca, the Qaitbay citadel, the Greek and Roman museum and a walk on the corniche. Seafood lunch in Anfushi is about 500 EGP for two. It is a 2.5 hour train from Cairo.',
    ar: 'الإسكندرية محطة جيدة ليومين: المكتبة، وقلعة قايتباي، والمتحف اليوناني الروماني، ومشي على الكورنيش. غداء سمك في الأنفوشي حوالي ٥٠٠ جنيه لشخصين. القطار من القاهرة ساعتان ونصف.',
  },
  {
    keys: ['best time', 'when to go', 'weather', 'month', 'season', 'heat', 'أفضل وقت', 'الطقس', 'الشهر', 'موسم', 'حرارة'],
    en: 'October to April is comfortable everywhere. December and January are cool in Cairo and cold at night in Luxor and Siwa. June to August is very hot inland, so put the Red Sea or the north coast in the middle of the day and sightsee before 10:00 and after 16:00.',
    ar: 'من أكتوبر إلى أبريل الجو معتدل في كل مكان. ديسمبر ويناير باردان في القاهرة وباردان ليلاً في الأقصر وسيوة. يونيو إلى أغسطس حار جداً في الداخل، فاجعل البحر الأحمر أو الساحل الشمالي في منتصف النهار والزيارات قبل العاشرة وبعد الرابعة.',
  },
  {
    keys: ['budget', 'cost', 'price', 'how much', 'cheap', 'money', 'ميزانية', 'سعر', 'تكلفة', 'كم', 'رخيص', 'فلوس'],
    en: 'Rough daily budgets per person: 2,500 EGP travelling light with trains and local food, 4,500 EGP comfortable with a private driver and a mid-range hotel, 9,000 EGP and up for boutique stays and private guides. Entry tickets are usually 300 to 1,200 EGP.',
    ar: 'ميزانية يومية تقريبية للفرد: ٢٥٠٠ جنيه للسفر الاقتصادي بالقطارات والأكل الشعبي، ٤٥٠٠ جنيه مريح مع سائق خاص وفندق متوسط، ٩٠٠٠ جنيه وأكثر للإقامة البوتيك والمرشد الخاص. تذاكر الدخول عادة من ٣٠٠ إلى ١٢٠٠ جنيه.',
  },
  {
    keys: ['train', 'flight', 'transport', 'bus', 'uber', 'careem', 'drive', 'قطار', 'طيران', 'مواصلات', 'أتوبيس', 'أوبر', 'كريم'],
    en: 'Between cities, the night train Cairo to Luxor or Aswan is about 1,200 EGP for a sleeper, flights are 2,000 to 3,000 EGP, and the bus is cheapest but slow. Inside cities use Uber or Careem rather than street taxis, and agree the fare before a private driver.',
    ar: 'بين المدن: قطار النوم من القاهرة إلى الأقصر أو أسوان حوالي ١٢٠٠ جنيه، والطيران من ٢٠٠٠ إلى ٣٠٠٠ جنيه، والأتوبيس أرخص لكنه أبطأ. داخل المدن استخدم أوبر أو كريم بدلاً من التاكسي، واتفق على السعر قبل السائق الخاص.',
  },
  {
    keys: ['pack', 'packing', 'clothes', 'dress', 'shoes', 'أحزم', 'شنطة', 'ملابس', 'هدوم', 'حقيبة'],
    en: 'Pack light cotton clothes, a hat, sunglasses, high-factor sunscreen, a refillable bottle and comfortable walking shoes. Add a light jacket for desert nights and a scarf for mosques. Modest dress (shoulders and knees covered) makes the day easier away from the coast.',
    ar: 'خد ملابس قطنية خفيفة، وقبعة، ونظارة شمس، وكريم حماية عالي، وزجاجة مياه، وجزمة مريحة للمشي. وزود جاكيت خفيف لليالي الصحراء وإيشارب للمساجد. اللبس المحتشم (كتف وركبة مغطاة) يسهّل اليوم بعيداً عن الساحل.',
  },
  {
    keys: ['safe', 'safety', 'woman', 'women', 'solo', 'harass', 'أمان', 'آمن', 'بنت', 'نساء', 'لوحدي', 'تحرش'],
    en: 'Egypt is generally safe and violent crime against tourists is rare. Solo women usually find the main annoyance is attention in busy markets: dress modestly away from the coast, use ride-hailing apps at night, sit in the back seat, and keep your hotel card with you. Tourist police numbers are 126.',
    ar: 'مصر آمنة عموماً والجرائم العنيفة ضد السياح نادرة. البنت المسافرة لوحدها غالباً بتضايقها النظرات في الأسواق: البسي محتشم بعيداً عن الساحل، واستخدمي تطبيقات النقل ليلاً، واقعدي في الكنبة الخلفية، وخلي كارت الفندق معاك. رقم شرطة السياحة ١٢٦.',
  },
  {
    keys: ['visa', 'entry', 'airport', 'customs', 'فيزا', 'تأشيرة', 'المطار', 'جمارك'],
    en: 'Most visitors get a visa on arrival at Cairo airport for 25 USD, or an e-visa before flying. Bring the exact cash and use the kiosk inside arrivals instead of the bank queue. Keep the entry stamp with your passport.',
    ar: 'معظم الزوار يحصلون على تأشيرة عند الوصول في مطار القاهرة بـ ٢٥ دولاراً، أو فيزا إلكترونية قبل السفر. خد الفلوس كاش بالظبط واستخدم الماكينة داخل الوصول بدل طابور البنك. وحافظ على ختم الدخول مع الباسبور.',
  },
  {
    keys: ['ramadan', 'eid', 'holiday', 'closed', 'friday', 'opening hours', 'رمضان', 'العيد', 'أجازة', 'مقفول', 'الجمعة', 'مواعيد'],
    en: 'In Ramadan many restaurants open only after sunset and some sites close earlier. On Fridays mosques are busy at midday prayer, so plan museums for the morning or late afternoon. Public holidays can close the Grand Egyptian Museum ticket office early.',
    ar: 'في رمضان كثير من المطاعم تفتح بعد المغرب وبعض الأماكن تغلق أبكر. يوم الجمعة المساجد مليانة في صلاة الظهر، فخلي المتاحف الصبح أو بعد العصر. الأعياد الرسمية قد تغلق شباك تذاكر المتحف المصري الكبير بدري.',
  },
  {
    keys: ['tip', 'tipping', 'baksheesh', 'بقشيش', 'إكرامية'],
    en: 'Tipping is normal: 10 percent in restaurants if service is not included, 20 to 50 EGP for a bathroom or parking attendant, and 100 to 200 EGP a day for a driver. Keep small notes with you.',
    ar: 'البقشيش عادي: ١٠٪ في المطاعم لو الخدمة غير محسوبة، و٢٠ إلى ٥٠ جنيهاً لعامل الحمام أو الموقف، و١٠٠ إلى ٢٠٠ جنيه يومياً للسائق. خلي معاك فكة صغيرة.',
  },
  {
    keys: ['food', 'eat', 'restaurant', 'vegetarian', 'koshary', 'أكل', 'مطعم', 'نباتي', 'كشري'],
    en: 'Try koshary (about 60 EGP), ful and taameya for breakfast, grilled bouri fish by the lakes, and Nubian tagines in Aswan. Vegetarians are fine: mezze, koshary, mahshi and lentil soup are everywhere. Drink bottled water outside the cities.',
    ar: 'جرب الكشري (حوالي ٦٠ جنيهاً)، والفول والطعمية في الفطار، وسمك البوري المشوي عند البحيرات، والطواجن النوبية في أسوان. النباتيون مرتاحون: مزة وكشري ومحشي وشوربة عدس في كل مكان. واشرب مياه معدنية خارج المدن.',
  },
  {
    keys: ['sim', 'internet', 'wifi', 'data', 'phone', 'شريحة', 'نت', 'إنترنت', 'واي فاي', 'تليفون'],
    en: 'A tourist SIM from Vodafone or Orange at the airport costs about 300 EGP for 20 GB and a month. Coverage is good in cities and weak in the desert, so download offline maps before Fayoum, Siwa or the White Desert.',
    ar: 'شريحة سياحية من فودافون أو أورنج في المطار بحوالي ٣٠٠ جنيه لـ ٢٠ جيجا وشهر. التغطية كويسة في المدن وضعيفة في الصحراء، فنزّل الخرايط أوفلاين قبل الفيوم وسيوة والصحراء البيضاء.',
  },
  {
    keys: ['currency', 'exchange', 'atm', 'card', 'عمله', 'عملة', 'صرافة', 'فلوس', 'كارت', 'فيزا كارد'],
    en: 'The currency is the Egyptian pound. Change money at a bank or an exchange office, not on the street. ATMs are everywhere in cities and cards work in hotels and bigger restaurants, but carry cash for markets, tips and small towns.',
    ar: 'العملة هي الجنيه المصري. غيّر فلوسك في بنك أو مكتب صرافة، مش في الشارع. الماكينات موجودة في كل المدن والكروت مقبولة في الفنادق والمطاعم الكبيرة، لكن خد كاش للأسواق والبقشيش والمدن الصغيرة.',
  },
  {
    keys: ['nile cruise', 'cruise', 'dahabiya', 'كروز', 'النيل', 'دهبية'],
    en: 'A Nile cruise Luxor to Aswan is three to four nights, from about 4,500 EGP per person per night on a good boat. Book the upper deck, check whether entry tickets are included, and add a night in Aswan for Abu Simbel.',
    ar: 'كروز النيل من الأقصر إلى أسوان من ٣ إلى ٤ ليالٍ، من حوالي ٤٥٠٠ جنيه للفرد في الليلة على مركب جيد. احجز في الدور العلوي، واسأل إذا كانت التذاكر مشمولة، وزود ليلة في أسوان لأبو سمبل.',
  },
  {
    keys: ['book', 'booking', 'cancel', 'reserve', 'حجز', 'احجز', 'إلغاء'],
    en: 'You can book any place from its page: pick a date, an activity and a guide, then pay. Free cancellation is up to 48 hours before the start on most experiences, and the booking reference looks like GDR-FYM-8842.',
    ar: 'تقدر تحجز أي مكان من صفحته: اختار التاريخ والنشاط والمرشد ثم ادفع. الإلغاء المجاني حتى ٤٨ ساعة قبل الموعد في أغلب التجارب، ورقم الحجز شكله زي GDR-FYM-8842.',
  },
  {
    keys: ['kids', 'family', 'children', 'أطفال', 'عيلة', 'أسرة'],
    en: 'With kids: the Grand Egyptian Museum, the pyramids at sunrise, the Fayoum pottery class and a Red Sea glass-bottom boat all work well. Avoid long desert drives in summer and keep the afternoon free for the pool.',
    ar: 'مع الأطفال: المتحف المصري الكبير، والأهرامات وقت الشروق، وورشة الفخار في الفيوم، وقارب القاع الزجاجي في البحر الأحمر. تجنب مشاوير الصحراء الطويلة في الصيف وخلي بعد الضهر للبسين.',
  },
  {
    keys: ['scam', 'hassle', 'price trick', 'نصب', 'تحايل'],
    en: 'The common tricks are inflated taxi fares, "the site is closed today" from someone offering a tour, and camel rides priced per minute. Use apps for transport, buy tickets at the official window, and agree the total before you get on.',
    ar: 'الحيل الشائعة هي سعر التاكسي المرتفع، وحد يقولك "المكان مقفول النهاردة" ويعرض عليك تور، وركوب الجمل بسعر الدقيقة. استخدم التطبيقات للمواصلات، واشتري التذاكر من الشباك الرسمي، واتفق على الإجمالي قبل ما تركب.',
  },
]

// Words that only make sense as a follow-up in Arabic.
const arabicHint = /[\u0600-\u06FF]/

export const ui = {
  en: {
    dir: 'ltr',
    title: 'Guider AI',
    subtitle: 'Egypt travel assistant',
    online: 'Online',
    typing: 'Guider is typing…',
    placeholder: 'Ask about routes, prices, best months…',
    send: 'Send',
    tryAsking: 'Try asking',
    pickTitle: 'Choose your language',
    pickSubtitle: 'I answer in the language you pick, and you can switch any time.',
    english: 'English',
    arabic: 'العربية',
    switchLabel: 'Language',
    preferPerson: 'Prefer a person?',
    preferPersonText: 'Your hosts and the Cairo team answer on the contacts page.',
    contacts: 'Contacts',
    planner: 'Open the planner',
    demoNote:
      'Demo mode: answers come from a written knowledge base of about 25 topics, not a live AI model. The project includes a backend route that uses a real model once an API key is added.',
    welcome:
      'Hello! I am Guider, your Egypt travel assistant. Ask me about places, prices, the best months, transport, packing or safety. You can write in English or Arabic.',
    fallback:
      'I can help with places, daily budgets, best months, transport between cities, packing, safety, visas, food and booking. Try "four days in Luxor and Aswan" or "is Siwa good in November?"',
    suggestions: [
      'Plan 5 days for a couple in November',
      'Cheapest way to see Luxor and Aswan',
      'Is Siwa worth the drive?',
      'What should I pack for a Nile cruise?',
    ],
  },
  ar: {
    dir: 'rtl',
    title: 'جايدر AI',
    subtitle: 'مساعد السفر في مصر',
    online: 'متصل',
    typing: 'جايدر بيكتب…',
    placeholder: 'اسأل عن المسارات والأسعار وأفضل الشهور…',
    send: 'إرسال',
    tryAsking: 'جرب تسأل',
    pickTitle: 'اختار لغتك',
    pickSubtitle: 'سأجيب باللغة التي تختارها، وتقدر تغيرها في أي وقت.',
    english: 'English',
    arabic: 'العربية',
    switchLabel: 'اللغة',
    preferPerson: 'تفضل شخص حقيقي؟',
    preferPersonText: 'المضيفون وفريق القاهرة يردون في صفحة جهات الاتصال.',
    contacts: 'جهات الاتصال',
    planner: 'افتح المخطط',
    demoNote:
      'وضع تجريبي: الردود من قاعدة معرفة مكتوبة تغطي حوالي ٢٥ موضوعاً، وليست من نموذج ذكاء اصطناعي مباشر. المشروع يحتوي على مسار في الخادم يستخدم نموذجاً حقيقياً عند إضافة مفتاح.',
    welcome:
      'أهلاً! أنا جايدر، مساعدك للسفر في مصر. اسألني عن الأماكن والأسعار وأفضل الشهور والمواصلات والشنطة والأمان. تكتب بالعربي أو الإنجليزي.',
    fallback:
      'أقدر أساعدك في الأماكن والميزانية اليومية وأفضل الشهور والمواصلات بين المدن والشنطة والأمان والتأشيرة والأكل والحجز. جرب "أربعة أيام في الأقصر وأسوان" أو "هل سيوة مناسبة في نوفمبر؟"',
    suggestions: [
      'خطة ٥ أيام لشخصين في نوفمبر',
      'أرخص طريقة للأقصر وأسوان',
      'هل سيوة تستاهل المشوار؟',
      'أحزم إيه لكروز النيل؟',
    ],
  },
}

// Find the best topic for a message. Longest keyword wins, so "abu simbel"
// beats "aswan" when both appear.
export function getReply(message, lang = 'en') {
  const text = (message || '').toLowerCase()
  let best = null
  let bestLength = 0

  for (const topic of topics) {
    for (const key of topic.keys) {
      if (text.includes(key.toLowerCase()) && key.length > bestLength) {
        best = topic
        bestLength = key.length
      }
    }
  }

  if (best) return best[lang] || best.en
  return ui[lang] ? ui[lang].fallback : ui.en.fallback
}

// The language of the first Arabic message wins even if the user picked English,
// which happens a lot when people type in Arabic out of habit.
export function looksArabic(text) {
  return arabicHint.test(text || '')
}
