// Translations for study-material navigation pages:
// CategorySelection, SwedishSelection, HistoryPeriods, PeriodTopics.
// Keep keys minimal and reusable across pages.

export type StudyLang = "sv" | "en" | "ar" | "so" | "fa" | "tr";

interface PeriodTopic {
  title: string;
  description: string;
  parts: string[];
}

interface PeriodData {
  title: string;
  description: string;
  topics: Record<string, PeriodTopic>;
}

export interface StudyStrings {
  back: string;
  free: string;
  locked: string;
  upgradeRequired: string;
  upgradeToUnlock: string;
  upgrade: string;
  upgradeGuestMessage: string;
  register: string;
  login: string;
  startStudying: string;
  progress: string;
  chapters: string;
  moreChapters: (n: number) => string;
  comingSoon: string;
  startPractice: string;

  category: {
    title: string;
    headline: string;
    subtitle: string;
    samhallTitle: string;
    samhallDesc: string;
    swedishTitle: string;
    swedishDesc: string;
  };

  swedish: {
    title: string;
    chooseCategory: string;
    whatPractice: string;
    readingTitle: string;
    readingDesc: string;
    readingComingSoon: string;
    listeningTitle: string;
    listeningDesc: string;
    listeningComingSoon: string;
  };

  history: {
    title: string;
    subtitle: string;
    selectEpoch: string;
    totalParts: string;
    parts: string;
    available: string;
    contains: (n: number, names: string) => string;
  };

  periodTopics: {
    chooseTimePeriod: string;
    descFree: string;
    descPremium: string;
    chaptersLabel: string;
  };

  // Period content for /period/:periodId
  periods: Record<string, PeriodData>;
}

const sv: StudyStrings = {
  back: "Tillbaka",
  free: "Gratis",
  locked: "Låst",
  upgradeRequired: "Uppgradera för att låsa upp detta innehåll",
  upgradeToUnlock: "Uppgradera för att låsa upp",
  upgrade: "Uppgradera",
  upgradeGuestMessage:
    "Registrera dig eller logga in för att läsa fler kapitel. Uppgradera till Premium för obegränsad tillgång.",
  register: "Registrera dig",
  login: "Logga in",
  startStudying: "Börja studera",
  progress: "Framsteg:",
  chapters: "kapitel",
  moreChapters: (n) => `+${n} fler kapitel`,
  comingSoon: "Kommer snart",
  startPractice: "Börja öva",

  category: {
    title: "Välj ämne",
    headline: "Vilket ämne vill du öva på?",
    subtitle: "Välj ett av ämnena nedan för att börja öva",
    samhallTitle: "Samhällskunskap",
    samhallDesc: "Lär dig om Sveriges samhälle, demokrati, historia, kultur och geografi",
    swedishTitle: "Svenska",
    swedishDesc: "Öva på svenska språket – grammatik, läsförståelse och ordförråd",
  },

  swedish: {
    title: "Svenska",
    chooseCategory: "Välj kategori",
    whatPractice: "Vad vill du öva på inom svenska?",
    readingTitle: "Läsförståelse",
    readingDesc: "Öva på att läsa och förstå svenska texter – träna ordförråd och textanalys",
    readingComingSoon:
      "Läsförståelse är under uppbyggnad. Snart kan du öva på att läsa och förstå svenska texter här i appen.",
    listeningTitle: "Hörförståelse",
    listeningDesc: "Lyssna på svenska och öva på att förstå talat språk i olika situationer",
    listeningComingSoon:
      "Hörförståelse är under uppbyggnad. Snart kan du lyssna och öva på att förstå talat svenska här i appen.",
  },

  history: {
    title: "Svensk historia",
    subtitle: "Välj en tidsperiod att studera",
    selectEpoch: "Välj denna epok",
    totalParts: "delar totalt",
    parts: "delar",
    available: "tillgänglig",
    contains: (n, names) => `Innehåller ${n} tidsperioder: ${names}`,
  },

  periodTopics: {
    chooseTimePeriod: "Välj tidsperiod att studera",
    descFree: "Som gästanvändare har du tillgång till första kapitlet. Registrera dig för att låsa upp alla perioder.",
    descPremium: "Välj vilken tidsperiod du vill lära dig mer om.",
    chaptersLabel: "Kapitel:",
  },

  periods: {
    "prehistoric-early": {
      title: "Förhistoria och tidiga epoker",
      description: "Lär dig om Sveriges äldsta historia från istiden till vikingatiden",
      topics: {
        "ice-age": {
          title: "Istid",
          description: "De första fynden av mänskligt liv i Sverige är upp till 13 000 år gamla och härstammar från jägare och samlare som invandrade efter att isen dragit sig tillbaka.",
          parts: ["Istiden i Sverige", "De första invånarna", "Jakt och fiske", "Verktyg och redskap"],
        },
        "stone-age": {
          title: "Stenåldern",
          description: "Under stenåldern utvecklades jordbruket och människorna blev mer bofasta.",
          parts: ["Tidigt jordbruk", "Megalitgravar", "Bofasta samhällen", "Stenverktyg"],
        },
        "bronze-age": {
          title: "Bronsåldern",
          description: "Metallurgins intåg förändrade samhället och handeln ökade dramatiskt.",
          parts: ["Metallurgi", "Handel", "Hällristningar", "Gravar och ritualer"],
        },
        "iron-age": {
          title: "Järnåldern",
          description: "Järnåldern präglades av tekniska framsteg och samhällsförändringar.",
          parts: ["Järnframställning", "Byar och gårdar", "Religion", "Förhistoriska fästen"],
        },
        "viking-age": {
          title: "Vikingatiden",
          description: "Vikingarnas resor och handel förändrade Europa och Sverige för alltid.",
          parts: ["Vikingaresor", "Handel", "Runstenar", "Kristendomens intåg"],
        },
      },
    },
  },
};

const en: StudyStrings = {
  back: "Back",
  free: "Free",
  locked: "Locked",
  upgradeRequired: "Upgrade to unlock this content",
  upgradeToUnlock: "Upgrade to unlock",
  upgrade: "Upgrade",
  upgradeGuestMessage:
    "Register or log in to read more chapters. Upgrade to Premium for unlimited access.",
  register: "Create account",
  login: "Log in",
  startStudying: "Start studying",
  progress: "Progress:",
  chapters: "chapters",
  moreChapters: (n) => `+${n} more chapters`,
  comingSoon: "Coming soon",
  startPractice: "Start practicing",

  category: {
    title: "Choose subject",
    headline: "Which subject do you want to practice?",
    subtitle: "Pick one of the subjects below to get started",
    samhallTitle: "Civics",
    samhallDesc: "Learn about Swedish society, democracy, history, culture and geography",
    swedishTitle: "Swedish",
    swedishDesc: "Practice the Swedish language – grammar, reading and vocabulary",
  },

  swedish: {
    title: "Swedish",
    chooseCategory: "Choose category",
    whatPractice: "What do you want to practice in Swedish?",
    readingTitle: "Reading comprehension",
    readingDesc: "Practice reading and understanding Swedish texts – build vocabulary and analysis",
    readingComingSoon:
      "Reading comprehension is coming soon. You will soon be able to practice reading and understanding Swedish texts here.",
    listeningTitle: "Listening comprehension",
    listeningDesc: "Listen to Swedish and practice understanding spoken language in different situations",
    listeningComingSoon:
      "Listening comprehension is coming soon. You will soon be able to listen and practice understanding spoken Swedish here.",
  },

  history: {
    title: "Swedish history",
    subtitle: "Pick a time period to study",
    selectEpoch: "Choose this era",
    totalParts: "parts total",
    parts: "parts",
    available: "available",
    contains: (n, names) => `Contains ${n} time periods: ${names}`,
  },

  periodTopics: {
    chooseTimePeriod: "Choose a time period to study",
    descFree: "As a guest you have access to the first chapter. Register to unlock all periods.",
    descPremium: "Pick the time period you want to learn more about.",
    chaptersLabel: "Chapters:",
  },

  periods: {
    "prehistoric-early": {
      title: "Prehistory and early eras",
      description: "Learn about Sweden's oldest history from the Ice Age to the Viking era",
      topics: {
        "ice-age": {
          title: "Ice Age",
          description: "The earliest evidence of human life in Sweden is up to 13,000 years old, from hunter-gatherers who arrived after the ice retreated.",
          parts: ["The Ice Age in Sweden", "The first inhabitants", "Hunting and fishing", "Tools and implements"],
        },
        "stone-age": {
          title: "Stone Age",
          description: "During the Stone Age agriculture developed and people became more settled.",
          parts: ["Early agriculture", "Megalithic graves", "Settled communities", "Stone tools"],
        },
        "bronze-age": {
          title: "Bronze Age",
          description: "The arrival of metallurgy transformed society and trade increased dramatically.",
          parts: ["Metallurgy", "Trade", "Rock carvings", "Graves and rituals"],
        },
        "iron-age": {
          title: "Iron Age",
          description: "The Iron Age was marked by technological advances and social change.",
          parts: ["Iron production", "Villages and farms", "Religion", "Prehistoric forts"],
        },
        "viking-age": {
          title: "Viking Age",
          description: "Viking voyages and trade changed Europe and Sweden forever.",
          parts: ["Viking voyages", "Trade", "Rune stones", "Arrival of Christianity"],
        },
      },
    },
  },
};

const ar: StudyStrings = {
  back: "رجوع",
  free: "مجاني",
  locked: "مقفل",
  upgradeRequired: "قم بالترقية لفتح هذا المحتوى",
  upgradeToUnlock: "قم بالترقية للفتح",
  upgrade: "ترقية",
  upgradeGuestMessage:
    "سجّل أو سجّل الدخول لقراءة المزيد من الفصول. قم بالترقية إلى بريميوم للوصول غير المحدود.",
  register: "إنشاء حساب",
  login: "تسجيل الدخول",
  startStudying: "ابدأ الدراسة",
  progress: "التقدم:",
  chapters: "فصول",
  moreChapters: (n) => `+${n} فصول إضافية`,
  comingSoon: "قريبًا",
  startPractice: "ابدأ التدريب",

  category: {
    title: "اختر المادة",
    headline: "أي مادة تريد التدرب عليها؟",
    subtitle: "اختر إحدى المواد أدناه للبدء",
    samhallTitle: "التربية الوطنية",
    samhallDesc: "تعرّف على المجتمع السويدي والديمقراطية والتاريخ والثقافة والجغرافيا",
    swedishTitle: "السويدية",
    swedishDesc: "تدرّب على اللغة السويدية – القواعد والقراءة والمفردات",
  },

  swedish: {
    title: "السويدية",
    chooseCategory: "اختر فئة",
    whatPractice: "ماذا تريد أن تتدرب عليه في السويدية؟",
    readingTitle: "فهم القراءة",
    readingDesc: "تدرّب على قراءة وفهم النصوص السويدية – طوّر المفردات والتحليل",
    readingComingSoon:
      "فهم القراءة قيد الإعداد. قريبًا ستتمكن من التدرب على قراءة وفهم النصوص السويدية هنا.",
    listeningTitle: "فهم الاستماع",
    listeningDesc: "استمع إلى السويدية وتدرّب على فهم الكلام في مواقف مختلفة",
    listeningComingSoon:
      "فهم الاستماع قيد الإعداد. قريبًا ستتمكن من الاستماع والتدرب على فهم السويدية المنطوقة هنا.",
  },

  history: {
    title: "التاريخ السويدي",
    subtitle: "اختر فترة زمنية للدراسة",
    selectEpoch: "اختر هذه الحقبة",
    totalParts: "جزء إجمالاً",
    parts: "أجزاء",
    available: "متاح",
    contains: (n, names) => `يحتوي على ${n} فترات زمنية: ${names}`,
  },

  periodTopics: {
    chooseTimePeriod: "اختر فترة زمنية للدراسة",
    descFree: "كزائر يمكنك الوصول إلى الفصل الأول. سجّل لفتح جميع الفترات.",
    descPremium: "اختر الفترة الزمنية التي تريد التعرف عليها أكثر.",
    chaptersLabel: "الفصول:",
  },

  periods: {
    "prehistoric-early": {
      title: "ما قبل التاريخ والعصور المبكرة",
      description: "تعرّف على أقدم تاريخ السويد من العصر الجليدي إلى عصر الفايكنغ",
      topics: {
        "ice-age": {
          title: "العصر الجليدي",
          description: "أقدم آثار الحياة البشرية في السويد عمرها يصل إلى 13,000 سنة، من صيادين وجامعين وصلوا بعد انحسار الجليد.",
          parts: ["العصر الجليدي في السويد", "السكان الأوائل", "الصيد وصيد الأسماك", "الأدوات والمعدات"],
        },
        "stone-age": {
          title: "العصر الحجري",
          description: "خلال العصر الحجري تطوّرت الزراعة وأصبح الناس أكثر استقرارًا.",
          parts: ["الزراعة المبكرة", "القبور الحجرية", "المجتمعات المستقرة", "الأدوات الحجرية"],
        },
        "bronze-age": {
          title: "العصر البرونزي",
          description: "أحدث وصول علم المعادن تحولاً في المجتمع وزادت التجارة بشكل كبير.",
          parts: ["علم المعادن", "التجارة", "النقوش الصخرية", "القبور والطقوس"],
        },
        "iron-age": {
          title: "العصر الحديدي",
          description: "تميّز العصر الحديدي بتقدم تكنولوجي وتغيرات اجتماعية.",
          parts: ["إنتاج الحديد", "القرى والمزارع", "الدين", "الحصون القديمة"],
        },
        "viking-age": {
          title: "عصر الفايكنغ",
          description: "غيّرت رحلات الفايكنغ وتجارتهم أوروبا والسويد إلى الأبد.",
          parts: ["رحلات الفايكنغ", "التجارة", "أحجار الرونية", "وصول المسيحية"],
        },
      },
    },
  },
};

const so: StudyStrings = {
  back: "Dib",
  free: "Bilaash",
  locked: "Xidhan",
  upgradeRequired: "Kor u qaad si aad u furto nuxurkan",
  upgradeToUnlock: "Kor u qaad si aad u furto",
  upgrade: "Kor u qaad",
  upgradeGuestMessage:
    "Is diiwaangeli ama gal si aad u akhrido cutubyo badan. Kor u qaad Premium si aad u hesho marin aan xad lahayn.",
  register: "Samee akoon",
  login: "Gal",
  startStudying: "Bilow waxbarashada",
  progress: "Horumar:",
  chapters: "cutub",
  moreChapters: (n) => `+${n} cutub oo dheeraad ah`,
  comingSoon: "Soo socda",
  startPractice: "Bilow tababar",

  category: {
    title: "Dooro maaddo",
    headline: "Maaddadee aad rabto inaad ku tababarato?",
    subtitle: "Ka dooro mid ka mid ah maaddooyinka hoose si aad u bilaabto",
    samhallTitle: "Bulshada",
    samhallDesc: "Ka baro bulshada Iswiidhan, dimuqraadiyada, taariikhda, dhaqanka iyo juqraafiga",
    swedishTitle: "Iswiidhish",
    swedishDesc: "Ku tababaro luqadda Iswiidhishka – naxwaha, akhriska iyo erayada",
  },

  swedish: {
    title: "Iswiidhish",
    chooseCategory: "Dooro qayb",
    whatPractice: "Maxaad rabtaa inaad ku tababarato Iswiidhishka?",
    readingTitle: "Fahamka akhriska",
    readingDesc: "Ku tababaro akhriska iyo fahamka qoraallada Iswiidhishka – kobci erayada iyo falanqaynta",
    readingComingSoon:
      "Fahamka akhriska waa la dhisayaa. Dhawaan waxaad halkan ku tababari doontaa akhriska iyo fahamka qoraallada Iswiidhishka.",
    listeningTitle: "Fahamka dhageysiga",
    listeningDesc: "Dhegeyso Iswiidhish oo ku tababaro fahamka hadalka xaalado kala duwan",
    listeningComingSoon:
      "Fahamka dhageysiga waa la dhisayaa. Dhawaan waxaad halkan ku dhegeysan doontaa oo ku tababari doontaa fahamka Iswiidhishka la hadlay.",
  },

  history: {
    title: "Taariikhda Iswiidhan",
    subtitle: "Dooro xilli aad barato",
    selectEpoch: "Dooro xilligan",
    totalParts: "qaybood guud ahaan",
    parts: "qaybood",
    available: "la heli karo",
    contains: (n, names) => `Wuxuu ka kooban yahay ${n} xilliyo: ${names}`,
  },

  periodTopics: {
    chooseTimePeriod: "Dooro xilliga aad barato",
    descFree: "Sida martida, waxaad heli kartaa cutubka koowaad. Isdiiwaangeli si aad u furto dhammaan xilliyada.",
    descPremium: "Dooro xilliga aad rabto inaad wax badan ka barato.",
    chaptersLabel: "Cutubyada:",
  },

  periods: {
    "prehistoric-early": {
      title: "Taariikhda hore iyo xilliyada hore",
      description: "Ka baro taariikhda ugu da'da weyn ee Iswiidhan laga bilaabo Xilligii Barafka ilaa xilligii Vikings",
      topics: {
        "ice-age": {
          title: "Xilligii Barafka",
          description: "Caddaymaha ugu hore ee nolosha bani-aadamka ee Iswiidhan waxay ka jiraan ilaa 13,000 sano, kuwaas oo ka yimid ugaarsado iyo soo aruurinta dabadeed barafka ka noqday.",
          parts: ["Xilligii Barafka ee Iswiidhan", "Dadkii ugu horreeyay", "Ugaarsiga iyo kalluumaysiga", "Qalabka iyo aaladaha"],
        },
        "stone-age": {
          title: "Xilligii Dhagaxa",
          description: "Inta lagu jiro xilligii dhagaxa beeraha ayaa horumaray oo dadku waxay noqdeen kuwo deggan.",
          parts: ["Beeraha hore", "Xabaalaha dhagaxa", "Bulshooyinka deggan", "Qalabka dhagaxa"],
        },
        "bronze-age": {
          title: "Xilligii Naxaaska",
          description: "Imaatinka biraha wuxuu beddelay bulshada oo ganacsiga si aad ah u kordhay.",
          parts: ["Biraha", "Ganacsi", "Sawirrada dhagaxa", "Xabaalaha iyo cibaadaynta"],
        },
        "iron-age": {
          title: "Xilligii Birta",
          description: "Xilligii Birta waxaa lagu garto horumar farsamo iyo isbeddel bulsho.",
          parts: ["Soo saarista birta", "Tuulooyinka iyo beeraha", "Diinta", "Qalcadaha hore"],
        },
        "viking-age": {
          title: "Xilligii Vikings",
          description: "Safarrada iyo ganacsiga Vikings waxay weligaa beddeleen Yurub iyo Iswiidhan.",
          parts: ["Safarrada Vikings", "Ganacsi", "Dhagaxyada Rune", "Imaatinka Masiixiyadda"],
        },
      },
    },
  },
};

const fa: StudyStrings = {
  back: "بازگشت",
  free: "رایگان",
  locked: "قفل شده",
  upgradeRequired: "برای باز کردن این محتوا ارتقا دهید",
  upgradeToUnlock: "برای باز کردن ارتقا دهید",
  upgrade: "ارتقا",
  upgradeGuestMessage:
    "ثبت‌نام کنید یا وارد شوید تا فصل‌های بیشتری بخوانید. برای دسترسی نامحدود به پریمیوم ارتقا دهید.",
  register: "ایجاد حساب",
  login: "ورود",
  startStudying: "شروع مطالعه",
  progress: "پیشرفت:",
  chapters: "فصل",
  moreChapters: (n) => `+${n} فصل دیگر`,
  comingSoon: "به‌زودی",
  startPractice: "شروع تمرین",

  category: {
    title: "موضوع را انتخاب کنید",
    headline: "می‌خواهید کدام موضوع را تمرین کنید؟",
    subtitle: "یکی از موضوعات زیر را برای شروع انتخاب کنید",
    samhallTitle: "جامعه‌شناسی",
    samhallDesc: "درباره جامعه سوئد، دموکراسی، تاریخ، فرهنگ و جغرافیا یاد بگیرید",
    swedishTitle: "سوئدی",
    swedishDesc: "زبان سوئدی را تمرین کنید – دستور، خواندن و واژگان",
  },

  swedish: {
    title: "سوئدی",
    chooseCategory: "دسته را انتخاب کنید",
    whatPractice: "می‌خواهید چه چیزی را در سوئدی تمرین کنید؟",
    readingTitle: "درک مطلب",
    readingDesc: "خواندن و درک متون سوئدی را تمرین کنید – واژگان و تحلیل را تقویت کنید",
    readingComingSoon:
      "درک مطلب در حال آماده‌سازی است. به‌زودی می‌توانید خواندن و درک متون سوئدی را اینجا تمرین کنید.",
    listeningTitle: "درک شنیداری",
    listeningDesc: "به سوئدی گوش دهید و درک گفتار را در موقعیت‌های مختلف تمرین کنید",
    listeningComingSoon:
      "درک شنیداری در حال آماده‌سازی است. به‌زودی می‌توانید گوش دادن و درک سوئدی گفتاری را اینجا تمرین کنید.",
  },

  history: {
    title: "تاریخ سوئد",
    subtitle: "یک دوره زمانی را برای مطالعه انتخاب کنید",
    selectEpoch: "این دوره را انتخاب کنید",
    totalParts: "بخش در مجموع",
    parts: "بخش",
    available: "در دسترس",
    contains: (n, names) => `شامل ${n} دوره زمانی: ${names}`,
  },

  periodTopics: {
    chooseTimePeriod: "دوره زمانی را برای مطالعه انتخاب کنید",
    descFree: "به‌عنوان مهمان به فصل اول دسترسی دارید. برای باز کردن همه دوره‌ها ثبت‌نام کنید.",
    descPremium: "دوره زمانی‌ای را که می‌خواهید بیشتر بدانید انتخاب کنید.",
    chaptersLabel: "فصل‌ها:",
  },

  periods: {
    "prehistoric-early": {
      title: "پیش از تاریخ و دوران اولیه",
      description: "درباره قدیمی‌ترین تاریخ سوئد از عصر یخبندان تا عصر وایکینگ بیاموزید",
      topics: {
        "ice-age": {
          title: "عصر یخبندان",
          description: "قدیمی‌ترین شواهد زندگی انسان در سوئد تا ۱۳٬۰۰۰ سال قدمت دارد و از شکارچیان و گردآورندگانی است که پس از عقب‌نشینی یخ آمدند.",
          parts: ["عصر یخبندان در سوئد", "نخستین ساکنان", "شکار و ماهیگیری", "ابزارها و وسایل"],
        },
        "stone-age": {
          title: "عصر سنگ",
          description: "در عصر سنگ کشاورزی توسعه یافت و مردم بیشتر یکجانشین شدند.",
          parts: ["کشاورزی اولیه", "گورهای سنگی", "جوامع یکجانشین", "ابزارهای سنگی"],
        },
        "bronze-age": {
          title: "عصر برنز",
          description: "ورود فلزکاری جامعه را دگرگون کرد و تجارت به‌طور چشمگیری افزایش یافت.",
          parts: ["فلزکاری", "تجارت", "حکاکی‌های صخره‌ای", "گورها و آیین‌ها"],
        },
        "iron-age": {
          title: "عصر آهن",
          description: "عصر آهن با پیشرفت‌های فناوری و تغییرات اجتماعی همراه بود.",
          parts: ["تولید آهن", "روستاها و مزارع", "دین", "قلعه‌های پیش از تاریخ"],
        },
        "viking-age": {
          title: "عصر وایکینگ",
          description: "سفرها و تجارت وایکینگ‌ها اروپا و سوئد را برای همیشه تغییر داد.",
          parts: ["سفرهای وایکینگ", "تجارت", "سنگ‌های رونی", "ورود مسیحیت"],
        },
      },
    },
  },
};

const tr: StudyStrings = {
  back: "Geri",
  free: "Ücretsiz",
  locked: "Kilitli",
  upgradeRequired: "Bu içeriği açmak için yükseltin",
  upgradeToUnlock: "Açmak için yükseltin",
  upgrade: "Yükselt",
  upgradeGuestMessage:
    "Daha fazla bölüm okumak için kayıt olun veya giriş yapın. Sınırsız erişim için Premium'a yükseltin.",
  register: "Hesap oluştur",
  login: "Giriş yap",
  startStudying: "Çalışmaya başla",
  progress: "İlerleme:",
  chapters: "bölüm",
  moreChapters: (n) => `+${n} bölüm daha`,
  comingSoon: "Yakında",
  startPractice: "Pratiğe başla",

  category: {
    title: "Konu seç",
    headline: "Hangi konuda pratik yapmak istiyorsunuz?",
    subtitle: "Başlamak için aşağıdaki konulardan birini seçin",
    samhallTitle: "Vatandaşlık bilgisi",
    samhallDesc: "İsveç toplumu, demokrasi, tarih, kültür ve coğrafya hakkında bilgi edinin",
    swedishTitle: "İsveççe",
    swedishDesc: "İsveççe dilinde pratik yapın – dilbilgisi, okuma ve kelime",
  },

  swedish: {
    title: "İsveççe",
    chooseCategory: "Kategori seç",
    whatPractice: "İsveççede neyi pratik etmek istiyorsunuz?",
    readingTitle: "Okuma anlama",
    readingDesc: "İsveççe metinleri okumayı ve anlamayı pratik edin – kelime ve analiz becerinizi geliştirin",
    readingComingSoon:
      "Okuma anlama yakında geliyor. Kısa süre içinde burada İsveççe metinleri okuma ve anlama pratiği yapabileceksiniz.",
    listeningTitle: "Dinleme anlama",
    listeningDesc: "İsveççe dinleyin ve farklı durumlarda konuşulan dili anlamayı pratik edin",
    listeningComingSoon:
      "Dinleme anlama yakında geliyor. Kısa süre içinde burada dinleyerek konuşulan İsveççeyi anlama pratiği yapabileceksiniz.",
  },

  history: {
    title: "İsveç tarihi",
    subtitle: "Çalışmak için bir dönem seçin",
    selectEpoch: "Bu dönemi seç",
    totalParts: "toplam parça",
    parts: "parça",
    available: "mevcut",
    contains: (n, names) => `${n} dönem içerir: ${names}`,
  },

  periodTopics: {
    chooseTimePeriod: "Çalışmak için bir dönem seçin",
    descFree: "Misafir olarak ilk bölüme erişiminiz var. Tüm dönemlerin kilidini açmak için kayıt olun.",
    descPremium: "Daha fazla öğrenmek istediğiniz dönemi seçin.",
    chaptersLabel: "Bölümler:",
  },

  periods: {
    "prehistoric-early": {
      title: "Tarih öncesi ve erken dönemler",
      description: "İsveç'in en eski tarihini Buz Çağı'ndan Viking dönemine kadar öğrenin",
      topics: {
        "ice-age": {
          title: "Buz Çağı",
          description: "İsveç'teki insan yaşamına dair en eski kanıtlar 13.000 yıl öncesine dayanır; buzulun çekilmesinden sonra gelen avcı-toplayıcılardan kalmadır.",
          parts: ["İsveç'te Buz Çağı", "İlk sakinler", "Avcılık ve balıkçılık", "Aletler ve gereçler"],
        },
        "stone-age": {
          title: "Taş Çağı",
          description: "Taş Çağı'nda tarım gelişti ve insanlar daha yerleşik hale geldi.",
          parts: ["Erken tarım", "Megalitik mezarlar", "Yerleşik topluluklar", "Taş aletler"],
        },
        "bronze-age": {
          title: "Bronz Çağı",
          description: "Metalürjinin gelişi toplumu dönüştürdü ve ticaret büyük ölçüde arttı.",
          parts: ["Metalürji", "Ticaret", "Kaya oymaları", "Mezarlar ve ritüeller"],
        },
        "iron-age": {
          title: "Demir Çağı",
          description: "Demir Çağı teknolojik ilerlemeler ve toplumsal değişimle damgalandı.",
          parts: ["Demir üretimi", "Köyler ve çiftlikler", "Din", "Tarih öncesi kaleler"],
        },
        "viking-age": {
          title: "Viking Çağı",
          description: "Viking yolculukları ve ticareti Avrupa'yı ve İsveç'i sonsuza dek değiştirdi.",
          parts: ["Viking yolculukları", "Ticaret", "Rün taşları", "Hristiyanlığın gelişi"],
        },
      },
    },
  },
};

const dictionaries: Record<StudyLang, StudyStrings> = { sv, en, ar, so, fa, tr };

export const getStudyStrings = (lang: string): StudyStrings => {
  return dictionaries[(lang as StudyLang)] || dictionaries.sv;
};
