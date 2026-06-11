export type LandingLang = 'sv' | 'en' | 'ar' | 'so' | 'fa' | 'tr';

export interface LandingPlanStrings {
  name: string;
  tagline: string;
  unit: string;
  features: string[];
  cta: string;
}

export interface LandingStrings {
  nav: {
    study: string;
    about: string;
    legal: string;
    forum: string;
    omoss: string;
    login: string;
    getStarted: string;
  };
  hero: {
    titleLine1: string;
    titleHighlight: string;
    subtitle: string;
    ctaStudy: string;
    ctaPlans: string;
  };
  trust: {
    languages: string;
    quizQuestions: string;
    legalResponse: string;
  };
  features: {
    sectionLabel: string;
    title: string;
    items: [{ title: string; desc: string }, { title: string; desc: string }, { title: string; desc: string }];
  };
  pricing: {
    sectionLabel: string;
    title: string;
    subtitle: string;
    popular: string;
    openingCheckout: string;
    free: LandingPlanStrings;
    flex: LandingPlanStrings;
    four: LandingPlanStrings;
  };
  legal: {
    sectionLabel: string;
    title: string;
    subtitle: string;
    questionLabel: string;
    questionPlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    contactLabel: string;
    contactEmail: string;
    contactPhone: string;
    replyLangLabel: string;
    replyLangs: string[];
    submit: string;
    submitting: string;
    fillRequired: string;
    successTitle: string;
    successBody: string;
  };
  footer: {
    tagline: string;
    platform: string;
    company: string;
    legal: string;
    studyMaterial: string;
    legalAdvice: string;
    forum: string;
    aboutUs: string;
    aboutTest: string;
    terms: string;
    privacy: string;
    copyright: string;
    loginRegister: string;
  };
  app: {
    sectionLabel: string;
    title: string;
    subtitle: string;
    appStore: string;
    playStore: string;
    myStudy: string;
    backToSite: string;
  };
  auth: {
    login: string;
    register: string;
    welcomeBack: string;
    createAccount: string;
    loginSubtitle: string;
    registerSubtitle: string;
    email: string;
    password: string;
    emailPlaceholder: string;
    wait: string;
    or: string;
    google: string;
    errorGeneric: string;
    verifyEmailSent: string;
    emailNotConfirmed: string;
    resendVerification: string;
    verificationResent: string;
  };
  chooseLanguage: string;
  checkoutError: string;
}

const sv: LandingStrings = {
  nav: {
    study: 'Studiematerial',
    about: 'Om provet',
    legal: 'Juridisk rådgivning',
    forum: 'Forum',
    omoss: 'Om oss',
    login: 'Logga in',
    getStarted: 'Kom igång',
  },
  hero: {
    titleLine1: 'Din väg till',
    titleHighlight: 'svenskt medborgarskap',
    subtitle:
      'Komplett studiematerial, juridisk rådgivning och community-support – allt du behöver för att klara medborgarskapsprovet.',
    ctaStudy: 'Börja studera gratis',
    ctaPlans: 'Se våra planer',
  },
  trust: { languages: 'språk', quizQuestions: 'quizfrågor', legalResponse: 'juridiskt svar' },
  features: {
    sectionLabel: 'Varför Medborgarprovet',
    title: 'Allt samlat på ett ställe',
    items: [
      {
        title: 'Flerspråkigt stöd',
        desc: 'Material på svenska, arabiska, engelska, somaliska och persiska',
      },
      {
        title: 'Juridisk rådgivning',
        desc: 'Professionell hjälp med dina migrationsfrågor',
      },
      {
        title: 'Community & forum',
        desc: 'Studera tillsammans med andra som förbereder sig',
      },
    ],
  },
  pricing: {
    sectionLabel: 'Priser',
    title: 'Välj din plan',
    subtitle: 'Få tillgång till det bästa studiematerialet för medborgarskapsprovet',
    popular: 'Populärast',
    openingCheckout: 'Öppnar betalning…',
    free: {
      name: 'Gratisversion',
      tagline: 'Kom igång utan kostnad',
      unit: 'kr',
      features: ['Begränsat material', 'Introduktionsquiz', 'Enklare övningar', 'Perfekt för att prova plattformen'],
      cta: 'Börja gratis',
    },
    flex: {
      name: 'Flexibel plan',
      tagline: 'Ingen bindningstid',
      unit: 'kr/månad',
      features: [
        'Full tillgång till allt innehåll',
        'Språkstöd',
        'Quiz',
        'Juridiska förklaringar',
        'Videolektioner',
        'Perfekt för månadsvisa studier',
      ],
      cta: 'Välj Flexibel plan',
    },
    four: {
      name: '4-månaderspaket',
      tagline: 'Fyra månader',
      unit: 'kr engång',
      features: [
        'Motsvarar 75 kr/månad',
        'Det mest prisvärda alternativet',
        'Studera i lugn takt',
        'Kontinuerlig tillgång',
        'Full tillgång till allt innehåll',
      ],
      cta: 'Välj 4-månaderspaket',
    },
  },
  legal: {
    sectionLabel: 'Juridisk rådgivning',
    title: 'Ställ din juridiska fråga',
    subtitle:
      '15 minuter gratis juridisk rådgivning om migration och medborgarskap – på ditt språk, svar inom 24 timmar.',
    questionLabel: 'Din fråga',
    questionPlaceholder:
      'Beskriv din situation eller ställ din fråga om migration, medborgarskap eller relaterade juridiska ämnen…',
    emailLabel: 'E-post',
    emailPlaceholder: 'din.epost@exempel.se',
    phoneLabel: 'Mobilnummer',
    phonePlaceholder: '070-123 45 67',
    contactLabel: 'Hur vill du bli kontaktad?',
    contactEmail: 'E-post',
    contactPhone: 'Telefonsamtal',
    replyLangLabel: 'Önskat språk för svar',
    replyLangs: ['Svenska', 'Arabiska', 'Engelska', 'Somaliska', 'Persiska'],
    submit: 'Skicka fråga',
    submitting: 'Skickar…',
    fillRequired: 'Fyll i din fråga och e-post',
    successTitle: 'Tack för din fråga!',
    successBody: 'Våra jurister återkommer inom 24 timmar på ditt valda språk.',
  },
  footer: {
    tagline:
      'Din partner för att klara medborgarskapsprovet – studiematerial, quiz och juridisk rådgivning på ditt språk.',
    platform: 'Plattform',
    company: 'Företag',
    legal: 'Juridiskt',
    studyMaterial: 'Studiematerial',
    legalAdvice: 'Juridisk rådgivning',
    forum: 'Forum',
    aboutUs: 'Om oss',
    aboutTest: 'Om medborgarskapsprovet',
    terms: 'Användarvillkor',
    privacy: 'Integritetspolicy',
    copyright: 'Alla rättigheter förbehållna.',
    loginRegister: 'Logga in / Registrera',
  },
  app: {
    sectionLabel: 'Mobilapp',
    title: 'Ladda ner appen',
    subtitle:
      'Plugga i mobilen med samma konto och sparad progress — eller studera direkt här på webben.',
    appStore: 'App Store',
    playStore: 'Google Play',
    myStudy: 'Mina studier',
    backToSite: 'Till hemsidan',
  },
  auth: {
    login: 'Logga in',
    register: 'Registrera',
    welcomeBack: 'Välkommen tillbaka',
    createAccount: 'Skapa ditt konto',
    loginSubtitle: 'Logga in för att fortsätta dina studier',
    registerSubtitle: 'Kom igång med din förberedelse idag',
    email: 'E-post',
    password: 'Lösenord',
    emailPlaceholder: 'din@email.com',
    wait: 'Vänta…',
    or: 'eller',
    google: 'Fortsätt med Google',
    errorGeneric: 'Något gick fel. Försök igen.',
    verifyEmailSent:
      'Kolla din inkorg — vi har skickat en länk för att verifiera din e-post. Klicka på länken och logga sedan in.',
    emailNotConfirmed: 'Du måste verifiera din e-post innan du kan logga in.',
    resendVerification: 'Skicka verifieringsmail igen',
    verificationResent: 'Verifieringsmail skickat — kolla din inkorg.',
  },
  chooseLanguage: 'Välj språk',
  checkoutError: 'Kunde inte starta betalning',
};

const en: LandingStrings = {
  nav: {
    study: 'Study materials',
    about: 'About the test',
    legal: 'Legal advice',
    forum: 'Forum',
    omoss: 'About us',
    login: 'Log in',
    getStarted: 'Get started',
  },
  hero: {
    titleLine1: 'Your path to',
    titleHighlight: 'Swedish citizenship',
    subtitle:
      'Complete study materials, legal advice and community support – everything you need to pass the citizenship test.',
    ctaStudy: 'Start studying for free',
    ctaPlans: 'See our plans',
  },
  trust: { languages: 'languages', quizQuestions: 'quiz questions', legalResponse: 'legal response' },
  features: {
    sectionLabel: 'Why Medborgarprovet',
    title: 'Everything in one place',
    items: [
      {
        title: 'Multilingual support',
        desc: 'Materials in Swedish, Arabic, English, Somali and Persian',
      },
      {
        title: 'Legal advice',
        desc: 'Professional help with your migration questions',
      },
      {
        title: 'Community & forum',
        desc: 'Study together with others preparing for the test',
      },
    ],
  },
  pricing: {
    sectionLabel: 'Pricing',
    title: 'Choose your plan',
    subtitle: 'Get access to the best study materials for the citizenship test',
    popular: 'Most popular',
    openingCheckout: 'Opening checkout…',
    free: {
      name: 'Free version',
      tagline: 'Get started at no cost',
      unit: 'SEK',
      features: ['Limited material', 'Intro quiz', 'Basic exercises', 'Perfect to try the platform'],
      cta: 'Start for free',
    },
    flex: {
      name: 'Flexible plan',
      tagline: 'No commitment',
      unit: 'SEK/month',
      features: [
        'Full access to all content',
        'Language support',
        'Quizzes',
        'Legal explanations',
        'Video lessons',
        'Perfect for monthly study',
      ],
      cta: 'Choose Flexible plan',
    },
    four: {
      name: '4-month package',
      tagline: 'Four months',
      unit: 'SEK one-time',
      features: [
        'Equivalent to 75 SEK/month',
        'Best value option',
        'Study at your own pace',
        'Continuous access',
        'Full access to all content',
      ],
      cta: 'Choose 4-month package',
    },
  },
  legal: {
    sectionLabel: 'Legal advice',
    title: 'Ask your legal question',
    subtitle:
      '15 minutes of free legal advice on migration and citizenship – in your language, response within 24 hours.',
    questionLabel: 'Your question',
    questionPlaceholder:
      'Describe your situation or ask about migration, citizenship or related legal topics…',
    emailLabel: 'Email',
    emailPlaceholder: 'you@example.com',
    phoneLabel: 'Phone number',
    phonePlaceholder: '070-123 45 67',
    contactLabel: 'How would you like to be contacted?',
    contactEmail: 'Email',
    contactPhone: 'Phone call',
    replyLangLabel: 'Preferred language for reply',
    replyLangs: ['Swedish', 'Arabic', 'English', 'Somali', 'Persian'],
    submit: 'Send question',
    submitting: 'Sending…',
    fillRequired: 'Please fill in your question and email',
    successTitle: 'Thank you for your question!',
    successBody: 'Our lawyers will get back to you within 24 hours in your chosen language.',
  },
  footer: {
    tagline:
      'Your partner for passing the citizenship test – study materials, quizzes and legal advice in your language.',
    platform: 'Platform',
    company: 'Company',
    legal: 'Legal',
    studyMaterial: 'Study materials',
    legalAdvice: 'Legal advice',
    forum: 'Forum',
    aboutUs: 'About us',
    aboutTest: 'About the citizenship test',
    terms: 'Terms of use',
    privacy: 'Privacy policy',
    copyright: 'All rights reserved.',
    loginRegister: 'Log in / Register',
  },
  app: {
    sectionLabel: 'Mobile app',
    title: 'Download the app',
    subtitle:
      'Study on your phone with the same account and saved progress — or study right here on the web.',
    appStore: 'App Store',
    playStore: 'Google Play',
    myStudy: 'My studies',
    backToSite: 'Back to website',
  },
  auth: {
    login: 'Log in',
    register: 'Register',
    welcomeBack: 'Welcome back',
    createAccount: 'Create your account',
    loginSubtitle: 'Log in to continue your studies',
    registerSubtitle: 'Start your preparation today',
    email: 'Email',
    password: 'Password',
    emailPlaceholder: 'you@email.com',
    wait: 'Please wait…',
    or: 'or',
    google: 'Continue with Google',
    errorGeneric: 'Something went wrong. Please try again.',
    verifyEmailSent:
      'Check your inbox — we sent a link to verify your email. Click the link, then log in.',
    emailNotConfirmed: 'You need to verify your email before logging in.',
    resendVerification: 'Resend verification email',
    verificationResent: 'Verification email sent — check your inbox.',
  },
  chooseLanguage: 'Choose language',
  checkoutError: 'Could not start checkout',
};

const ar: LandingStrings = {
  nav: {
    study: 'مواد الدراسة',
    about: 'عن الاختبار',
    legal: 'استشارات قانونية',
    forum: 'المنتدى',
    omoss: 'من نحن',
    login: 'تسجيل الدخول',
    getStarted: 'ابدأ الآن',
  },
  hero: {
    titleLine1: 'طريقك إلى',
    titleHighlight: 'الجنسية السويدية',
    subtitle:
      'مواد دراسية كاملة، واستشارات قانونية، ودعم مجتمعي — كل ما تحتاجه للنجاح في اختبار المواطنة.',
    ctaStudy: 'ابدأ الدراسة مجاناً',
    ctaPlans: 'اطلع على خططنا',
  },
  trust: { languages: 'لغات', quizQuestions: 'أسئلة اختبار', legalResponse: 'رد قانوني' },
  features: {
    sectionLabel: 'لماذا Medborgarprovet',
    title: 'كل شيء في مكان واحد',
    items: [
      { title: 'دعم متعدد اللغات', desc: 'مواد بالسويدية والعربية والإنجليزية والصومالية والفارسية' },
      { title: 'استشارات قانونية', desc: 'مساعدة مهنية في أسئلة الهجرة' },
      { title: 'مجتمع ومنتدى', desc: 'ادرس مع آخرين يستعدون للاختبار' },
    ],
  },
  pricing: {
    sectionLabel: 'الأسعار',
    title: 'اختر خطتك',
    subtitle: 'احصل على أفضل مواد الدراسة لاختبار المواطنة',
    popular: 'الأكثر شعبية',
    openingCheckout: 'جاري فتح الدفع…',
    free: {
      name: 'النسخة المجانية',
      tagline: 'ابدأ بدون تكلفة',
      unit: 'كرونة',
      features: ['مواد محدودة', 'اختبار تمهيدي', 'تمارين بسيطة', 'مثالي لتجربة المنصة'],
      cta: 'ابدأ مجاناً',
    },
    flex: {
      name: 'الخطة المرنة',
      tagline: 'بدون التزام',
      unit: 'كرونة/شهر',
      features: ['وصول كامل', 'دعم لغوي', 'اختبارات', 'شروحات قانونية', 'دروس فيديو', 'مثالي للدراسة الشهرية'],
      cta: 'اختر الخطة المرنة',
    },
    four: {
      name: 'باقة 4 أشهر',
      tagline: 'أربعة أشهر',
      unit: 'كرونة لمرة واحدة',
      features: ['يعادل 75 كرونة/شهر', 'أفضل قيمة', 'ادرس براحتك', 'وصول مستمر', 'وصول كامل'],
      cta: 'اختر باقة 4 أشهر',
    },
  },
  legal: {
    sectionLabel: 'استشارات قانونية',
    title: 'اطرح سؤالك القانوني',
    subtitle: '15 دقيقة استشارة قانونية مجانية — بلغتك، رد خلال 24 ساعة.',
    questionLabel: 'سؤالك',
    questionPlaceholder: 'صف وضعك أو اسأل عن الهجرة أو المواطنة…',
    emailLabel: 'البريد الإلكتروني',
    emailPlaceholder: 'you@example.com',
    phoneLabel: 'رقم الهاتف',
    phonePlaceholder: '070-123 45 67',
    contactLabel: 'كيف تريد أن نتواصل معك؟',
    contactEmail: 'بريد إلكتروني',
    contactPhone: 'مكالمة هاتفية',
    replyLangLabel: 'اللغة المفضلة للرد',
    replyLangs: ['السويدية', 'العربية', 'الإنجليزية', 'الصومالية', 'الفارسية'],
    submit: 'إرسال السؤال',
    submitting: 'جاري الإرسال…',
    fillRequired: 'يرجى ملء السؤال والبريد الإلكتروني',
    successTitle: 'شكراً لسؤالك!',
    successBody: 'سيتواصل معك محامونا خلال 24 ساعة بلغتك المختارة.',
  },
  footer: {
    tagline: 'شريكك لاجتياز اختبار المواطنة — مواد دراسية واختبارات واستشارات بلغتك.',
    platform: 'المنصة',
    company: 'الشركة',
    legal: 'قانوني',
    studyMaterial: 'مواد الدراسة',
    legalAdvice: 'استشارات قانونية',
    forum: 'المنتدى',
    aboutUs: 'من نحن',
    aboutTest: 'عن اختبار المواطنة',
    terms: 'شروط الاستخدام',
    privacy: 'سياسة الخصوصية',
    copyright: 'جميع الحقوق محفوظة.',
    loginRegister: 'تسجيل الدخول / إنشاء حساب',
  },
  app: {
    sectionLabel: 'تطبيق الجوال',
    title: 'حمّل التطبيق',
    subtitle: 'ادرس على هاتفك بنفس الحساب والتقدم المحفوظ — أو ادرس مباشرة على الويب.',
    appStore: 'App Store',
    playStore: 'Google Play',
    myStudy: 'دراستي',
    backToSite: 'العودة للموقع',
  },
  auth: {
    login: 'تسجيل الدخول',
    register: 'إنشاء حساب',
    welcomeBack: 'مرحباً بعودتك',
    createAccount: 'أنشئ حسابك',
    loginSubtitle: 'سجّل الدخول لمتابعة دراستك',
    registerSubtitle: 'ابدأ استعدادك اليوم',
    email: 'البريد الإلكتروني',
    password: 'كلمة المرور',
    emailPlaceholder: 'you@email.com',
    wait: 'يرجى الانتظار…',
    or: 'أو',
    google: 'المتابعة مع Google',
    errorGeneric: 'حدث خطأ. حاول مرة أخرى.',
    verifyEmailSent:
      'تحقق من بريدك — أرسلنا رابطاً لتأكيد بريدك الإلكتروني. انقر على الرابط ثم سجّل الدخول.',
    emailNotConfirmed: 'يجب تأكيد بريدك الإلكتروني قبل تسجيل الدخول.',
    resendVerification: 'إعادة إرسال بريد التأكيد',
    verificationResent: 'تم إرسال بريد التأكيد — تحقق من بريدك.',
  },
  chooseLanguage: 'اختر اللغة',
  checkoutError: 'تعذر بدء الدفع',
};

const fa: LandingStrings = {
  nav: {
    study: 'مطالب مطالعه',
    about: 'درباره آزمون',
    legal: 'مشاوره حقوقی',
    forum: 'انجمن',
    omoss: 'درباره ما',
    login: 'ورود',
    getStarted: 'شروع کنید',
  },
  hero: {
    titleLine1: 'مسیر شما به سوی',
    titleHighlight: 'شهروندی سوئد',
    subtitle:
      'مطالب کامل مطالعه، مشاوره حقوقی و پشتیبانی جامعه — همه چیز برای قبولی در آزمون شهروندی.',
    ctaStudy: 'رایگان شروع به مطالعه کنید',
    ctaPlans: 'طرح‌های ما را ببینید',
  },
  trust: { languages: 'زبان', quizQuestions: 'سؤال آزمون', legalResponse: 'پاسخ حقوقی' },
  features: {
    sectionLabel: 'چرا Medborgarprovet',
    title: 'همه چیز در یک جا',
    items: [
      { title: 'پشتیبانی چندزبانه', desc: 'مطالب به سوئدی، عربی، انگلیسی، سومالیایی و فارسی' },
      { title: 'مشاوره حقوقی', desc: 'کمک حرفه‌ای در سؤالات مهاجرت' },
      { title: 'جامعه و انجمن', desc: 'با دیگران که آماده می‌شوند مطالعه کنید' },
    ],
  },
  pricing: {
    sectionLabel: 'قیمت‌ها',
    title: 'طرح خود را انتخاب کنید',
    subtitle: 'به بهترین مطالب مطالعه برای آزمون شهروندی دسترسی پیدا کنید',
    popular: 'محبوب‌ترین',
    openingCheckout: 'در حال باز کردن پرداخت…',
    free: {
      name: 'نسخه رایگان',
      tagline: 'بدون هزینه شروع کنید',
      unit: 'کرون',
      features: ['مطالب محدود', 'آزمون مقدماتی', 'تمرین‌های ساده', 'عالی برای امتحان پلتفرم'],
      cta: 'رایگان شروع کنید',
    },
    flex: {
      name: 'طرح انعطاف‌پذیر',
      tagline: 'بدون تعهد',
      unit: 'کرون/ماه',
      features: ['دسترسی کامل', 'پشتیبانی زبانی', 'آزمون‌ها', 'توضیحات حقوقی', 'درس‌های ویدیویی', 'عالی برای مطالعه ماهانه'],
      cta: 'طرح انعطاف‌پذیر را انتخاب کنید',
    },
    four: {
      name: 'بسته ۴ ماهه',
      tagline: 'چهار ماه',
      unit: 'کرون یک‌بار',
      features: ['معادل ۷۵ کرون/ماه', 'بهترین ارزش', 'با آرامش مطالعه کنید', 'دسترسی مداوم', 'دسترسی کامل'],
      cta: 'بسته ۴ ماهه را انتخاب کنید',
    },
  },
  legal: {
    sectionLabel: 'مشاوره حقوقی',
    title: 'سؤال حقوقی خود را بپرسید',
    subtitle: '۱۵ دقیقه مشاوره حقوقی رایگان — به زبان شما، پاسخ ظرف ۲۴ ساعت.',
    questionLabel: 'سؤال شما',
    questionPlaceholder: 'وضعیت خود را شرح دهید یا درباره مهاجرت و شهروندی بپرسید…',
    emailLabel: 'ایمیل',
    emailPlaceholder: 'you@example.com',
    phoneLabel: 'شماره تلفن',
    phonePlaceholder: '070-123 45 67',
    contactLabel: 'چگونه تماس بگیریم؟',
    contactEmail: 'ایمیل',
    contactPhone: 'تماس تلفنی',
    replyLangLabel: 'زبان ترجیحی برای پاسخ',
    replyLangs: ['سوئدی', 'عربی', 'انگلیسی', 'سومالیایی', 'فارسی'],
    submit: 'ارسال سؤال',
    submitting: 'در حال ارسال…',
    fillRequired: 'لطفاً سؤال و ایمیل را پر کنید',
    successTitle: 'از سؤال شما متشکریم!',
    successBody: 'وکلای ما ظرف ۲۴ ساعت به زبان انتخابی شما پاسخ می‌دهند.',
  },
  footer: {
    tagline: 'همراه شما برای قبولی در آزمون شهروندی — مطالب، آزمون‌ها و مشاوره به زبان شما.',
    platform: 'پلتفرم',
    company: 'شرکت',
    legal: 'حقوقی',
    studyMaterial: 'مطالب مطالعه',
    legalAdvice: 'مشاوره حقوقی',
    forum: 'انجمن',
    aboutUs: 'درباره ما',
    aboutTest: 'درباره آزمون شهروندی',
    terms: 'شرایط استفاده',
    privacy: 'سیاست حریم خصوصی',
    copyright: 'تمامی حقوق محفوظ است.',
    loginRegister: 'ورود / ثبت‌نام',
  },
  app: {
    sectionLabel: 'اپلیکیشن موبایل',
    title: 'اپ را دانلود کنید',
    subtitle: 'با همان حساب و پیشرفت ذخیره‌شده در موبایل مطالعه کنید — یا همین‌جا در وب.',
    appStore: 'App Store',
    playStore: 'Google Play',
    myStudy: 'مطالعات من',
    backToSite: 'بازگشت به سایت',
  },
  auth: {
    login: 'ورود',
    register: 'ثبت‌نام',
    welcomeBack: 'خوش آمدید',
    createAccount: 'حساب خود را بسازید',
    loginSubtitle: 'برای ادامه مطالعه وارد شوید',
    registerSubtitle: 'امروز آمادگی خود را شروع کنید',
    email: 'ایمیل',
    password: 'رمز عبور',
    emailPlaceholder: 'you@email.com',
    wait: 'لطفاً صبر کنید…',
    or: 'یا',
    google: 'ادامه با Google',
    errorGeneric: 'مشکلی پیش آمد. دوباره تلاش کنید.',
    verifyEmailSent:
      'صندوق ورودی خود را بررسی کنید — لینک تأیید ایمیل ارسال شد. روی لینک کلیک کنید و سپس وارد شوید.',
    emailNotConfirmed: 'قبل از ورود باید ایمیل خود را تأیید کنید.',
    resendVerification: 'ارسال مجدد ایمیل تأیید',
    verificationResent: 'ایمیل تأیید ارسال شد — صندوق ورودی را بررسی کنید.',
  },
  chooseLanguage: 'انتخاب زبان',
  checkoutError: 'شروع پرداخت ممکن نشد',
};

const so: LandingStrings = {
  nav: {
    study: 'Waxbarashada',
    about: 'Ku saabsan imtixaanka',
    legal: 'La-talin sharci',
    forum: 'Madasha',
    omoss: 'Naga saabsan',
    login: 'Gal',
    getStarted: 'Bilow',
  },
  hero: {
    titleLine1: 'Jidkaaga u socda',
    titleHighlight: 'muwaadinnimada Iswiidhishka',
    subtitle:
      'Waxbarasho dhamaystiran, la-talin sharci iyo taageerada bulshada — wax kasta oo aad u baahan tahay si aad u gudubto imtixaanka muwaadinnimada.',
    ctaStudy: 'Bilaash u bilow barashada',
    ctaPlans: 'Eeg qorshayaasheena',
  },
  trust: { languages: 'luqadood', quizQuestions: "su'aalo imtixaan", legalResponse: 'jawaab sharci' },
  features: {
    sectionLabel: 'Sababta Medborgarprovet',
    title: 'Wax walba hal meel',
    items: [
      { title: 'Taageero luqado badan', desc: 'Wax ku qoran Iswiidhish, Carabi, Ingiriis, Soomaali iyo Faarsi' },
      { title: 'La-talin sharci', desc: "Caawimo xirfad leh su'aalahaaga socdaalka" },
      { title: 'Bulsho & madasha', desc: 'La baro kuwa kale ee isu diyaarinaya imtixaanka' },
    ],
  },
  pricing: {
    sectionLabel: 'Qiimaha',
    title: 'Dooro qorshahaaga',
    subtitle: 'Hel waxbarashada ugu fiican ee imtixaanka muwaadinnimada',
    popular: 'Ugu caansan',
    openingCheckout: 'Furitaanka lacag bixinta…',
    free: {
      name: 'Nooca bilaashka ah',
      tagline: 'Bilaab bilaa kharash',
      unit: 'kr',
      features: ['Wax xaddidan', 'Imtixaan hordhac ah', 'Layliyo fudud', 'Ku habboon tijaabinta barxadda'],
      cta: 'Bilaab bilaash',
    },
    flex: {
      name: 'Qorshe dabacsan',
      tagline: 'Ballan la\'aan',
      unit: 'kr/bishii',
      features: ['Helitaan buuxa', 'Taageero luqadeed', 'Imtixaanada', 'Sharaxaad sharci', 'Casharro fiidiyo', 'Ku habboon barashada billaha ah'],
      cta: 'Dooro qorshaha dabacsan',
    },
    four: {
      name: 'Xirmada 4 bilood',
      tagline: 'Afar bilood',
      unit: 'kr hal mar',
      features: ['U dhiganta 75 kr/bishii', 'Qiimaha ugu wanaagsan', 'Ku baro si deggan', 'Helitaan joogto ah', 'Helitaan buuxa'],
      cta: 'Dooro xirmada 4 bilood',
    },
  },
  legal: {
    sectionLabel: 'La-talin sharci',
    title: "Weydii su'aashaada sharciga",
    subtitle: '15 daqiiqo la-talin sharci bilaash ah — luqaddaada, jawaab 24 saac gudahood.',
    questionLabel: "Su'aashaada",
    questionPlaceholder: 'Sharax xaaladdaada ama weydii ku saabsan socdaalka ama muwaadinnimada…',
    emailLabel: 'Iimaylka',
    emailPlaceholder: 'you@example.com',
    phoneLabel: 'Lambarka taleefanka',
    phonePlaceholder: '070-123 45 67',
    contactLabel: 'Sidee ayaad rabtaa in lagula soo xiriiro?',
    contactEmail: 'Iimayl',
    contactPhone: 'Wicitaan taleefoon',
    replyLangLabel: 'Luqadda aad doorbidayso jawaabta',
    replyLangs: ['Iswiidhish', 'Carabi', 'Ingiriis', 'Soomaali', 'Faarsi'],
    submit: 'Dir su\'aasha',
    submitting: 'Waa la dirayaa…',
    fillRequired: 'Buuxi su\'aashaada iyo iimaylka',
    successTitle: 'Waad ku mahadsan tahay su\'aashaada!',
    successBody: 'Qareeyadeena waxay kula soo xiriiri doonaan 24 saac gudahood luqadda aad dooratay.',
  },
  footer: {
    tagline: 'Lammaanahaaga si aad u gudubto imtixaanka muwaadinnimada — waxbarasho, imtixaan iyo la-talin luqaddaada.',
    platform: 'Barxadda',
    company: 'Shirkadda',
    legal: 'Sharci',
    studyMaterial: 'Waxbarashada',
    legalAdvice: 'La-talin sharci',
    forum: 'Madasha',
    aboutUs: 'Naga saabsan',
    aboutTest: 'Ku saabsan imtixaanka muwaadinnimada',
    terms: 'Shuruudaha isticmaalka',
    privacy: 'Siyaasadda asturnaanta',
    copyright: 'Dhammaan xuquuqda way dhowran yihiin.',
    loginRegister: 'Gal / Diiwaangeli',
  },
  app: {
    sectionLabel: 'App-ka mobilka',
    title: 'Soo dejiso app-ka',
    subtitle: 'Ku baro taleefankaaga isla akoonka iyo horumarka — ama halkan ku baro webka.',
    appStore: 'App Store',
    playStore: 'Google Play',
    myStudy: 'Waxbarashadayda',
    backToSite: 'Ku noqo bogga',
  },
  auth: {
    login: 'Gal',
    register: 'Diiwaangeli',
    welcomeBack: 'Ku soo dhawoow',
    createAccount: 'Samee akoonkaaga',
    loginSubtitle: 'Gal si aad u sii wadato barashadaada',
    registerSubtitle: 'Maanta bilow diyaarintaada',
    email: 'Iimaylka',
    password: 'Furaha sirta',
    emailPlaceholder: 'you@email.com',
    wait: 'Fadlan sug…',
    or: 'ama',
    google: 'Ku sii wad Google',
    errorGeneric: 'Wax baa khaldamay. Isku day mar kale.',
    verifyEmailSent:
      'Hubi iimaylkaaga — waxaan kuu soo dirnay xiriir xaqiijin. Guji xiriirka ka dibna gal.',
    emailNotConfirmed: 'Waa inaad xaqiijisaa iimaylkaaga ka hor intaadan gelin.',
    resendVerification: 'Dib u dir iimaylka xaqiijinta',
    verificationResent: 'Iimaylka xaqiijinta waa la diray — hubi sanduuqaaga.',
  },
  chooseLanguage: 'Dooro luqadda',
  checkoutError: 'Lama bilaabi karin lacag bixinta',
};

const tr: LandingStrings = {
  nav: {
    study: 'Çalışma materyali',
    about: 'Sınav hakkında',
    legal: 'Hukuki danışmanlık',
    forum: 'Forum',
    omoss: 'Hakkımızda',
    login: 'Giriş yap',
    getStarted: 'Başlayın',
  },
  hero: {
    titleLine1: 'Yolunuz',
    titleHighlight: 'İsveç vatandaşlığına',
    subtitle:
      'Eksiksiz çalışma materyali, hukuki danışmanlık ve topluluk desteği — vatandaşlık sınavını geçmek için ihtiyacınız olan her şey.',
    ctaStudy: 'Ücretsiz çalışmaya başlayın',
    ctaPlans: 'Planlarımızı görün',
  },
  trust: { languages: 'dil', quizQuestions: 'sınav sorusu', legalResponse: 'hukuki yanıt' },
  features: {
    sectionLabel: 'Neden Medborgarprovet',
    title: 'Her şey tek yerde',
    items: [
      { title: 'Çok dilli destek', desc: 'İsveççe, Arapça, İngilizce, Somali ve Farsça materyaller' },
      { title: 'Hukuki danışmanlık', desc: 'Göç sorularınızda profesyonel yardım' },
      { title: 'Topluluk ve forum', desc: 'Sınava hazırlananlarla birlikte çalışın' },
    ],
  },
  pricing: {
    sectionLabel: 'Fiyatlar',
    title: 'Planınızı seçin',
    subtitle: 'Vatandaşlık sınavı için en iyi çalışma materyallerine erişin',
    popular: 'En popüler',
    openingCheckout: 'Ödeme açılıyor…',
    free: {
      name: 'Ücretsiz sürüm',
      tagline: 'Ücretsiz başlayın',
      unit: 'kr',
      features: ['Sınırlı materyal', 'Giriş testi', 'Basit alıştırmalar', 'Platformu denemek için ideal'],
      cta: 'Ücretsiz başla',
    },
    flex: {
      name: 'Esnek plan',
      tagline: 'Taahhüt yok',
      unit: 'kr/ay',
      features: ['Tüm içeriğe tam erişim', 'Dil desteği', 'Testler', 'Hukuki açıklamalar', 'Video dersler', 'Aylık çalışma için ideal'],
      cta: 'Esnek planı seç',
    },
    four: {
      name: '4 aylık paket',
      tagline: 'Dört ay',
      unit: 'kr tek seferlik',
      features: ['Ayda 75 kr\'ye eşdeğer', 'En iyi değer', 'Kendi hızınızda çalışın', 'Sürekli erişim', 'Tam erişim'],
      cta: '4 aylık paketi seç',
    },
  },
  legal: {
    sectionLabel: 'Hukuki danışmanlık',
    title: 'Hukuki sorunuzu sorun',
    subtitle: '15 dakika ücretsiz hukuki danışmanlık — dilinizde, 24 saat içinde yanıt.',
    questionLabel: 'Sorunuz',
    questionPlaceholder: 'Durumunuzu açıklayın veya göç, vatandaşlık hakkında sorun…',
    emailLabel: 'E-posta',
    emailPlaceholder: 'you@example.com',
    phoneLabel: 'Telefon numarası',
    phonePlaceholder: '070-123 45 67',
    contactLabel: 'Nasıl iletişim kuralım?',
    contactEmail: 'E-posta',
    contactPhone: 'Telefon görüşmesi',
    replyLangLabel: 'Yanıt için tercih edilen dil',
    replyLangs: ['İsveççe', 'Arapça', 'İngilizce', 'Somali', 'Farsça'],
    submit: 'Soruyu gönder',
    submitting: 'Gönderiliyor…',
    fillRequired: 'Lütfen sorunuzu ve e-postanızı doldurun',
    successTitle: 'Sorunuz için teşekkürler!',
    successBody: 'Avukatlarımız 24 saat içinde seçtiğiniz dilde size dönecek.',
  },
  footer: {
    tagline: 'Vatandaşlık sınavını geçmeniz için ortağınız — materyaller, testler ve danışmanlık dilinizde.',
    platform: 'Platform',
    company: 'Şirket',
    legal: 'Yasal',
    studyMaterial: 'Çalışma materyali',
    legalAdvice: 'Hukuki danışmanlık',
    forum: 'Forum',
    aboutUs: 'Hakkımızda',
    aboutTest: 'Vatandaşlık sınavı hakkında',
    terms: 'Kullanım koşulları',
    privacy: 'Gizlilik politikası',
    copyright: 'Tüm hakları saklıdır.',
    loginRegister: 'Giriş yap / Kayıt ol',
  },
  app: {
    sectionLabel: 'Mobil uygulama',
    title: 'Uygulamayı indirin',
    subtitle: 'Aynı hesap ve kayıtlı ilerlemeyle telefonda çalışın — veya doğrudan webde.',
    appStore: 'App Store',
    playStore: 'Google Play',
    myStudy: 'Çalışmalarım',
    backToSite: 'Siteye dön',
  },
  auth: {
    login: 'Giriş yap',
    register: 'Kayıt ol',
    welcomeBack: 'Tekrar hoş geldiniz',
    createAccount: 'Hesabınızı oluşturun',
    loginSubtitle: 'Çalışmaya devam etmek için giriş yapın',
    registerSubtitle: 'Hazırlığınıza bugün başlayın',
    email: 'E-posta',
    password: 'Şifre',
    emailPlaceholder: 'you@email.com',
    wait: 'Lütfen bekleyin…',
    or: 'veya',
    google: 'Google ile devam et',
    errorGeneric: 'Bir şeyler ters gitti. Tekrar deneyin.',
    verifyEmailSent:
      'Gelen kutunuzu kontrol edin — e-posta doğrulama bağlantısı gönderdik. Bağlantıya tıklayın ve giriş yapın.',
    emailNotConfirmed: 'Giriş yapmadan önce e-postanızı doğrulamanız gerekir.',
    resendVerification: 'Doğrulama e-postasını tekrar gönder',
    verificationResent: 'Doğrulama e-postası gönderildi — gelen kutunuzu kontrol edin.',
  },
  chooseLanguage: 'Dil seçin',
  checkoutError: 'Ödeme başlatılamadı',
};

const all: Record<LandingLang, LandingStrings> = { sv, en, ar, fa, so, tr };

export function getLandingStrings(lang: string): LandingStrings {
  return all[lang as LandingLang] ?? sv;
}

/** All hero subtitles in display order — for the rotating tagline. */
export function getHeroSubtitles(): string[] {
  return (Object.keys(all) as LandingLang[]).map((code) => all[code].hero.subtitle);
}

export function getHeroSubtitleIndex(lang: string): number {
  const codes: LandingLang[] = ['sv', 'en', 'ar', 'fa', 'so', 'tr'];
  const idx = codes.indexOf(lang as LandingLang);
  return idx >= 0 ? idx : 0;
}
