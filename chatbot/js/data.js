// data.js - sample data for the Guider chatbot.
// There is no real database yet, so all the data here is made up for the demo.
// Every text has two versions: en (English) and ar (Arabic).

var GUIDER_DATA = {};

// ---------- cities ----------
// keys = words the user may type to mention the city
GUIDER_DATA.cities = [
  {
    id: 'cairo',
    keys: ['cairo', 'giza', 'pyramid', 'pyramids', 'sphinx', 'القاهره', 'القاهرة', 'الجيزه', 'الجيزة', 'الاهرامات', 'الأهرامات', 'هرم'],
    name: { en: 'Cairo and Giza', ar: 'القاهرة والجيزة' },
    desc: {
      en: 'Cairo and Giza are the best start for a first visit. We recommend two full days: the Pyramids, the Sphinx and the Grand Egyptian Museum on the first day, then Islamic Cairo, Khan El Khalili and the Citadel on the second day.',
      ar: 'القاهرة والجيزة هما أفضل بداية للزيارة الأولى. ننصح بيومين كاملين: الأهرامات وأبو الهول والمتحف المصري الكبير في اليوم الأول، ثم القاهرة الإسلامية وخان الخليلي والقلعة في اليوم الثاني.',
    },
    tips: {
      en: 'Giza plateau ticket is about 540 EGP for foreigners and the Grand Egyptian Museum about 1,200 EGP (sample prices). Visit early in the morning to avoid the heat.',
      ar: 'تذكرة هضبة الجيزة حوالي 540 جنيه للأجانب والمتحف المصري الكبير حوالي 1200 جنيه (أسعار تجريبية). يفضل الزيارة في الصباح الباكر لتجنب الحرارة.',
    },
    nearby: {
      en: 'Saqqara and Dahshur (ancient pyramids, quieter), Fayoum (a day trip with lakes and pottery), and Alexandria (2.5 hours by train).',
      ar: 'سقارة ودهشور (أهرامات قديمة وأهدأ)، والفيوم (رحلة يوم مع البحيرات والفخار)، والإسكندرية (ساعتان ونصف بالقطار).',
    },
  },
  {
    id: 'luxor',
    keys: ['luxor', 'karnak', 'valley of the kings', 'الاقصر', 'الأقصر', 'الكرنك', 'وادي الملوك'],
    name: { en: 'Luxor', ar: 'الأقصر' },
    desc: {
      en: 'Luxor is best over two days. Day one: Karnak and Luxor Temple on the east bank. Day two: the Valley of the Kings, Hatshepsut Temple and the Colossi of Memnon on the west bank.',
      ar: 'الأقصر تحتاج إلى يومين. اليوم الأول: معبد الكرنك ومعبد الأقصر في البر الشرقي. اليوم الثاني: وادي الملوك ومعبد حتشبسوت وتمثالا ممنون في البر الغربي.',
    },
    tips: {
      en: 'Start at 7:00 AM when the sites are cool and quiet. A private guide for one day is about 1,500 EGP (sample price).',
      ar: 'ابدأ الساعة السابعة صباحاً حيث يكون الجو لطيفاً والأماكن هادئة. المرشد الخاص ليوم كامل حوالي 1500 جنيه (سعر تجريبي).',
    },
    nearby: {
      en: 'Dendera Temple, Abydos, and a hot air balloon ride at sunrise over the west bank.',
      ar: 'معبد دندرة ومعبد أبيدوس، ورحلة البالون عند شروق الشمس فوق البر الغربي.',
    },
  },
  {
    id: 'aswan',
    keys: ['aswan', 'abu simbel', 'nubian', 'nubia', 'philae', 'اسوان', 'أسوان', 'ابو سمبل', 'أبو سمبل', 'النوبه', 'النوبة', 'فيلة'],
    name: { en: 'Aswan', ar: 'أسوان' },
    desc: {
      en: 'Aswan is calm and beautiful. Do not miss Philae Temple, a felucca ride on the Nile at sunset and a Nubian village visit. The Abu Simbel day trip leaves very early, around 3:30 AM.',
      ar: 'أسوان مدينة هادئة وجميلة. لا تفوت معبد فيلة ورحلة الفلوكة في النيل عند الغروب وزيارة القرية النوبية. رحلة أبو سمبل ليوم واحد تبدأ مبكراً جداً، حوالي الثالثة والنصف صباحاً.',
    },
    tips: {
      en: 'Felucca sunset ride is about 900 EGP for two, and the Abu Simbel day trip about 1,200 EGP with entry (sample prices).',
      ar: 'رحلة الفلوكة عند الغروب حوالي 900 جنيه لشخصين، ورحلة أبو سمبل حوالي 1200 جنيه شامل التذكرة (أسعار تجريبية).',
    },
    nearby: {
      en: 'Kom Ombo Temple, Edfu Temple, and the Nubian villages on Elephantine Island.',
      ar: 'معبد كوم أمبو ومعبد إدفو والقرى النوبية في جزيرة الفنتين.',
    },
  },
  {
    id: 'alexandria',
    keys: ['alexandria', 'alex', 'qaitbay', 'الاسكندريه', 'الإسكندرية', 'اسكندريه', 'اسكندرية', 'الاسكندرية', 'قايتباي'],
    name: { en: 'Alexandria', ar: 'الإسكندرية' },
    desc: {
      en: 'Alexandria is a good two-day stop: the Bibliotheca Alexandrina, Qaitbay Citadel, the Greco-Roman Museum and a walk on the Corniche. Seafood lunch in Anfushi is a local favourite.',
      ar: 'الإسكندرية محطة مناسبة ليومين: مكتبة الإسكندرية وقلعة قايتباي والمتحف اليوناني الروماني والتمشية على الكورنيش. وغداء السمك في الأنفوشي من أشهر التجارب.',
    },
    tips: {
      en: 'The train from Cairo takes about 2.5 hours. Seafood lunch is about 500 EGP for two (sample price).',
      ar: 'القطار من القاهرة يستغرق حوالي ساعتين ونصف. غداء السمك حوالي 500 جنيه لشخصين (سعر تجريبي).',
    },
    nearby: {
      en: 'El Alamein (war museum and beaches), Rosetta, and Marsa Matrouh beaches.',
      ar: 'العلمين (المتحف الحربي والشواطئ) ورشيد وشواطئ مرسى مطروح.',
    },
  },
  {
    id: 'siwa',
    keys: ['siwa', 'سيوه', 'سيوة', 'واحه', 'واحة'],
    name: { en: 'Siwa Oasis', ar: 'واحة سيوة' },
    desc: {
      en: 'Siwa is a quiet desert oasis. Two nights are enough for the salt lakes, Shali Fortress, Cleopatra Spring and sunset in the Great Sand Sea.',
      ar: 'سيوة واحة صحراوية هادئة. ليلتان تكفيان لبحيرات الملح وقلعة شالي وعين كليوباترا والغروب في البحر الرملي العظيم.',
    },
    tips: {
      en: 'Best from October to April. Budget about 4,000 EGP per person per day with a driver and an eco-lodge (sample price). Most visitors fly to Marsa Matrouh first.',
      ar: 'أفضل وقت من أكتوبر إلى أبريل. الميزانية حوالي 4000 جنيه للفرد يومياً مع سائق وإيكو لودج (سعر تجريبي). أغلب الزوار يسافرون جواً إلى مرسى مطروح أولاً.',
    },
    nearby: {
      en: 'Marsa Matrouh beaches and the Bahariya Oasis with the White Desert.',
      ar: 'شواطئ مرسى مطروح وواحة الباحرية مع الصحراء البيضاء.',
    },
  },
  {
    id: 'sharm',
    keys: ['sharm', 'sinai', 'dahab', 'blue hole', 'saint catherine', 'شرم', 'سيناء', 'دهب', 'سانت كاترين', 'البلو هول'],
    name: { en: 'Sharm El Sheikh, Dahab and Sinai', ar: 'شرم الشيخ ودهب وسيناء' },
    desc: {
      en: 'Sinai is the best region for diving and relaxing. Sharm El Sheikh has resorts and Ras Mohammed, Dahab is relaxed and famous for the Blue Hole, and Saint Catherine is for the Mount Sinai sunrise hike.',
      ar: 'سيناء أفضل منطقة للغوص والاسترخاء. شرم الشيخ فيها المنتجعات ورأس محمد، ودهب هادئة وتشتهر بالبلو هول، وسانت كاترين لتسلق جبل سيناء وقت الشروق.',
    },
    tips: {
      en: 'A dive with equipment is about 1,200 EGP in Dahab (sample price). October and April have the best weather.',
      ar: 'غوصة مع المعدات حوالي 1200 جنيه في دهب (سعر تجريبي). أكتوبر وأبريل أفضل وقت للطقس.',
    },
    nearby: {
      en: 'Nuweiba, Taba and the Colored Canyon.',
      ar: 'نويبع وطابا ووادي الكانيون الملون.',
    },
  },
  {
    id: 'hurghada',
    keys: ['hurghada', 'marsa alam', 'red sea', 'el gouna', 'الغردقه', 'الغردقة', 'مرسي علم', 'مرسى علم', 'البحر الاحمر', 'البحر الأحمر', 'الجونه', 'الجونة'],
    name: { en: 'Hurghada and Marsa Alam', ar: 'الغردقة ومرسى علم' },
    desc: {
      en: 'The Red Sea coast is ideal for snorkeling and diving. Hurghada is the easiest to reach, and Marsa Alam has quieter reefs with turtles and dolphins.',
      ar: 'ساحل البحر الأحمر مثالي للغطس والسنوركلينج. الغردقة الأسهل في الوصول، ومرسى علم فيها شعاب أهدأ مع السلاحف والدلافين.',
    },
    tips: {
      en: 'A two-dive boat day is about 2,200 EGP including lunch (sample price). The season is March to November.',
      ar: 'يوم الغوص بالقارب (غوصتان) حوالي 2200 جنيه شامل الغداء (سعر تجريبي). الموسم من مارس إلى نوفمبر.',
    },
    nearby: {
      en: 'Giftun Island, El Gouna and Safaga.',
      ar: 'جزيرة الجفتون والجونة وسفاجا.',
    },
  },
  {
    id: 'fayoum',
    keys: ['fayoum', 'fayyum', 'tunis village', 'الفيوم', 'تونس'],
    name: { en: 'Fayoum', ar: 'الفيوم' },
    desc: {
      en: 'Fayoum is an easy day trip from Cairo: Tunis Village pottery, lunch on Lake Qarun and sunset at Magic Lake.',
      ar: 'الفيوم رحلة يوم سهلة من القاهرة: فخار قرية تونس وغداء على بحيرة قارون وغروب الشمس عند البحيرة السحرية.',
    },
    tips: {
      en: 'It is about 100 km each way, so leave by 8:00 AM. A pottery class is about 1,150 EGP (sample price).',
      ar: 'المسافة حوالي 100 كم في كل اتجاه، لذلك يفضل الانطلاق الساعة الثامنة صباحاً. ورشة الفخار حوالي 1150 جنيه (سعر تجريبي).',
    },
    nearby: {
      en: 'Wadi El Rayan waterfalls and Wadi Al-Hitan (Whale Valley).',
      ar: 'شلالات وادي الريان ووادي الحيتان.',
    },
  },
];

// ---------- general questions ----------
// keys.en / keys.ar = words that show the user is asking about this topic
// chips = ids of the follow-up suggestion buttons shown under the answer
GUIDER_DATA.faqs = [
  {
    id: 'greeting',
    keys: { en: ['hello', 'hi', 'hey', 'good morning', 'good evening', 'greetings'], ar: ['مرحبا', 'اهلا', 'السلام عليكم', 'صباح الخير', 'مساء الخير', 'هلا'] },
    answer: {
      en: 'Welcome to Guider. I am the Guider virtual assistant. I can help you with questions about the platform, information about Egyptian cities, suggestions for places to visit, contacting our team and submitting a complaint. How may I assist you?',
      ar: 'مرحباً بكم في جايدر. أنا المساعد الافتراضي لمنصة جايدر. يمكنني مساعدتكم في الأسئلة عن المنصة، ومعلومات عن المدن المصرية، واقتراح أماكن للزيارة، والتواصل مع فريقنا، وتقديم شكوى. كيف يمكنني خدمتكم؟',
    },
    chips: ['about', 'best_time', 'contact', 'complaint'],
  },
  {
    id: 'thanks',
    keys: { en: ['thank', 'thanks', 'appreciate'], ar: ['شكرا', 'شكراً', 'متشكر', 'جزاك الله'] },
    answer: {
      en: 'You are most welcome. Please let me know if there is anything else I can help you with.',
      ar: 'العفو، يسعدنا خدمتكم. يرجى إخباري إذا كان هناك أي شيء آخر يمكنني المساعدة فيه.',
    },
    chips: ['about', 'suggest', 'contact'],
  },
  {
    id: 'bye',
    keys: { en: ['bye', 'goodbye', 'see you'], ar: ['مع السلامه', 'مع السلامة', 'وداعا', 'سلام'] },
    answer: {
      en: 'Thank you for contacting Guider. We wish you a pleasant and safe trip.',
      ar: 'شكراً لتواصلكم مع جايدر. نتمنى لكم رحلة سعيدة وآمنة.',
    },
    chips: [],
  },
  {
    id: 'about',
    keys: { en: ['what is guider', 'about guider', 'about the platform', 'what is this', 'what do you do', 'what can you do', 'help'], ar: ['انتو بتعملوا ايه', 'انتم ايه', 'انتو ايه', 'بتعملوا ايه', 'بتعملوا', 'انت مين', 'مين انت', 'ما هو جايدر', 'ايه جايدر', 'عن المنصه', 'عن المنصة', 'ما هي المنصه', 'ما هي المنصة', 'ماذا تفعل', 'جايدر', 'منصه', 'منصة', 'تقدر تساعد', 'مساعده', 'مساعدة'] },
    answer: {
      en: 'Guider is a tourism platform for Egypt. You can explore places and hidden gems, plan your trip with the AI planner, choose a certified local guide, book activities, receive a QR pass and keep your whole trip in one place.',
      ar: 'جايدر منصة سياحية لمصر. يمكنكم استكشاف الأماكن والجواهر المخفية، وتخطيط رحلتكم بالمخطط الذكي، واختيار مرشد محلي معتمد، وحجز الأنشطة، والحصول على رمز QR، وتنظيم رحلتكم كاملة في مكان واحد.',
    },
    chips: ['how_book', 'guides', 'planner', 'suggest'],
  },
  {
    id: 'how_book',
    keys: { en: ['i want to book', 'how can i book', 'how do i reserve', 'book a trip', 'book a tour', 'how to book', 'how do i book', 'booking', 'book a', 'reserve', 'reservation', 'make a booking'], ar: ['عاوز احجز', 'عاوزه احجز', 'عاوز اعمل حجز', 'عايز احجز', 'عايزه احجز', 'ازاي احجز', 'احجز ازاي', 'اعمل حجز', 'اعمل حجز ازاي', 'ازاي اعمل حجز', 'كيف احجز', 'كيف أحجز', 'طريقه الحجز', 'طريقة الحجز', 'احجز', 'حجز'] },
    answer: {
      en: 'To book: open the place or activity page, choose the date and number of people, select a guide if you wish, then go to Checkout and complete the payment. You will receive a booking reference and a QR pass on the Booking page.',
      ar: 'للحجز: افتحوا صفحة المكان أو النشاط، واختاروا التاريخ وعدد الأشخاص، ثم اختاروا المرشد إن رغبتم، وانتقلوا إلى صفحة الدفع وأكملوا العملية. ستحصلون على رقم حجز ورمز QR في صفحة الحجز.',
    },
    chips: ['payment', 'cancel', 'qr'],
  },
  {
    id: 'payment',
    keys: { en: ['payment', 'pay', 'credit card', 'visa card', 'mastercard', 'cash', 'payment methods', 'card'], ar: ['بدفع', 'هدفع', 'ادفع', 'أدفع', 'بالكارت', 'بالفيزا', 'بالبطاقه', 'ادفع ازاي', 'ازاي ادفع', 'الدفع ازاي', 'بكارت', 'كارت', 'فيزا كارت', 'ماستر كارد', 'الدفع', 'ادفع', 'أدفع', 'بطاقه', 'بطاقة', 'فيزا', 'كاش', 'طرق الدفع'] },
    answer: {
      en: 'You can pay by credit or debit card (Visa and Mastercard). Prices are shown in Egyptian pounds with an estimate in US dollars. If your payment fails, please check your card details and balance and try again, or contact our support team.',
      ar: 'يمكنكم الدفع ببطاقة الائتمان أو الخصم (فيزا وماستركارد). الأسعار معروضة بالجنيه المصري مع تقدير بالدولار الأمريكي. إذا فشلت عملية الدفع يرجى التأكد من بيانات البطاقة والرصيد وإعادة المحاولة، أو التواصل مع فريق الدعم.',
    },
    chips: ['payment_failed', 'cancel', 'contact'],
  },
  {
    id: 'payment_failed',
    keys: { en: ['payment failed', 'payment problem', 'card declined', 'charged twice', 'money deducted', 'not working payment', 'payment error'], ar: ['فشل الدفع', 'فشلت عملية الدفع', 'عمليه الدفع فشلت', 'الدفع فشل', 'مشكله في الدفع', 'مشكلة في الدفع', 'خصم مرتين', 'تم الخصم', 'رفضت البطاقه', 'رفضت البطاقة', 'خطأ في الدفع'] },
    answer: {
      en: 'We are sorry for the inconvenience. If the payment failed, please wait a few minutes and try again with the same card. If the amount was deducted but you did not receive a booking reference, please submit a complaint with your booking details and we will review it within 48 hours.',
      ar: 'نعتذر عن هذا الإزعاج. إذا فشلت عملية الدفع يرجى الانتظار بضع دقائق وإعادة المحاولة بنفس البطاقة. وإذا تم خصم المبلغ دون استلام رقم حجز، يرجى تقديم شكوى مع بيانات الحجز وسنراجعها خلال 48 ساعة.',
    },
    chips: ['complaint', 'contact'],
  },
  {
    id: 'cancel',
    keys: { en: ['cancel', 'refund', 'money back', 'change booking', 'modify booking', 'cancellation'], ar: ['عاوز الغي', 'عاوزه الغي', 'عاوز فلوسي', 'عايز الغي', 'عايزه الغي', 'الغي الحجز', 'الغاء الحجز', 'ارجع فلوسي', 'رجع فلوسي', 'عايز فلوسي', 'فلوسي', 'الغاء', 'إلغاء', 'الغي', 'ألغي', 'استرداد', 'استرجاع', 'تعديل الحجز', 'تغيير الحجز'] },
    answer: {
      en: 'You can cancel a booking from the Trip page. Cancellations made at least 48 hours before the activity are refunded in full (sample policy). Refunds usually reach your card within 5 to 10 working days.',
      ar: 'يمكنكم إلغاء الحجز من صفحة الرحلة. الإلغاء قبل موعد النشاط بـ 48 ساعة على الأقل يتم استرداد المبلغ كاملاً (سياسة تجريبية). يصل المبلغ عادةً إلى بطاقتكم خلال 5 إلى 10 أيام عمل.',
    },
    chips: ['contact', 'complaint'],
  },
  {
    id: 'login',
    keys: { en: ['login', 'log in', 'sign in', 'password', 'forgot password', 'cannot login', 'cant login', 'account', 'sign up', 'signup', 'register', 'create account'], ar: ['ادخل على الموقع', 'ادخل الموقع', 'ازاي ادخل', 'مش عارف ادخل', 'مش عارفه ادخل', 'نسيت الباسورد', 'الباسورد', 'باسورد', 'اسجل', 'أسجل', 'ازاي اسجل', 'عمل اكونت', 'اكونت', 'سجل دخول', 'تسجيل الدخول', 'تسجيل دخول', 'كلمه المرور', 'كلمة المرور', 'نسيت', 'حساب', 'انشاء حساب', 'إنشاء حساب', 'تسجيل جديد'] },
    answer: {
      en: 'To create an account, choose "Create account" on the login page and enter your name, email and password. If you forgot your password, select "Forgot Password?" on the login page and follow the steps sent to your email. If the problem continues, please contact support.',
      ar: 'لإنشاء حساب اختاروا "إنشاء حساب" من صفحة تسجيل الدخول وأدخلوا الاسم والبريد الإلكتروني وكلمة المرور. وإذا نسيتم كلمة المرور اختاروا "نسيت كلمة المرور" واتبعوا الخطوات المرسلة إلى بريدكم. وإذا استمرت المشكلة يرجى التواصل مع الدعم.',
    },
    chips: ['contact', 'complaint'],
  },
  {
    id: 'guides',
    keys: { en: ['guide', 'guides', 'tour guide', 'local guide', 'choose a guide', 'certified'], ar: ['عاوز مرشد', 'عاوزه مرشد', 'مرشد سياحي', 'عايز مرشد', 'عايزه مرشد', 'اختار مرشد', 'دليل', 'مرشدين', 'مرشد', 'مرشدين', 'مرشدة', 'دليل سياحي', 'اختيار المرشد'] },
    answer: {
      en: 'All guides on Guider are certified and reviewed by travellers. On the Activity page you can compare guides by language, rating and price, then choose one. Many guides speak Arabic, English, French, German and Russian.',
      ar: 'جميع المرشدين في جايدر معتمدون ومقيّمون من المسافرين. في صفحة النشاط يمكنكم المقارنة بين المرشدين حسب اللغة والتقييم والسعر ثم اختيار المناسب. كثير من المرشدين يتحدثون العربية والإنجليزية والفرنسية والألمانية والروسية.',
    },
    chips: ['contact_guide', 'how_book'],
  },
  {
    id: 'contact_guide',
    keys: { en: ['contact my guide', 'contact the guide', 'talk to guide', 'message guide', 'trip coordinator'], ar: ['اتواصل مع المرشد', 'التواصل مع المرشد', 'كلم المرشد', 'منسق الرحله', 'منسق الرحلة'] },
    answer: {
      en: 'After booking, open the Contact page to message your guide or the trip coordinator directly. Their details are also on your booking confirmation.',
      ar: 'بعد الحجز افتحوا صفحة التواصل لمراسلة المرشد أو منسق الرحلة مباشرة. كما تجدون بياناتهم في تأكيد الحجز.',
    },
    chips: ['contact', 'qr'],
  },
  {
    id: 'planner',
    keys: { en: ['planner', 'plan my trip', 'trip plan', 'itinerary', 'ai planner', 'plan a trip'], ar: ['خططلي', 'خطط لي', 'اعملي خطه', 'اعمللي خطه', 'جدول رحله', 'برنامج سياحي', 'رحله ٥ ايام', 'خطه رحله', 'المخطط', 'خطه', 'خطة', 'خطط رحلتي', 'برنامج رحله', 'برنامج رحلة', 'جدول الرحله', 'جدول الرحلة'] },
    answer: {
      en: 'The AI Planner asks six short questions: destination and duration, who is travelling, the style of trip, your daily budget, the pace of each day and any special needs. Then it prepares a day-by-day plan that you can edit and book.',
      ar: 'يطرح المخطط الذكي ستة أسئلة قصيرة: الوجهة والمدة، ومن يسافر معكم، ونوع الرحلة، والميزانية اليومية، ووتيرة كل يوم، وأي احتياجات خاصة. ثم يجهز برنامجاً يومياً يمكنكم تعديله وحجزه.',
    },
    chips: ['how_book', 'suggest'],
  },
  {
    id: 'qr',
    keys: { en: ['qr', 'ticket', 'pass', 'entry ticket', 'e-ticket'], ar: ['كيو ار', 'رمز', 'تذكره', 'تذكرة', 'تذاكر'] },
    answer: {
      en: 'After a successful booking you receive a QR pass on the QR Pass page. Show it at the entrance of the site or to your guide. We recommend saving a screenshot in case your internet connection is weak.',
      ar: 'بعد نجاح الحجز تحصلون على رمز QR في صفحة التذكرة. اعرضوه عند مدخل الموقع أو على المرشد. ننصح بحفظ لقطة شاشة تحسباً لضعف الإنترنت.',
    },
    chips: ['how_book', 'cancel'],
  },
  {
    id: 'contact',
    keys: { en: ['problem with my booking', 'booking has a problem', 'booking problem', 'i have a problem', 'i have an issue', 'contact', 'support', 'customer service', 'call', 'phone', 'email', 'talk to someone', 'speak to', 'human', 'agent', 'reach you', 'hotline'], ar: ['عاوز اكلم', 'عاوزه اكلم', 'مشكله في الحجز', 'مشكلة في الحجز', 'مشكله في الحجز بتاعي', 'في مشكله', 'عندي مشكله', 'عندي مشكلة', 'كلمني', 'عايز اكلم', 'عايزه اكلم', 'رقم التليفون', 'رقم الدعم', 'ايميل الدعم', 'اتواصل معاكم', 'اتصل بيكم', 'ازاي اتواصل', 'ازاي أتواصل', 'خدمه العملاء', 'خدمة العملاء', 'تواصل', 'اتواصل', 'دعم', 'خدمه العملاء', 'خدمة العملاء', 'اتصال', 'رقم', 'هاتف', 'بريد', 'موظف', 'كلم', 'أكلم', 'اكلم'] },
    answer: {
      en: 'The team\'s contact details are on the Contact Us page of the app, which is the only place they are kept up to date. I do not have an email address or a phone number I can give you here, and I will not guess one. If you want to file a complaint, type "complaint" and I will take it down step by step.',
      ar: 'بيانات التواصل مع الفريق موجودة في صفحة "اتصل بنا" داخل التطبيق، وهي المكان الوحيد اللي بيتحدث فيه. معايا هنا لا بريد إلكتروني ولا رقم هاتف أقدر أديهولك، ومش هخترع واحد. لو عايز تقدم شكوى اكتب "شكوى" وأنا هسجلها معاك خطوة بخطوة.',
    },
    chips: ['complaint', 'emergency'],
  },
  {
    id: 'emergency',
    keys: { en: ['urgently', 'need help urgently', 'help urgently', 'emergency', 'police', 'ambulance', 'hospital', 'lost passport', 'lost', 'stolen', 'help me', 'urgent', 'tourist police'], ar: ['الحقوني', 'محتاج مساعده عاجله', 'تايه', 'تايهه', 'اتسرق', 'اتسرقت', 'ضاع مني', 'ضاعت', 'جوازي ضاع', 'طوارئ', 'شرطه', 'شرطة', 'اسعاف', 'إسعاف', 'مستشفي', 'مستشفى', 'ضاع', 'ضياع', 'سرقه', 'سرقة', 'عاجل', 'نجده', 'نجدة'] },
    answer: {
      en: 'In an emergency please call the official numbers: Tourist Police 126, Police 122, Ambulance 123. If you lost your passport, contact your embassy and the nearest Tourist Police office. You can also contact the Guider team and we will help as much as we can.',
      ar: 'في حالات الطوارئ يرجى الاتصال بالأرقام الرسمية: شرطة السياحة 126، الشرطة 122، الإسعاف 123. وإذا فقدتم جواز السفر تواصلوا مع سفارتكم وأقرب مكتب لشرطة السياحة. ويمكنكم أيضاً التواصل مع فريق جايدر وسنساعدكم قدر الإمكان.',
    },
    chips: ['contact', 'safety'],
  },
  {
    id: 'safety',
    keys: { en: ['safe', 'safety', 'is egypt safe', 'security', 'scam', 'scams', 'dangerous'], ar: ['امان', 'أمان', 'امنه', 'هل مصر امنه', 'مصر امنه', 'خايف', 'خايفه', 'مخاطر', 'نصابين', 'امان', 'أمان', 'آمنه', 'آمنة', 'امنه', 'الامان', 'الأمان', 'نصب', 'خطر'] },
    answer: {
      en: 'Egypt welcomes millions of visitors every year, and the main tourist areas have a dedicated Tourist Police. We advise using licensed guides, agreeing on prices before any ride or activity, and keeping your documents safe. Booking through Guider gives you verified guides and fixed prices.',
      ar: 'تستقبل مصر ملايين الزوار كل عام، والمناطق السياحية الرئيسية بها شرطة سياحة مخصصة. ننصح باستخدام مرشدين مرخصين، والاتفاق على الأسعار قبل أي رحلة أو نشاط، والحفاظ على الوثائق. والحجز عبر جايدر يضمن لكم مرشدين موثقين وأسعاراً ثابتة.',
    },
    chips: ['emergency', 'guides'],
  },
  {
    id: 'best_time',
    keys: { en: ['best time', 'when to go', 'when should', 'weather', 'season', 'hot', 'winter', 'summer', 'temperature'], ar: ['اسافر امتي', 'امتي اجي', 'امتي احسن', 'إمتى أحسن', 'احسن وقت', 'أحسن وقت', 'الجو عامل', 'الجو عامل ايه', 'الجو ايه', 'امتي اسافر', 'إمتى أسافر', 'احسن شهر', 'أحسن شهر', 'افضل وقت', 'أفضل وقت', 'امتي', 'إمتى', 'متى', 'الطقس', 'موسم', 'حر', 'شتاء', 'صيف', 'الجو'] },
    answer: {
      en: 'October to April is comfortable everywhere in Egypt. December and January are cool in Cairo and cold at night in Luxor and Siwa. From June to August it is very hot inland, so choose the Red Sea or the north coast and visit sites before 10:00 AM or after 4:00 PM.',
      ar: 'من أكتوبر إلى أبريل الطقس معتدل في كل أنحاء مصر. ديسمبر ويناير باردان في القاهرة وباردان ليلاً في الأقصر وسيوة. من يونيو إلى أغسطس الحرارة مرتفعة جداً في الداخل، لذلك اختاروا البحر الأحمر أو الساحل الشمالي وزوروا المواقع قبل العاشرة صباحاً أو بعد الرابعة عصراً.',
    },
    chips: ['budget', 'suggest', 'visa'],
  },
  {
    id: 'visa',
    keys: { en: ['visa', 'passport', 'entry requirements', 'documents', 'e-visa', 'entry'], ar: ['فيزا مصر', 'محتاج فيزا', 'محتاجه فيزا', 'تاشيره دخول', 'تأشيرة دخول', 'تاشيره', 'تأشيرة', 'جواز السفر', 'تاشيره', 'تأشيرة', 'تأشيره', 'جواز', 'جواز السفر', 'اوراق', 'أوراق', 'دخول مصر'] },
    answer: {
      en: 'Most visitors need a visa to enter Egypt. You can get an e-visa online or a visa on arrival at the main airports. Your passport must be valid for at least six months. Entry rules change, so please check the official Egyptian e-visa website or your embassy before you travel.',
      ar: 'يحتاج معظم الزوار إلى تأشيرة لدخول مصر. يمكن الحصول على التأشيرة الإلكترونية عبر الإنترنت أو عند الوصول في المطارات الرئيسية. ويجب أن يكون جواز السفر صالحاً لمدة ستة أشهر على الأقل. قواعد الدخول قد تتغير، لذلك يرجى مراجعة موقع التأشيرة الإلكترونية الرسمي أو سفارتكم قبل السفر.',
    },
    chips: ['best_time', 'budget'],
  },
  {
    id: 'budget',
    keys: { en: ['how much money', 'how expensive', 'is it expensive', 'trip cost', 'how much will', 'budget', 'cost', 'how much', 'price', 'prices', 'cheap', 'expensive', 'money', 'currency', 'exchange', 'egp', 'dollar', 'atm', 'tipping'], ar: ['بكام', 'كام', 'ايه الاسعار', 'أسعار', 'غالي', 'رخيص', 'هتكلف', 'هتكلفني', 'تكلفه', 'تكلفة', 'ميزانيه', 'ميزانية', 'احتاج فلوس', 'محتاج فلوس', 'ميزانيه', 'ميزانية', 'تكلفه', 'تكلفة', 'كم', 'بكام', 'سعر', 'اسعار', 'أسعار', 'رخيص', 'غالي', 'عمله', 'عملة', 'صرف', 'دولار', 'بقشيش'] },
    answer: {
      en: 'Estimated daily budget per person (sample): about 2,500 EGP for a simple trip, 4,500 EGP for a comfortable trip with a private driver and a mid-range hotel, and 9,000 EGP or more for luxury. The currency is the Egyptian pound (EGP). Cards are accepted in most hotels and restaurants, and cash is useful for small shops and tips (about 10% is usual).',
      ar: 'الميزانية اليومية التقريبية للفرد (تجريبية): حوالي 2500 جنيه لرحلة بسيطة، و4500 جنيه لرحلة مريحة مع سائق خاص وفندق متوسط، و9000 جنيه أو أكثر للرحلات الفاخرة. العملة هي الجنيه المصري. البطاقات مقبولة في أغلب الفنادق والمطاعم، والنقود مفيدة للمحلات الصغيرة والإكراميات (حوالي 10% معتاد).',
    },
    chips: ['payment', 'planner', 'best_time'],
  },
  {
    id: 'transport',
    keys: { en: ['get around', 'get from', 'get to', 'go to luxor', 'transport', 'transportation', 'taxi', 'uber', 'train', 'metro', 'flight', 'airport', 'bus', 'how to get', 'getting around', 'car'], ar: ['هروح', 'اروح الاقصر ازاي', 'ازاي اروح', 'اروح ازاي', 'ازاي اروح', 'ازاي أروح', 'اتحرك', 'أتحرك', 'ركوب', 'ازاي اتنقل', 'اوصل ازاي', 'أوصل ازاي', 'هروح ازاي', 'مواصلات', 'تاكسي', 'اوبر', 'أوبر', 'قطار', 'مترو', 'طيران', 'مطار', 'اتوبيس', 'أتوبيس', 'سياره', 'سيارة', 'التنقل', 'السفر بين'] },
    answer: {
      en: 'Between cities you can use domestic flights (Cairo to Luxor, Aswan, Sharm El Sheikh and Hurghada), the sleeper train to Luxor and Aswan, or a private car with a driver. Inside Cairo, ride-hailing apps such as Uber are convenient and clear in price. You can also add a private driver to your booking on Guider.',
      ar: 'بين المدن يمكنكم استخدام الرحلات الداخلية (من القاهرة إلى الأقصر وأسوان وشرم الشيخ والغردقة)، أو قطار النوم إلى الأقصر وأسوان، أو سيارة خاصة مع سائق. وداخل القاهرة تطبيقات النقل مثل أوبر مريحة وواضحة السعر. ويمكنكم أيضاً إضافة سائق خاص إلى حجزكم في جايدر.',
    },
    chips: ['budget', 'suggest', 'contact'],
  },
  {
    id: 'customs',
    keys: { en: ['dress', 'clothes', 'wear', 'dress code', 'customs', 'culture', 'etiquette', 'photography', 'photos', 'ramadan', 'language'], ar: ['ازاي البس', 'ألبس ايه', 'البس ايه', 'لبس ايه', 'اللبس', 'احتشام', 'عادات المصريين', 'لبس', 'البس', 'ألبس', 'ارتدي', 'ملابس', 'احتشام', 'عادات', 'تقاليد', 'ثقافه', 'ثقافة', 'تصوير', 'رمضان', 'لغه', 'لغة'] },
    answer: {
      en: 'Egyptians are welcoming and friendly. Light, modest clothing is recommended, especially at mosques and churches, where shoulders and knees should be covered. Please ask before photographing people and check photography rules inside museums and tombs. Arabic is the main language and English is widely understood in tourist areas.',
      ar: 'الشعب المصري مضياف وودود. يُنصح بارتداء ملابس خفيفة ومحتشمة خاصة في المساجد والكنائس مع تغطية الكتفين والركبتين. يرجى الاستئذان قبل تصوير الأشخاص والتأكد من قواعد التصوير داخل المتاحف والمقابر. اللغة الرئيسية هي العربية والإنجليزية مفهومة على نطاق واسع في المناطق السياحية.',
    },
    chips: ['halal', 'safety', 'best_time'],
  },
  {
    id: 'halal',
    keys: { en: ['with kids', 'family friendly', 'toddler', 'baby', 'halal', 'prayer', 'mosque', 'pray', 'muslim', 'food', 'restaurant', 'eat', 'vegetarian', 'family', 'kids', 'children'], ar: ['طفلين', 'طفل', 'عيال', 'ولاد', 'ينفع اجي', 'مناسب للاطفال', 'مناسبه للعائله', 'للصلاه', 'مكان للصلاه', 'اصلي', 'اكل حلال', 'اكل', 'أكل', 'اكلات', 'أكلات', 'مطعم كويس', 'اكل مصري', 'الاكل', 'حلال', 'صلاه', 'صلاة', 'مسجد', 'جامع', 'اكل', 'أكل', 'مطعم', 'مطاعم', 'نباتي', 'عائله', 'عائلة', 'اطفال', 'أطفال'] },
    answer: {
      en: 'Almost all restaurants in Egypt serve halal food, and mosques are available in every city and near the main sites. Guider lets you filter places that are family friendly, and our guides can arrange prayer times and family-friendly programs on request. Egyptian food such as koshary, ful and grilled meats is a must-try.',
      ar: 'تقدم أغلب المطاعم في مصر طعاماً حلالاً، والمساجد متوفرة في كل مدينة وقرب المواقع الرئيسية. تتيح جايدر تصفية الأماكن المناسبة للعائلات، ويمكن لمرشدينا ترتيب مواعيد الصلاة وبرامج مناسبة للعائلات عند الطلب. ومن الأكلات المصرية التي ننصح بتجربتها الكشري والفول والمشويات.',
    },
    chips: ['customs', 'guides', 'suggest'],
  },
  {
    id: 'save',
    keys: { en: ['save', 'saved', 'favorite', 'favourite', 'wishlist', 'bookmark'], ar: ['حفظ', 'احفظ', 'المفضله', 'المفضلة', 'المحفوظات'] },
    answer: {
      en: 'Select the heart icon on any place card to save it. You can find all saved places on the Saved page from the menu.',
      ar: 'اضغطوا على أيقونة القلب في بطاقة أي مكان لحفظه. وتجدون كل الأماكن المحفوظة في صفحة المحفوظات من القائمة.',
    },
    chips: ['planner', 'how_book'],
  },
  {
    id: 'suggest',
    keys: { en: ['most beautiful', 'which place', 'any ideas', 'what do you recommend', 'what should i see', 'you recommend', 'beautiful places', 'quiet place', 'best beach', 'best beaches', 'popular places', 'best places', 'top places', 'places to visit', 'places to see', 'what to see', 'things to do', 'must see', 'different places', 'worth visiting', 'where to go', 'attractions', 'sightseeing', 'best places to visit', 'top attractions', 'famous places', 'something new', 'suggest', 'recommend', 'recommendation', 'other places', 'more places', 'hidden gem', 'hidden gems', 'something different', 'what else', 'where should i go', 'ideas', 'not touristic', 'off the beaten'], ar: ['الحاجات الحلوه', 'حاجات حلوه', 'اعملها', 'عاوز اروح', 'عاوزه اروح', 'عايز اروح', 'عايزه اروح', 'تنصحني', 'تنصحيني', 'تنصح', 'مكان هادي', 'مكان هادى', 'اكتر مكان', 'اكثر مكان', 'احسن بحر', 'افضل بحر', 'ايه اللي اشوفه', 'اشوفه', 'تستاهل الزياره', 'المشهوره', 'يحبه السياح', 'يحبها السياح', 'اماكن مميزه', 'اماكن جديده', 'مش معروفه', 'مش مشهوره', 'غير مشهوره', 'مكان اروحه', 'اماكن مش معروفه', 'احسن اماكن', 'أحسن أماكن', 'افضل اماكن', 'أفضل أماكن', 'احسن مكان', 'اماكن مختلفه', 'أماكن مختلفة', 'مختلفه', 'ازور', 'أزور', 'ازورها', 'اشوف', 'أشوف', 'اشهر اماكن', 'أشهر أماكن', 'اهم اماكن', 'أهم أماكن', 'مكان حلو', 'اماكن حلوه', 'أماكن حلوة', 'حاجه حلوه', 'ترشحلي', 'ترشحلى', 'رشحلي', 'رشحلى', 'فين اروح', 'فين الاقي', 'اماكن سياحيه', 'أماكن سياحية', 'اجمل اماكن', 'أجمل أماكن', 'احلي اماكن', 'ايه الاماكن', 'ايه احسن', 'ايه افضل', 'ايه اجمل', 'اماكن للزياره', 'أماكن للزيارة', 'زياره', 'زيارة', 'اقترح', 'اقتراح', 'اقتراحات', 'رشح', 'ترشيح', 'ارشح', 'أرشح', 'اماكن اخري', 'أماكن أخرى', 'اماكن تانيه', 'جواهر', 'مخفيه', 'مخفية', 'حاجه تانيه', 'اروح فين', 'أروح فين', 'افكار', 'أفكار'] },
    answer: {
      en: 'Egypt has many different places, depending on what you like:\n- History: the Pyramids and the Grand Egyptian Museum in Cairo and Giza, Karnak and the Valley of the Kings in Luxor, Abu Simbel and Philae in Aswan.\n- Sea and diving: Dahab (Blue Hole), Sharm El Sheikh, Hurghada and Marsa Alam.\n- Desert and quiet places: Siwa Oasis, the White Desert near Bahariya, and Fayoum.\n- City life: Alexandria, Islamic Cairo and Khan El Khalili.\nTell me the city you will visit, or what you like (history, sea, desert), and I will suggest more.',
      ar: 'في مصر أماكن كثيرة ومختلفة حسب ما تفضلون:\n- التاريخ: الأهرامات والمتحف المصري الكبير في القاهرة والجيزة، والكرنك ووادي الملوك في الأقصر، وأبو سمبل وفيلة في أسوان.\n- البحر والغوص: دهب (البلو هول) وشرم الشيخ والغردقة ومرسى علم.\n- الصحراء والأماكن الهادئة: واحة سيوة والصحراء البيضاء قرب الباحرية والفيوم.\n- المدن: الإسكندرية والقاهرة الإسلامية وخان الخليلي.\nأخبروني بالمدينة التي ستزورونها، أو بما تحبون (تاريخ، بحر، صحراء)، وسأقترح عليكم المزيد.',
    },
    chips: ['city_cairo', 'city_luxor', 'city_siwa', 'best_time'],
  },
];

// ---------- complaint flow texts ----------
GUIDER_DATA.complaint = {
  keys: {
    en: ['complaint', 'complain', 'file a complaint', 'report a problem', 'report', 'unsatisfied', 'not happy', 'bad service'],
    ar: ['شكوي', 'شكوى', 'اشتكي', 'أشتكي', 'تقديم شكوى', 'ابلاغ', 'إبلاغ', 'غير راضي', 'سيئه', 'سيئة'],
  },
  cancelWords: { en: ['cancel', 'stop', 'never mind'], ar: ['الغاء', 'إلغاء', 'الغي', 'توقف'] },
  askName: {
    en: 'We are sorry to hear that. I will help you submit a complaint. Please enter your full name. (Type "cancel" at any time to stop.)',
    ar: 'نأسف لسماع ذلك. سأساعدكم في تقديم الشكوى. يرجى كتابة اسمكم الكامل. (اكتبوا "إلغاء" في أي وقت للتوقف).',
  },
  askEmail: {
    en: 'Thank you. Please enter your email address so our team can reply to you.',
    ar: 'شكراً لكم. يرجى كتابة بريدكم الإلكتروني ليتمكن فريقنا من الرد عليكم.',
  },
  badEmail: {
    en: 'This email address does not look correct. Please enter a valid email, for example name@example.com.',
    ar: 'يبدو أن البريد الإلكتروني غير صحيح. يرجى كتابة بريد صحيح، مثال: name@example.com.',
  },
  askText: {
    en: 'Please describe your complaint, including the booking reference if you have one.',
    ar: 'يرجى وصف الشكوى، مع ذكر رقم الحجز إن وجد.',
  },
  done: {
    en: 'Your complaint has been received. Reference number: {ticket}. Our team will contact you at {email} within 48 hours. We apologise for the inconvenience.',
    ar: 'تم استلام شكواكم. الرقم المرجعي: {ticket}. سيتواصل معكم فريقنا على {email} خلال 48 ساعة. نعتذر عن الإزعاج.',
  },
  cancelled: {
    en: 'The complaint has been cancelled. You can start again at any time by typing "complaint".',
    ar: 'تم إلغاء الشكوى. يمكنكم البدء من جديد في أي وقت بكتابة "شكوى".',
  },
};

// ---------- fallback (when the bot does not understand) ----------
GUIDER_DATA.fallback = {
  en: 'I am sorry, I could not find an answer to your question. You can ask me about the platform, a city in Egypt, places to visit, contacting our team or submitting a complaint. You can also contact our support team directly.',
  ar: 'عذراً، لم أتمكن من إيجاد إجابة لسؤالكم. يمكنكم سؤالي عن المنصة أو مدينة في مصر أو أماكن للزيارة أو التواصل مع فريقنا أو تقديم شكوى. ويمكنكم أيضاً التواصل مع فريق الدعم مباشرة.',
};
GUIDER_DATA.fallbackChips = ['about', 'suggest', 'contact', 'complaint'];

// ---------- text for the chip buttons ----------
// the chip text is also what gets sent when the user clicks it
GUIDER_DATA.chipText = {
  about: { en: 'What is Guider?', ar: 'ما هي منصة جايدر؟' },
  how_book: { en: 'How do I book?', ar: 'كيف أحجز؟' },
  payment: { en: 'Payment methods', ar: 'طرق الدفع' },
  payment_failed: { en: 'My payment failed', ar: 'فشلت عملية الدفع' },
  cancel: { en: 'Cancel or refund', ar: 'الإلغاء والاسترداد' },
  guides: { en: 'Choosing a guide', ar: 'اختيار المرشد' },
  contact_guide: { en: 'Contact my guide', ar: 'التواصل مع المرشد' },
  planner: { en: 'AI trip planner', ar: 'المخطط الذكي' },
  qr: { en: 'QR pass', ar: 'رمز QR' },
  contact: { en: 'Contact support', ar: 'التواصل مع الدعم' },
  complaint: { en: 'Submit a complaint', ar: 'تقديم شكوى' },
  emergency: { en: 'Emergency numbers', ar: 'أرقام الطوارئ' },
  safety: { en: 'Is it safe?', ar: 'هل مصر آمنة؟' },
  best_time: { en: 'Best time to visit', ar: 'أفضل وقت للزيارة' },
  visa: { en: 'Visa and passport', ar: 'التأشيرة وجواز السفر' },
  budget: { en: 'Budget and prices', ar: 'الميزانية والأسعار' },
  transport: { en: 'Transportation', ar: 'المواصلات' },
  customs: { en: 'Dress code and customs', ar: 'الملابس والعادات' },
  halal: { en: 'Halal food and prayer', ar: 'الأكل الحلال والصلاة' },
  suggest: { en: 'Suggest other places', ar: 'اقترح أماكن أخرى' },
  city_cairo: { en: 'Tell me about Cairo', ar: 'معلومات عن القاهرة' },
  city_luxor: { en: 'Tell me about Luxor', ar: 'معلومات عن الأقصر' },
  city_siwa: { en: 'Tell me about Siwa', ar: 'معلومات عن سيوة' },
};
if (typeof module !== "undefined") module.exports = GUIDER_DATA;
