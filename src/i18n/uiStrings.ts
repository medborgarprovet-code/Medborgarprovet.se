// Centralized UI strings used across pages that aren't part of the legacy
// translations object in LanguageContext. Keep keys minimal and reusable.
// Quiz questions are intentionally NOT translated (always Swedish).

export type UILang = "sv" | "en" | "ar" | "so" | "fa" | "tr";

interface ForumUI {
  pageTitle: string;
  pageSubtitle: string;
  newPost: string;
  admin: string;
  search: string;
  latest: string;
  popular: string;
  trending: string;
  categories: string;
  all: string;
  noPosts: string;
  beFirst: string;
  createPost: string;
  replies: string;
  bannedToast: string;
  loadError: string;
  goToForum: string;
  latestInForum: string;
  fromCommunity: string;
  freeToJoin: string;
  noPostsYet: string;
  startDiscussion: string;
  filterAll: string;
  filterMine: string;
}

interface WelcomeUI {
  welcome: string;
  loggedInIntro: string;
  yourProfile: string;
  accountInfo: string;
  memberSince: string;
  startTest: string;
  startTestDesc: string;
  startPracticing: string;
  myProgress: string;
  myProgressDesc: string;
  viewProgress: string;
  forum: string;
  forumDesc: string;
  goToForum: string;
  yourSubscription: string;
  manageSubscription: string;
  currentPlan: string;
  free: string;
  premium: string;
  fourMonth: string;
  cancelled: string;
  cancelledDesc: (date: string) => string;
  nextBilling: string;
  accessUntil: string;
  includedFeatures: string;
  upgradeToPremium: string;
  buyFourMonth: string;
  manageInStripe: string;
  stripePortalNote: string;
  aboutTest: string;
  aboutTestDesc: string;
  readMore: string;
  thanksForPurchase: string;
  cantOpenPortal: string;
  cantStartCheckout: string;
  noCheckoutUrl: string;
  premiumFeatures: string[];
  freeFeatures: string[];
}

interface CommonUI {
  back: string;
  loading: string;
  cancel: string;
  save: string;
  delete: string;
  confirm: string;
  language: string;
}

export interface UIStrings {
  forum: ForumUI;
  welcome: WelcomeUI;
  common: CommonUI;
}

const sv: UIStrings = {
  forum: {
    pageTitle: "Community Forum",
    pageSubtitle: "Diskutera, ställ frågor och dela erfarenheter — på ditt språk.",
    newPost: "Nytt inlägg",
    admin: "Admin",
    search: "Sök i forumet...",
    latest: "Senaste",
    popular: "Populära",
    trending: "Trendande",
    categories: "Kategorier",
    all: "Alla",
    noPosts: "Inga inlägg ännu",
    beFirst: "Var först med att starta en diskussion!",
    createPost: "Skapa inlägg",
    replies: "svar",
    bannedToast: "Ditt konto är avstängt från att skapa inlägg.",
    loadError: "Kunde inte hämta inlägg",
    goToForum: "Gå till forumet",
    latestInForum: "Senaste i forumet",
    fromCommunity: "Diskussioner från communityn — på sex språk.",
    freeToJoin: "Gratis att läsa och delta",
    noPostsYet: "Inga inlägg ännu",
    startDiscussion: "Var först att starta en diskussion.",
    filterAll: "Alla språk",
    filterMine: "Mitt språk",
  },
  welcome: {
    welcome: "Välkommen!",
    loggedInIntro: "Du är nu inloggad och kan börja använda alla funktioner.",
    yourProfile: "Din profil",
    accountInfo: "Information om ditt konto",
    memberSince: "Medlem sedan",
    startTest: "Starta provet",
    startTestDesc: "Öva på medborgarskapsprovet med våra frågor",
    startPracticing: "Börja öva",
    myProgress: "Mina framsteg",
    myProgressDesc: "Se dina resultat och hur du utvecklas",
    viewProgress: "Visa framsteg",
    forum: "Forum",
    forumDesc: "Diskutera med andra som förbereder sig",
    goToForum: "Gå till forum",
    yourSubscription: "Ditt abonnemang",
    manageSubscription: "Hantera ditt abonnemang och faktureringsdetaljer",
    currentPlan: "Nuvarande plan:",
    free: "Gratis",
    premium: "Premium",
    fourMonth: "4-månaderspaket",
    cancelled: "Abonnemanget är uppsagt",
    cancelledDesc: (date) =>
      `Ditt Premium-abonnemang är aktivt fram till ${date}. Därefter återgår ditt konto till gratisversionen.`,
    nextBilling: "Nästa fakturering:",
    accessUntil: "Tillgång till och med:",
    includedFeatures: "Inkluderade funktioner:",
    upgradeToPremium: "Uppgradera till Premium (99 kr/mån)",
    buyFourMonth: "Köp 4-mån (299 kr)",
    manageInStripe: "Hantera abonnemang i Stripe",
    stripePortalNote:
      "I Stripe-portalen kan du uppgradera, nedgradera, byta betalkort eller avsluta din prenumeration.",
    aboutTest: "Om medborgarskapsprovet",
    aboutTestDesc: "Läs mer om provet och hur du förbereder dig",
    readMore: "Läs mer",
    thanksForPurchase: "Tack för ditt köp! Uppdaterar din behörighet...",
    cantOpenPortal: "Kunde inte öppna kundportalen",
    cantStartCheckout: "Kunde inte starta checkout",
    noCheckoutUrl: "Ingen checkout-URL mottagen",
    premiumFeatures: [
      "Obegränsad tillgång till alla kapitel",
      "Alla quiz och övningar",
      "Språkstöd på 6 språk",
      "15 min gratis juridisk rådgivning",
    ],
    freeFeatures: [
      "1 nytt kapitel per dygn",
      "Tidigare öppnade kapitel kan läsas igen",
      "Forumtillgång",
    ],
  },
  common: {
    back: "Tillbaka",
    loading: "Laddar...",
    cancel: "Avbryt",
    save: "Spara",
    delete: "Ta bort",
    confirm: "Bekräfta",
    language: "Språk",
  },
};

const en: UIStrings = {
  forum: {
    pageTitle: "Community Forum",
    pageSubtitle: "Discuss, ask questions and share experiences — in your language.",
    newPost: "New post",
    admin: "Admin",
    search: "Search the forum...",
    latest: "Latest",
    popular: "Popular",
    trending: "Trending",
    categories: "Categories",
    all: "All",
    noPosts: "No posts yet",
    beFirst: "Be the first to start a discussion!",
    createPost: "Create post",
    replies: "replies",
    bannedToast: "Your account is banned from creating posts.",
    loadError: "Could not load posts",
    goToForum: "Go to forum",
    latestInForum: "Latest in the forum",
    fromCommunity: "Discussions from the community — in six languages.",
    freeToJoin: "Free to read and join",
    noPostsYet: "No posts yet",
    startDiscussion: "Be the first to start a discussion.",
    filterAll: "All languages",
    filterMine: "My language",
  },
  welcome: {
    welcome: "Welcome!",
    loggedInIntro: "You're now logged in and can start using all features.",
    yourProfile: "Your profile",
    accountInfo: "Information about your account",
    memberSince: "Member since",
    startTest: "Start the test",
    startTestDesc: "Practice for the citizenship test with our questions",
    startPracticing: "Start practicing",
    myProgress: "My progress",
    myProgressDesc: "See your results and how you're developing",
    viewProgress: "View progress",
    forum: "Forum",
    forumDesc: "Discuss with others who are preparing",
    goToForum: "Go to forum",
    yourSubscription: "Your subscription",
    manageSubscription: "Manage your subscription and billing details",
    currentPlan: "Current plan:",
    free: "Free",
    premium: "Premium",
    fourMonth: "4-month plan",
    cancelled: "Subscription cancelled",
    cancelledDesc: (date) =>
      `Your Premium subscription is active until ${date}. After that, your account returns to the free version.`,
    nextBilling: "Next billing:",
    accessUntil: "Access until:",
    includedFeatures: "Included features:",
    upgradeToPremium: "Upgrade to Premium (99 SEK/mo)",
    buyFourMonth: "Buy 4 months (299 SEK)",
    manageInStripe: "Manage subscription in Stripe",
    stripePortalNote:
      "In the Stripe portal you can upgrade, downgrade, change payment card or cancel your subscription.",
    aboutTest: "About the citizenship test",
    aboutTestDesc: "Read more about the test and how to prepare",
    readMore: "Read more",
    thanksForPurchase: "Thank you for your purchase! Updating your access...",
    cantOpenPortal: "Could not open the customer portal",
    cantStartCheckout: "Could not start checkout",
    noCheckoutUrl: "No checkout URL received",
    premiumFeatures: [
      "Unlimited access to all chapters",
      "All quizzes and exercises",
      "Language support in 6 languages",
      "15 min free legal advice",
    ],
    freeFeatures: [
      "1 new chapter per day",
      "Previously opened chapters can be re-read",
      "Forum access",
    ],
  },
  common: {
    back: "Back",
    loading: "Loading...",
    cancel: "Cancel",
    save: "Save",
    delete: "Delete",
    confirm: "Confirm",
    language: "Language",
  },
};

const ar: UIStrings = {
  forum: {
    pageTitle: "منتدى المجتمع",
    pageSubtitle: "ناقش، اطرح الأسئلة وشارك تجاربك — بلغتك.",
    newPost: "مشاركة جديدة",
    admin: "المسؤول",
    search: "ابحث في المنتدى...",
    latest: "الأحدث",
    popular: "الأكثر شعبية",
    trending: "الرائج",
    categories: "الفئات",
    all: "الكل",
    noPosts: "لا توجد مشاركات بعد",
    beFirst: "كن أول من يبدأ نقاشًا!",
    createPost: "إنشاء مشاركة",
    replies: "ردود",
    bannedToast: "حسابك محظور من إنشاء المشاركات.",
    loadError: "تعذر تحميل المشاركات",
    goToForum: "اذهب إلى المنتدى",
    latestInForum: "الأحدث في المنتدى",
    fromCommunity: "نقاشات من المجتمع — بست لغات.",
    freeToJoin: "مجاني للقراءة والمشاركة",
    noPostsYet: "لا توجد مشاركات بعد",
    startDiscussion: "كن أول من يبدأ نقاشًا.",
    filterAll: "جميع اللغات",
    filterMine: "لغتي",
  },
  welcome: {
    welcome: "مرحبًا!",
    loggedInIntro: "لقد سجلت الدخول الآن ويمكنك البدء باستخدام جميع الميزات.",
    yourProfile: "ملفك الشخصي",
    accountInfo: "معلومات عن حسابك",
    memberSince: "عضو منذ",
    startTest: "ابدأ الاختبار",
    startTestDesc: "تدرّب على اختبار الجنسية بأسئلتنا",
    startPracticing: "ابدأ التدريب",
    myProgress: "تقدمي",
    myProgressDesc: "اطلع على نتائجك وكيف تتطور",
    viewProgress: "عرض التقدم",
    forum: "المنتدى",
    forumDesc: "ناقش مع آخرين يستعدون للاختبار",
    goToForum: "اذهب إلى المنتدى",
    yourSubscription: "اشتراكك",
    manageSubscription: "إدارة اشتراكك وتفاصيل الفوترة",
    currentPlan: "الخطة الحالية:",
    free: "مجاني",
    premium: "بريميوم",
    fourMonth: "باقة 4 أشهر",
    cancelled: "تم إلغاء الاشتراك",
    cancelledDesc: (date) =>
      `اشتراكك في بريميوم نشط حتى ${date}. بعد ذلك يعود حسابك إلى النسخة المجانية.`,
    nextBilling: "الفاتورة التالية:",
    accessUntil: "الوصول حتى:",
    includedFeatures: "الميزات المضمنة:",
    upgradeToPremium: "ترقية إلى بريميوم (99 كرونة/شهر)",
    buyFourMonth: "اشترِ 4 أشهر (299 كرونة)",
    manageInStripe: "إدارة الاشتراك في Stripe",
    stripePortalNote:
      "في بوابة Stripe يمكنك الترقية، الخفض، تغيير البطاقة أو إلغاء الاشتراك.",
    aboutTest: "عن اختبار الجنسية",
    aboutTestDesc: "اقرأ المزيد عن الاختبار وكيفية الاستعداد",
    readMore: "اقرأ المزيد",
    thanksForPurchase: "شكرًا لشرائك! جاري تحديث صلاحياتك...",
    cantOpenPortal: "تعذر فتح بوابة العملاء",
    cantStartCheckout: "تعذر بدء عملية الدفع",
    noCheckoutUrl: "لم يتم استلام رابط الدفع",
    premiumFeatures: [
      "وصول غير محدود لجميع الفصول",
      "جميع الاختبارات والتمارين",
      "دعم 6 لغات",
      "15 دقيقة استشارة قانونية مجانية",
    ],
    freeFeatures: [
      "فصل جديد واحد كل يوم",
      "إعادة قراءة الفصول المفتوحة سابقًا",
      "الوصول إلى المنتدى",
    ],
  },
  common: {
    back: "رجوع",
    loading: "جاري التحميل...",
    cancel: "إلغاء",
    save: "حفظ",
    delete: "حذف",
    confirm: "تأكيد",
    language: "اللغة",
  },
};

const so: UIStrings = {
  forum: {
    pageTitle: "Madasha Bulshada",
    pageSubtitle: "Ka wada hadal, weydii su'aalo, oo wadaag khibradaha — luqaddaada.",
    newPost: "Qoraal cusub",
    admin: "Maamulaha",
    search: "Ka raadi madasha...",
    latest: "Cusubta",
    popular: "Caanka",
    trending: "Hadda jira",
    categories: "Qaybaha",
    all: "Dhammaan",
    noPosts: "Wali ma jiraan qoraallo",
    beFirst: "Noqo qofka ugu horreeya ee bilaaba dood!",
    createPost: "Samee qoraal",
    replies: "jawaabo",
    bannedToast: "Akoonkaaga waa laga mamnuucay inuu sameeyo qoraal.",
    loadError: "Qoraallada lama soo dejin karin",
    goToForum: "U gud madasha",
    latestInForum: "Cusubta madasha",
    fromCommunity: "Wada hadalada bulshada — lix luqadood.",
    freeToJoin: "Bilaash u akhri oo ka qaybqaado",
    noPostsYet: "Wali ma jiraan qoraallo",
    startDiscussion: "Noqo qofka ugu horreeya ee bilaaba dood.",
    filterAll: "Dhammaan luqadaha",
    filterMine: "Luqaddayda",
  },
  welcome: {
    welcome: "Soo dhowow!",
    loggedInIntro: "Hadda waa la kuu galay oo waxaad bilaabi kartaa adeegyada oo dhan.",
    yourProfile: "Profile-kaaga",
    accountInfo: "Macluumaadka akoonkaaga",
    memberSince: "Xubin laga bilaabo",
    startTest: "Bilow imtixaanka",
    startTestDesc: "Ku celceli imtixaanka muwaadinnimada su'aalahayaga",
    startPracticing: "Bilow ku celcelinta",
    myProgress: "Horumarkayga",
    myProgressDesc: "Eeg natiijooyinkaaga iyo sida aad u horumarayso",
    viewProgress: "Eeg horumarka",
    forum: "Madasha",
    forumDesc: "Kala hadal kuwa kale ee diyaariyaya",
    goToForum: "U gud madasha",
    yourSubscription: "Rukunkaaga",
    manageSubscription: "Maaree rukunkaaga iyo faahfaahinta lacag bixinta",
    currentPlan: "Qorshaha hadda:",
    free: "Bilaash",
    premium: "Premium",
    fourMonth: "Qorshe 4-bil",
    cancelled: "Rukunka waa la joojiyay",
    cancelledDesc: (date) =>
      `Rukunkaaga Premium waa firfircoon ilaa ${date}. Kadib akoonkaagu wuxuu ku noqonayaa nooca bilaashka ah.`,
    nextBilling: "Lacag bixinta xigta:",
    accessUntil: "Helitaanka ilaa:",
    includedFeatures: "Sifooyinka ku jira:",
    upgradeToPremium: "U kor u qaad Premium (99 kr/bil)",
    buyFourMonth: "Iibso 4-bil (299 kr)",
    manageInStripe: "Maaree rukunka Stripe",
    stripePortalNote:
      "Bartilmaameedka Stripe waxaad ku kor u qaadi kartaa, hoos u dhigi kartaa, beddeli kartaa kaarka lacag bixinta ama joojin kartaa rukunkaaga.",
    aboutTest: "Ku saabsan imtixaanka muwaadinnimada",
    aboutTestDesc: "Akhri wax dheeraad ah oo ku saabsan imtixaanka iyo sida aad u diyaarsato",
    readMore: "Akhri wax dheeraad ah",
    thanksForPurchase: "Mahadsanid iibsigaaga! Cusboonaysiinta rukunkaaga...",
    cantOpenPortal: "Lama furi karin xafiiska macaamiisha",
    cantStartCheckout: "Lama bilaabi karin lacag bixinta",
    noCheckoutUrl: "Ma jiro URL lacag bixin oo la helay",
    premiumFeatures: [
      "Helitaan aan xadidnayn dhammaan cutubyada",
      "Dhammaan imtixaannada iyo layliyada",
      "Taageero 6 luqadood",
      "15 daqiiqo talooyin sharci bilaash ah",
    ],
    freeFeatures: [
      "1 cutub cusub maalintii",
      "Cutubyada hore loo furay waa lagu akhriyi karaa mar kale",
      "Helitaanka madasha",
    ],
  },
  common: {
    back: "Dib",
    loading: "Soo dejinta...",
    cancel: "Jooji",
    save: "Kaydi",
    delete: "Tirtir",
    confirm: "Xaqiiji",
    language: "Luqadda",
  },
};

const fa: UIStrings = {
  forum: {
    pageTitle: "انجمن جامعه",
    pageSubtitle: "بحث کنید، سؤال بپرسید و تجربیات را به اشتراک بگذارید — به زبان خودتان.",
    newPost: "پست جدید",
    admin: "مدیر",
    search: "در انجمن جستجو کنید...",
    latest: "جدیدترین",
    popular: "محبوب",
    trending: "پرطرفدار",
    categories: "دسته‌ها",
    all: "همه",
    noPosts: "هنوز پستی وجود ندارد",
    beFirst: "اولین نفری باشید که بحثی شروع می‌کند!",
    createPost: "ایجاد پست",
    replies: "پاسخ",
    bannedToast: "حساب شما از ایجاد پست محروم شده است.",
    loadError: "بارگیری پست‌ها ممکن نشد",
    goToForum: "به انجمن بروید",
    latestInForum: "جدیدترین در انجمن",
    fromCommunity: "بحث‌هایی از جامعه — به شش زبان.",
    freeToJoin: "خواندن و مشارکت رایگان است",
    noPostsYet: "هنوز پستی وجود ندارد",
    startDiscussion: "اولین نفری باشید که بحث را شروع می‌کند.",
    filterAll: "همه زبان‌ها",
    filterMine: "زبان من",
  },
  welcome: {
    welcome: "خوش آمدید!",
    loggedInIntro: "اکنون وارد شده‌اید و می‌توانید از همه ویژگی‌ها استفاده کنید.",
    yourProfile: "پروفایل شما",
    accountInfo: "اطلاعات درباره حساب شما",
    memberSince: "عضو از",
    startTest: "شروع آزمون",
    startTestDesc: "با سؤالات ما برای آزمون شهروندی تمرین کنید",
    startPracticing: "شروع تمرین",
    myProgress: "پیشرفت من",
    myProgressDesc: "نتایج خود و روند پیشرفت‌تان را ببینید",
    viewProgress: "مشاهده پیشرفت",
    forum: "انجمن",
    forumDesc: "با دیگرانی که در حال آماده‌سازی هستند گفتگو کنید",
    goToForum: "به انجمن بروید",
    yourSubscription: "اشتراک شما",
    manageSubscription: "مدیریت اشتراک و جزئیات صورتحساب",
    currentPlan: "طرح فعلی:",
    free: "رایگان",
    premium: "پریمیوم",
    fourMonth: "بسته ۴ ماهه",
    cancelled: "اشتراک لغو شد",
    cancelledDesc: (date) =>
      `اشتراک پریمیوم شما تا ${date} فعال است. پس از آن حساب شما به نسخه رایگان بازمی‌گردد.`,
    nextBilling: "صورتحساب بعدی:",
    accessUntil: "دسترسی تا:",
    includedFeatures: "ویژگی‌های شامل:",
    upgradeToPremium: "ارتقا به پریمیوم (۹۹ کرون/ماه)",
    buyFourMonth: "خرید ۴ ماهه (۲۹۹ کرون)",
    manageInStripe: "مدیریت اشتراک در Stripe",
    stripePortalNote:
      "در پورتال Stripe می‌توانید ارتقا، تنزل، تغییر کارت یا لغو اشتراک کنید.",
    aboutTest: "درباره آزمون شهروندی",
    aboutTestDesc: "درباره آزمون و نحوه آماده‌سازی بیشتر بخوانید",
    readMore: "بیشتر بخوانید",
    thanksForPurchase: "از خرید شما متشکریم! در حال به‌روزرسانی دسترسی شما...",
    cantOpenPortal: "پورتال مشتری باز نشد",
    cantStartCheckout: "نمی‌توان پرداخت را شروع کرد",
    noCheckoutUrl: "آدرس پرداخت دریافت نشد",
    premiumFeatures: [
      "دسترسی نامحدود به همه فصل‌ها",
      "همه آزمون‌ها و تمرین‌ها",
      "پشتیبانی از ۶ زبان",
      "۱۵ دقیقه مشاوره حقوقی رایگان",
    ],
    freeFeatures: [
      "۱ فصل جدید در روز",
      "فصل‌های قبلاً باز شده دوباره قابل خواندن هستند",
      "دسترسی به انجمن",
    ],
  },
  common: {
    back: "بازگشت",
    loading: "در حال بارگذاری...",
    cancel: "لغو",
    save: "ذخیره",
    delete: "حذف",
    confirm: "تأیید",
    language: "زبان",
  },
};

const tr: UIStrings = {
  forum: {
    pageTitle: "Topluluk Forumu",
    pageSubtitle: "Tartışın, soru sorun ve deneyimleri paylaşın — kendi dilinizde.",
    newPost: "Yeni gönderi",
    admin: "Yönetici",
    search: "Forumda ara...",
    latest: "En yeni",
    popular: "Popüler",
    trending: "Gündemde",
    categories: "Kategoriler",
    all: "Tümü",
    noPosts: "Henüz gönderi yok",
    beFirst: "İlk tartışmayı sen başlat!",
    createPost: "Gönderi oluştur",
    replies: "yanıt",
    bannedToast: "Hesabınız gönderi oluşturmaktan yasaklanmıştır.",
    loadError: "Gönderiler yüklenemedi",
    goToForum: "Foruma git",
    latestInForum: "Forumda en yeni",
    fromCommunity: "Topluluğun tartışmaları — altı dilde.",
    freeToJoin: "Okumak ve katılmak ücretsiz",
    noPostsYet: "Henüz gönderi yok",
    startDiscussion: "İlk tartışmayı başlatan ol.",
    filterAll: "Tüm diller",
    filterMine: "Benim dilim",
  },
  welcome: {
    welcome: "Hoş geldiniz!",
    loggedInIntro: "Artık giriş yaptınız ve tüm özellikleri kullanmaya başlayabilirsiniz.",
    yourProfile: "Profiliniz",
    accountInfo: "Hesabınız hakkında bilgi",
    memberSince: "Üyelik tarihi",
    startTest: "Sınava başla",
    startTestDesc: "Vatandaşlık sınavı için sorularımızla pratik yapın",
    startPracticing: "Pratiğe başla",
    myProgress: "İlerlemem",
    myProgressDesc: "Sonuçlarınızı ve nasıl geliştiğinizi görün",
    viewProgress: "İlerlemeyi gör",
    forum: "Forum",
    forumDesc: "Hazırlanan diğerleriyle sohbet edin",
    goToForum: "Foruma git",
    yourSubscription: "Aboneliğiniz",
    manageSubscription: "Aboneliğinizi ve fatura bilgilerinizi yönetin",
    currentPlan: "Mevcut plan:",
    free: "Ücretsiz",
    premium: "Premium",
    fourMonth: "4 aylık paket",
    cancelled: "Abonelik iptal edildi",
    cancelledDesc: (date) =>
      `Premium aboneliğiniz ${date} tarihine kadar aktif. Daha sonra hesabınız ücretsiz sürüme döner.`,
    nextBilling: "Sonraki fatura:",
    accessUntil: "Erişim tarihi:",
    includedFeatures: "Dahil özellikler:",
    upgradeToPremium: "Premium'a yükselt (99 kr/ay)",
    buyFourMonth: "4 ay satın al (299 kr)",
    manageInStripe: "Aboneliği Stripe'ta yönet",
    stripePortalNote:
      "Stripe portalında yükseltebilir, düşürebilir, kart değiştirebilir veya aboneliği iptal edebilirsiniz.",
    aboutTest: "Vatandaşlık sınavı hakkında",
    aboutTestDesc: "Sınav ve nasıl hazırlanacağınız hakkında daha fazla bilgi",
    readMore: "Daha fazla oku",
    thanksForPurchase: "Satın alımınız için teşekkürler! Erişiminiz güncelleniyor...",
    cantOpenPortal: "Müşteri portalı açılamadı",
    cantStartCheckout: "Ödeme başlatılamadı",
    noCheckoutUrl: "Ödeme URL'si alınamadı",
    premiumFeatures: [
      "Tüm bölümlere sınırsız erişim",
      "Tüm sınavlar ve alıştırmalar",
      "6 dil desteği",
      "15 dk ücretsiz hukuki danışmanlık",
    ],
    freeFeatures: [
      "Günde 1 yeni bölüm",
      "Daha önce açılan bölümler tekrar okunabilir",
      "Forum erişimi",
    ],
  },
  common: {
    back: "Geri",
    loading: "Yükleniyor...",
    cancel: "İptal",
    save: "Kaydet",
    delete: "Sil",
    confirm: "Onayla",
    language: "Dil",
  },
};

const dictionaries: Record<UILang, UIStrings> = { sv, en, ar, so, fa, tr };

export const getUIStrings = (lang: string): UIStrings => {
  return dictionaries[(lang as UILang)] || dictionaries.sv;
};
