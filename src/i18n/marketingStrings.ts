import type { LandingLang } from './landingStrings';

export interface MarketingValue {
  title: string;
  text: string;
}

export interface MarketingFact {
  title: string;
  value: string;
  desc: string;
}

export interface MarketingSection {
  title: string;
  paragraphs: string[];
}

export interface MarketingStrings {
  omOss: {
    title: string;
    subtitle: string;
    missionTitle: string;
    missionText: string;
    valuesTitle: string;
    values: [MarketingValue, MarketingValue, MarketingValue];
    contactTitle: string;
    contactSubtitle: string;
  };
  omTest: {
    title: string;
    subtitle: string;
    whatTitle: string;
    whatP1: string;
    whatP2: string;
    structureTitle: string;
    facts: [MarketingFact, MarketingFact, MarketingFact];
    coverageTitle: string;
    societyTitle: string;
    societyItems: [string, string, string, string];
    historyTitle: string;
    historyItems: [string, string, string, string];
    ctaTitle: string;
    ctaText: string;
    ctaButton: string;
  };
  terms: {
    title: string;
    updated: string;
    intro: string;
    sections: [
      MarketingSection,
      MarketingSection,
      MarketingSection,
      MarketingSection,
      MarketingSection,
      MarketingSection,
    ];
    contactTitle: string;
    contactSubtitle: string;
  };
  privacy: {
    title: string;
    updated: string;
    intro: string;
    sections: [
      MarketingSection,
      MarketingSection,
      MarketingSection,
      MarketingSection,
      MarketingSection,
      MarketingSection,
    ];
    contactTitle: string;
    contactSubtitle: string;
  };
}

const sv: MarketingStrings = {
  omOss: {
    title: 'Om oss',
    subtitle: 'Vi hjälper dig på vägen till svenskt medborgarskap',
    missionTitle: 'Vår mission',
    missionText:
      'Medborgarprovet.se startades för att göra det enklare för alla som vill bli svenska medborgare. Vi tror att tillgång till bra studiematerial och stöd inte ska bero på vilket språk man talar eller hur mycket pengar man har. Därför erbjuder vi kostnadsfritt material på flera språk.',
    valuesTitle: 'Vad vi står för',
    values: [
      {
        title: 'Tillgänglighet',
        text: 'Vi erbjuder studiematerial på svenska, arabiska, engelska, somaliska och persiska så att alla kan förbereda sig på sitt eget språk.',
      },
      {
        title: 'Gemenskap',
        text: 'Genom vårt forum kan du ställa frågor, dela erfarenheter och studera tillsammans med andra som också förbereder sig för provet.',
      },
      {
        title: 'Kvalitet',
        text: 'Vårt material är noggrant framtaget och uppdateras kontinuerligt för att spegla det senaste innehållet i medborgarskapsprovet.',
      },
    ],
    contactTitle: 'Kontakta oss',
    contactSubtitle: 'Har du frågor, förslag eller vill samarbeta med oss?',
  },
  omTest: {
    title: 'Om medborgarskapsprovet',
    subtitle:
      'Allt du behöver veta om det svenska medborgarskapsprovet – från ansökan till examination',
    whatTitle: 'Vad är medborgarskapsprovet?',
    whatP1:
      'Medborgarskapsprovet är ett prov som man måste klara för att visa att man kan tillräckligt med svenska och kan om det svenska samhället.',
    whatP2:
      'Provet har två delar: en del i svenska och en del i samhällskunskap. I svenska testas läsning, lyssnande, tal och skrift. I samhällskunskap testas grundläggande kunskaper om det svenska samhället, och provet är på svenska.',
    structureTitle: 'Provets uppbyggnad',
    facts: [
      {
        title: 'Antal frågor',
        value: '25 frågor',
        desc: 'Flervalstest med 4 svarsalternativ per fråga',
      },
      { title: 'Tid', value: '45 minuter', desc: 'Mer än tillräckligt för att svara på alla frågor' },
      {
        title: 'Godkänt resultat',
        value: '75%',
        desc: 'Du behöver svara rätt på minst 19 av 25 frågor',
      },
    ],
    coverageTitle: 'Vad provet täcker',
    societyTitle: 'Svenska samhället idag',
    societyItems: [
      'Demokrati och politiska system',
      'Mänskliga rättigheter',
      'Jämställdhet och mångfald',
      'Välfärdssystemet',
    ],
    historyTitle: 'Svensk historia och kultur',
    historyItems: [
      'Viktiga historiska händelser',
      'Kulturella traditioner',
      'Geografi och natur',
      'Samiska kultur och rättigheter',
    ],
    ctaTitle: 'Börja din förberedelse idag',
    ctaText:
      'Använd vårt studiematerial och testa dina kunskaper med våra quiz för att vara väl förberedd inför medborgarskapsprovet.',
    ctaButton: 'Börja studera',
  },
  terms: {
    title: 'Användarvillkor',
    updated: 'Senast uppdaterad: juni 2026',
    intro:
      'Genom att skapa ett konto och använda Medborgarprovet godkänner du följande villkor. Läs dem noggrant.',
    sections: [
      {
        title: 'Ditt konto',
        paragraphs: [
          'För att använda vissa funktioner behöver du skapa ett konto. Du ansvarar för att uppgifterna du anger är korrekta och för att hålla ditt lösenord hemligt.',
          'Du ansvarar för all aktivitet som sker via ditt konto. Kontakta oss omedelbart om du misstänker att någon obehörig använder ditt konto.',
        ],
      },
      {
        title: 'Användning av tjänsten',
        paragraphs: [
          'Medborgarprovet erbjuder studiematerial, quiz och provsimulering som hjälp inför medborgarskapsprovet. Materialet är till för personligt, icke-kommersiellt bruk.',
          'Du får inte kopiera, sprida eller sälja vårt innehåll vidare utan vårt skriftliga tillstånd. Du får inte heller försöka störa eller missbruka tjänsten.',
        ],
      },
      {
        title: 'Forum och innehåll från användare',
        paragraphs: [
          'I forumet förväntas du vara respektfull mot andra. Innehåll som är olagligt, kränkande, vilseledande eller på annat sätt olämpligt är inte tillåtet.',
          'Vi förbehåller oss rätten att ta bort inlägg och stänga av konton som bryter mot dessa villkor.',
        ],
      },
      {
        title: 'Betalningar och prenumerationer',
        paragraphs: [
          'Vissa delar av tjänsten kräver en betald prenumeration. Priser och villkor visas innan du genomför ett köp.',
          'Prenumerationer förnyas automatiskt om du inte säger upp dem innan perioden löper ut. Köp via App Store eller Google Play hanteras enligt respektive plattforms regler.',
        ],
      },
      {
        title: 'Ansvarsbegränsning',
        paragraphs: [
          'Vi strävar efter korrekt och uppdaterat material, men vi kan inte garantera att du klarar provet. Tjänsten tillhandahålls i befintligt skick.',
          'Det officiella medborgarskapsprovet hanteras av svenska myndigheter och är inte kopplat till oss.',
        ],
      },
      {
        title: 'Ändringar av villkoren',
        paragraphs: [
          'Vi kan komma att uppdatera dessa villkor. Vid väsentliga ändringar informerar vi dig i appen. Genom att fortsätta använda tjänsten godkänner du de uppdaterade villkoren.',
        ],
      },
    ],
    contactTitle: 'Frågor om villkoren?',
    contactSubtitle: 'Hör av dig om något är oklart.',
  },
  privacy: {
    title: 'Integritetspolicy',
    updated: 'Senast uppdaterad: juni 2026',
    intro:
      'Din integritet är viktig för oss. Här förklarar vi vilka uppgifter vi samlar in och hur vi använder dem.',
    sections: [
      {
        title: 'Uppgifter vi samlar in',
        paragraphs: [
          'När du skapar ett konto sparar vi din e-postadress och de inloggningsuppgifter du anger. Loggar du in via Google eller Apple får vi grundläggande profiluppgifter därifrån.',
          'Vi sparar även hur du använder appen, till exempel vilka quiz och kapitel du slutfört, för att kunna visa din progress.',
        ],
      },
      {
        title: 'Hur vi använder uppgifterna',
        paragraphs: [
          'Vi använder dina uppgifter för att tillhandahålla tjänsten, spara din studieprogress, hantera din prenumeration och förbättra appen.',
          'Vi använder inte dina uppgifter för att sälja produkter, och vi delar dem inte med tredje part i marknadsföringssyfte.',
        ],
      },
      {
        title: 'Delning med tredje part',
        paragraphs: [
          'Vi delar endast uppgifter med leverantörer som hjälper oss att driva tjänsten, till exempel för autentisering, lagring och betalningar (som Supabase, Stripe och RevenueCat).',
          'Dessa leverantörer behandlar uppgifterna enligt våra instruktioner och tillämplig dataskyddslagstiftning.',
        ],
      },
      {
        title: 'Lagring och säkerhet',
        paragraphs: [
          'Dina uppgifter lagras säkert och skyddas med tekniska och organisatoriska åtgärder. Vi sparar uppgifterna så länge ditt konto är aktivt.',
          'Lösenord lagras alltid i krypterad form och är aldrig synliga för oss.',
        ],
      },
      {
        title: 'Dina rättigheter',
        paragraphs: [
          'Enligt GDPR har du rätt att begära ut, rätta eller radera dina personuppgifter. Du kan när som helst radera ditt konto.',
          'Kontakta oss om du vill utöva dina rättigheter eller har frågor om hur vi behandlar dina uppgifter.',
        ],
      },
      {
        title: 'Ändringar av policyn',
        paragraphs: [
          'Vi kan uppdatera denna integritetspolicy. Vid väsentliga ändringar informerar vi dig i appen.',
        ],
      },
    ],
    contactTitle: 'Frågor om din integritet?',
    contactSubtitle: 'Kontakta oss så hjälper vi dig.',
  },
};

const en: MarketingStrings = {
  omOss: {
    title: 'About us',
    subtitle: 'We help you on your path to Swedish citizenship',
    missionTitle: 'Our mission',
    missionText:
      'Medborgarprovet.se was created to make it easier for everyone who wants to become a Swedish citizen. We believe access to good study materials and support should not depend on which language you speak or how much money you have. That is why we offer free materials in several languages.',
    valuesTitle: 'What we stand for',
    values: [
      {
        title: 'Accessibility',
        text: 'We offer study materials in Swedish, Arabic, English, Somali and Persian so everyone can prepare in their own language.',
      },
      {
        title: 'Community',
        text: 'Through our forum you can ask questions, share experiences and study together with others preparing for the test.',
      },
      {
        title: 'Quality',
        text: 'Our material is carefully developed and continuously updated to reflect the latest content in the citizenship test.',
      },
    ],
    contactTitle: 'Contact us',
    contactSubtitle: 'Do you have questions, suggestions or want to collaborate with us?',
  },
  omTest: {
    title: 'About the citizenship test',
    subtitle:
      'Everything you need to know about the Swedish citizenship test – from application to examination',
    whatTitle: 'What is the citizenship test?',
    whatP1:
      'The citizenship test is an exam you must pass to show that you know enough Swedish and understand Swedish society.',
    whatP2:
      'The test has two parts: Swedish and civics. Swedish tests reading, listening, speaking and writing. Civics tests basic knowledge of Swedish society, and the test is in Swedish.',
    structureTitle: 'Test structure',
    facts: [
      {
        title: 'Number of questions',
        value: '25 questions',
        desc: 'Multiple choice with 4 answer options per question',
      },
      { title: 'Time', value: '45 minutes', desc: 'More than enough time to answer all questions' },
      {
        title: 'Passing score',
        value: '75%',
        desc: 'You need at least 19 out of 25 correct answers',
      },
    ],
    coverageTitle: 'What the test covers',
    societyTitle: 'Swedish society today',
    societyItems: [
      'Democracy and political systems',
      'Human rights',
      'Equality and diversity',
      'The welfare system',
    ],
    historyTitle: 'Swedish history and culture',
    historyItems: [
      'Important historical events',
      'Cultural traditions',
      'Geography and nature',
      'Sámi culture and rights',
    ],
    ctaTitle: 'Start your preparation today',
    ctaText:
      'Use our study materials and test your knowledge with our quizzes to be well prepared for the citizenship test.',
    ctaButton: 'Start studying',
  },
  terms: {
    title: 'Terms of use',
    updated: 'Last updated: June 2026',
    intro:
      'By creating an account and using Medborgarprovet you agree to the following terms. Please read them carefully.',
    sections: [
      {
        title: 'Your account',
        paragraphs: [
          'To use certain features you need to create an account. You are responsible for providing accurate information and keeping your password secret.',
          'You are responsible for all activity on your account. Contact us immediately if you suspect unauthorized use.',
        ],
      },
      {
        title: 'Use of the service',
        paragraphs: [
          'Medborgarprovet offers study materials, quizzes and test simulations to help you prepare for the citizenship test. The material is for personal, non-commercial use.',
          'You may not copy, distribute or sell our content without written permission. You may not attempt to disrupt or misuse the service.',
        ],
      },
      {
        title: 'Forum and user content',
        paragraphs: [
          'In the forum you are expected to be respectful to others. Illegal, offensive, misleading or otherwise inappropriate content is not allowed.',
          'We reserve the right to remove posts and suspend accounts that violate these terms.',
        ],
      },
      {
        title: 'Payments and subscriptions',
        paragraphs: [
          'Some parts of the service require a paid subscription. Prices and terms are shown before you complete a purchase.',
          'Subscriptions renew automatically unless cancelled before the period ends. Purchases via App Store or Google Play are handled according to each platform’s rules.',
        ],
      },
      {
        title: 'Limitation of liability',
        paragraphs: [
          'We strive for accurate and up-to-date material but cannot guarantee that you will pass the test. The service is provided as is.',
          'The official citizenship test is administered by Swedish authorities and is not affiliated with us.',
        ],
      },
      {
        title: 'Changes to the terms',
        paragraphs: [
          'We may update these terms. For significant changes we will inform you in the app. By continuing to use the service you accept the updated terms.',
        ],
      },
    ],
    contactTitle: 'Questions about the terms?',
    contactSubtitle: 'Get in touch if anything is unclear.',
  },
  privacy: {
    title: 'Privacy policy',
    updated: 'Last updated: June 2026',
    intro:
      'Your privacy matters to us. Here we explain what data we collect and how we use it.',
    sections: [
      {
        title: 'Data we collect',
        paragraphs: [
          'When you create an account we store your email address and login credentials. If you sign in via Google or Apple we receive basic profile information from them.',
          'We also store how you use the app, such as which quizzes and chapters you have completed, to show your progress.',
        ],
      },
      {
        title: 'How we use the data',
        paragraphs: [
          'We use your data to provide the service, save your study progress, manage your subscription and improve the app.',
          'We do not use your data to sell products, and we do not share it with third parties for marketing purposes.',
        ],
      },
      {
        title: 'Sharing with third parties',
        paragraphs: [
          'We only share data with providers that help us run the service, for example authentication, storage and payments (such as Supabase, Stripe and RevenueCat).',
          'These providers process data according to our instructions and applicable data protection law.',
        ],
      },
      {
        title: 'Storage and security',
        paragraphs: [
          'Your data is stored securely and protected with technical and organisational measures. We keep data as long as your account is active.',
          'Passwords are always stored encrypted and are never visible to us.',
        ],
      },
      {
        title: 'Your rights',
        paragraphs: [
          'Under GDPR you have the right to access, correct or delete your personal data. You can delete your account at any time.',
          'Contact us if you want to exercise your rights or have questions about how we process your data.',
        ],
      },
      {
        title: 'Changes to the policy',
        paragraphs: [
          'We may update this privacy policy. For significant changes we will inform you in the app.',
        ],
      },
    ],
    contactTitle: 'Questions about your privacy?',
    contactSubtitle: 'Contact us and we will help you.',
  },
};

const ar: MarketingStrings = {
  omOss: {
    title: 'من نحن',
    subtitle: 'نساعدك في طريقك إلى الجنسية السويدية',
    missionTitle: 'مهمتنا',
    missionText:
      'أُنشئ Medborgarprovet.se لتسهيل الأمور على كل من يريد أن يصبح مواطناً سويدياً. نؤمن بأن الوصول إلى مواد دراسية جيدة ودعم لا ينبغي أن يعتمد على اللغة التي تتحدثها أو مقدار المال الذي لديك. لذلك نقدم مواداً مجانية بعدة لغات.',
    valuesTitle: 'ما نؤمن به',
    values: [
      {
        title: 'إتاحة الوصول',
        text: 'نقدم مواداً دراسية بالسويدية والعربية والإنجليزية والصومالية والفارسية حتى يتمكن الجميع من التحضير بلغتهم.',
      },
      {
        title: 'المجتمع',
        text: 'من خلال منتدانا يمكنك طرح الأسئلة ومشاركة التجارب والدراسة مع آخرين يستعدون للاختبار.',
      },
      {
        title: 'الجودة',
        text: 'موادنا مُعدّة بعناية ويتم تحديثها باستمرار لتعكس أحدث محتوى اختبار الجنسية.',
      },
    ],
    contactTitle: 'تواصل معنا',
    contactSubtitle: 'هل لديك أسئلة أو اقتراحات أو ترغب في التعاون معنا؟',
  },
  omTest: {
    title: 'عن اختبار الجنسية',
    subtitle: 'كل ما تحتاج معرفته عن اختبار الجنسية السويدي – من التقديم إلى الامتحان',
    whatTitle: 'ما هو اختبار الجنسية؟',
    whatP1:
      'اختبار الجنسية هو امتحان يجب اجتيازه لإثبات معرفتك الكافية بالسويدية وفهمك للمجتمع السويدي.',
    whatP2:
      'يتكون الاختبار من جزأين: السويدية والمعرفة المدنية. يختبر الجزء السويدي القراءة والاستماع والتحدث والكتابة. يختبر جزء المعرفة المدنية المعرفة الأساسية بالمجتمع السويدي، والاختبار باللغة السويدية.',
    structureTitle: 'بنية الاختبار',
    facts: [
      {
        title: 'عدد الأسئلة',
        value: '25 سؤالاً',
        desc: 'اختيار من متعدد مع 4 خيارات لكل سؤال',
      },
      { title: 'الوقت', value: '45 دقيقة', desc: 'وقت كافٍ للإجابة على جميع الأسئلة' },
      {
        title: 'درجة النجاح',
        value: '75%',
        desc: 'تحتاج إلى 19 إجابة صحيحة على الأقل من 25',
      },
    ],
    coverageTitle: 'ما يغطيه الاختبار',
    societyTitle: 'المجتمع السويدي اليوم',
    societyItems: [
      'الديمقراطية والأنظمة السياسية',
      'حقوق الإنسان',
      'المساواة والتنوع',
      'نظام الرفاه',
    ],
    historyTitle: 'التاريخ والثقافة السويدية',
    historyItems: [
      'أحداث تاريخية مهمة',
      'التقاليد الثقافية',
      'الجغرافيا والطبيعة',
      'ثقافة السامي وحقوقهم',
    ],
    ctaTitle: 'ابدأ تحضيرك اليوم',
    ctaText:
      'استخدم موادنا الدراسية واختبر معرفتك باختباراتنا لتكون مستعداً جيداً لاختبار الجنسية.',
    ctaButton: 'ابدأ الدراسة',
  },
  terms: {
    title: 'شروط الاستخدام',
    updated: 'آخر تحديث: يونيو 2026',
    intro:
      'بإنشاء حساب واستخدام Medborgarprovet فإنك توافق على الشروط التالية. يرجى قراءتها بعناية.',
    sections: [
      {
        title: 'حسابك',
        paragraphs: [
          'لاستخدام بعض الميزات تحتاج إلى إنشاء حساب. أنت مسؤول عن صحة المعلومات التي تقدمها وعن الحفاظ على سرية كلمة المرور.',
          'أنت مسؤول عن جميع الأنشطة التي تتم عبر حسابك. تواصل معنا فوراً إذا اشتبهت في استخدام غير مصرح به.',
        ],
      },
      {
        title: 'استخدام الخدمة',
        paragraphs: [
          'يقدم Medborgarprovet مواد دراسية واختبارات ومحاكاة للامتحان للمساعدة في التحضير لاختبار الجنسية. المواد للاستخدام الشخصي وغير التجاري.',
          'لا يجوز نسخ أو توزيع أو بيع محتوانا دون إذن كتابي. كما لا يجوز محاولة تعطيل الخدمة أو إساءة استخدامها.',
        ],
      },
      {
        title: 'المنتدى ومحتوى المستخدمين',
        paragraphs: [
          'في المنتدى يُتوقع منك احترام الآخرين. المحتوى غير القانوني أو المسيء أو المضلل أو غير المناسب غير مسموح.',
          'نحتفظ بالحق في حذف المنشورات وتعليق الحسابات التي تنتهك هذه الشروط.',
        ],
      },
      {
        title: 'المدفوعات والاشتراكات',
        paragraphs: [
          'تتطلب بعض أجزاء الخدمة اشتراكاً مدفوعاً. تُعرض الأسعار والشروط قبل إتمام الشراء.',
          'تتجدد الاشتراكات تلقائياً ما لم تُلغَ قبل انتهاء الفترة. تُدار المشتريات عبر App Store أو Google Play وفق قواعد كل منصة.',
        ],
      },
      {
        title: 'تحديد المسؤولية',
        paragraphs: [
          'نسعى لتقديم مواد دقيقة ومحدّثة لكن لا يمكننا ضمان اجتيازك للاختبار. تُقدَّم الخدمة كما هي.',
          'يُدار اختبار الجنسية الرسمي من قبل السلطات السويدية ولا يرتبط بنا.',
        ],
      },
      {
        title: 'تغييرات الشروط',
        paragraphs: [
          'قد نحدّث هذه الشروط. عند التغييرات الجوهرية سنُخبرك في التطبيق. بمواصلة استخدام الخدمة فإنك توافق على الشروط المحدّثة.',
        ],
      },
    ],
    contactTitle: 'أسئلة حول الشروط؟',
    contactSubtitle: 'تواصل معنا إذا كان هناك أي غموض.',
  },
  privacy: {
    title: 'سياسة الخصوصية',
    updated: 'آخر تحديث: يونيو 2026',
    intro: 'خصوصيتك مهمة لنا. هنا نوضح البيانات التي نجمعها وكيف نستخدمها.',
    sections: [
      {
        title: 'البيانات التي نجمعها',
        paragraphs: [
          'عند إنشاء حساب نحفظ بريدك الإلكتروني وبيانات تسجيل الدخول. إذا سجّلت عبر Google أو Apple نتلقى معلومات أساسية منهما.',
          'نحفظ أيضاً كيفية استخدامك للتطبيق، مثل الاختبارات والفصول التي أكملتها، لعرض تقدمك.',
        ],
      },
      {
        title: 'كيف نستخدم البيانات',
        paragraphs: [
          'نستخدم بياناتك لتقديم الخدمة وحفظ تقدمك الدراسي وإدارة اشتراكك وتحسين التطبيق.',
          'لا نستخدم بياناتك لبيع منتجات ولا نشاركها مع أطراف ثالثة لأغراض تسويقية.',
        ],
      },
      {
        title: 'المشاركة مع أطراف ثالثة',
        paragraphs: [
          'نشارك البيانات فقط مع مزودين يساعدوننا في تشغيل الخدمة، مثل المصادقة والتخزين والمدفوعات (Supabase وStripe وRevenueCat).',
          'يعالج هؤلاء المزودون البيانات وفق تعليماتنا والتشريعات المعمول بها.',
        ],
      },
      {
        title: 'التخزين والأمان',
        paragraphs: [
          'تُخزَّن بياناتك بأمان وتحمى بإجراءات تقنية وتنظيمية. نحتفظ بها طالما حسابك نشط.',
          'كلمات المرور تُخزَّن دائماً مشفّرة ولا تكون مرئية لنا.',
        ],
      },
      {
        title: 'حقوقك',
        paragraphs: [
          'بموجب GDPR لديك الحق في الوصول إلى بياناتك الشخصية أو تصحيحها أو حذفها. يمكنك حذف حسابك في أي وقت.',
          'تواصل معنا إذا أردت ممارسة حقوقك أو لديك أسئلة حول معالجة بياناتك.',
        ],
      },
      {
        title: 'تغييرات السياسة',
        paragraphs: [
          'قد نحدّث سياسة الخصوصية هذه. عند التغييرات الجوهرية سنُخبرك في التطبيق.',
        ],
      },
    ],
    contactTitle: 'أسئلة حول خصوصيتك؟',
    contactSubtitle: 'تواصل معنا وسنساعدك.',
  },
};

const fa: MarketingStrings = {
  omOss: {
    title: 'درباره ما',
    subtitle: 'ما شما را در مسیر شهروندی سوئد همراهی می‌کنیم',
    missionTitle: 'ماموریت ما',
    missionText:
      'Medborgarprovet.se برای آسان‌تر کردن مسیر شهروندی سوئد برای همه ایجاد شد. ما معتقدیم دسترسی به مطالب خوب و پشتیبانی نباید به زبان یا میزان درآمد وابسته باشد. به همین دلیل مطالب رایگان به چند زبان ارائه می‌دهیم.',
    valuesTitle: 'آنچه برای آن ایستاده‌ایم',
    values: [
      {
        title: 'دسترسی',
        text: 'مطالب مطالعه به سوئدی، عربی، انگلیسی، سومالیایی و فارسی ارائه می‌دهیم تا همه بتوانند به زبان خود آماده شوند.',
      },
      {
        title: 'جامعه',
        text: 'از طریق انجمن می‌توانید سؤال بپرسید، تجربه به اشتراک بگذارید و با دیگران که برای آزمون آماده می‌شوند مطالعه کنید.',
      },
      {
        title: 'کیفیت',
        text: 'مطالب ما با دقت تهیه شده و به‌طور مداوم به‌روز می‌شود تا جدیدترین محتوای آزمون شهروندی را منعکس کند.',
      },
    ],
    contactTitle: 'تماس با ما',
    contactSubtitle: 'سؤال، پیشنهاد یا تمایل به همکاری دارید؟',
  },
  omTest: {
    title: 'درباره آزمون شهروندی',
    subtitle: 'همه آنچه باید درباره آزمون شهروندی سوئد بدانید – از درخواست تا امتحان',
    whatTitle: 'آزمون شهروندی چیست؟',
    whatP1:
      'آزمون شهروندی امتحانی است که باید قبول شوید تا نشان دهید سوئدی کافی می‌دانید و جامعه سوئد را می‌شناسید.',
    whatP2:
      'آزمون دو بخش دارد: سوئدی و جامعه‌شناسی. در بخش سوئدی خواندن، شنیدن، گفتار و نوشتار سنجیده می‌شود. در جامعه‌شناسی دانش پایه درباره جامعه سوئد و آزمون به زبان سوئدی است.',
    structureTitle: 'ساختار آزمون',
    facts: [
      {
        title: 'تعداد سؤالات',
        value: '۲۵ سؤال',
        desc: 'چندگزینه‌ای با ۴ گزینه برای هر سؤال',
      },
      { title: 'زمان', value: '۴۵ دقیقه', desc: 'زمان کافی برای پاسخ به همه سؤالات' },
      {
        title: 'نمره قبولی',
        value: '۷۵٪',
        desc: 'حداقل ۱۹ پاسخ صحیح از ۲۵ سؤال لازم است',
      },
    ],
    coverageTitle: 'موضوعات آزمون',
    societyTitle: 'جامعه سوئد امروز',
    societyItems: [
      'دموکراسی و نظام‌های سیاسی',
      'حقوق بشر',
      'برابری و تنوع',
      'نظام رفاه',
    ],
    historyTitle: 'تاریخ و فرهنگ سوئد',
    historyItems: [
      'رویدادهای تاریخی مهم',
      'سنن فرهنگی',
      'جغرافیا و طبیعت',
      'فرهنگ و حقوق سامی',
    ],
    ctaTitle: 'امروز آمادگی خود را شروع کنید',
    ctaText:
      'از مطالب ما استفاده کنید و با آزمون‌های ما دانش خود را بسنجید تا برای آزمون شهروندی آماده باشید.',
    ctaButton: 'شروع مطالعه',
  },
  terms: {
    title: 'شرایط استفاده',
    updated: 'آخرین به‌روزرسانی: ژوئن ۲۰۲۶',
    intro:
      'با ایجاد حساب و استفاده از Medborgarprovet این شرایط را می‌پذیرید. لطفاً با دقت بخوانید.',
    sections: [
      {
        title: 'حساب شما',
        paragraphs: [
          'برای استفاده از برخی امکانات باید حساب بسازید. مسئول صحت اطلاعات و محرمانه نگه داشتن رمز عبور هستید.',
          'مسئول همه فعالیت‌های حساب خود هستید. در صورت مشکوک بودن به استفاده غیرمجاز فوراً با ما تماس بگیرید.',
        ],
      },
      {
        title: 'استفاده از سرویس',
        paragraphs: [
          'Medborgarprovet مطالب، آزمون و شبیه‌سازی برای آمادگی آزمون شهروندی ارائه می‌دهد. مطالب برای استفاده شخصی و غیرتجاری است.',
          'بدون اجازه کتبی نباید محتوا را کپی، توزیع یا بفروشید. همچنین نباید سرویس را مختل یا سوءاستفاده کنید.',
        ],
      },
      {
        title: 'انجمن و محتوای کاربران',
        paragraphs: [
          'در انجمن باید به دیگران احترام بگذارید. محتوای غیرقانونی، توهین‌آمیز، گمراه‌کننده یا نامناسب مجاز نیست.',
          'حق حذف پست‌ها و تعلیق حساب‌های متخلف را برای خود محفوظ می‌داریم.',
        ],
      },
      {
        title: 'پرداخت و اشتراک',
        paragraphs: [
          'برخی بخش‌ها اشتراک پولی می‌خواهند. قیمت و شرایط قبل از خرید نمایش داده می‌شود.',
          'اشتراک‌ها خودکار تمدید می‌شوند مگر قبل از پایان دوره لغو شوند. خرید از App Store یا Google Play طبق قوانین همان پلتفرم است.',
        ],
      },
      {
        title: 'محدودیت مسئولیت',
        paragraphs: [
          'برای دقت مطالب تلاش می‌کنیم اما قبولی در آزمون را تضمین نمی‌کنیم. سرویس «همان‌طور که هست» ارائه می‌شود.',
          'آزمون رسمی شهروندی توسط مقامات سوئد برگزار می‌شود و به ما مرتبط نیست.',
        ],
      },
      {
        title: 'تغییر شرایط',
        paragraphs: [
          'ممکن است این شرایط را به‌روز کنیم. در تغییرات مهم در اپ به شما اطلاع می‌دهیم. با ادامه استفاده، شرایط جدید را می‌پذیرید.',
        ],
      },
    ],
    contactTitle: 'سؤال درباره شرایط؟',
    contactSubtitle: 'اگر چیزی نامشخص است با ما تماس بگیرید.',
  },
  privacy: {
    title: 'سیاست حریم خصوصی',
    updated: 'آخرین به‌روزرسانی: ژوئن ۲۰۲۶',
    intro: 'حریم خصوصی شما برای ما مهم است. اینجا توضیح می‌دهیم چه داده‌هایی جمع می‌کنیم و چگونه استفاده می‌کنیم.',
    sections: [
      {
        title: 'داده‌هایی که جمع می‌کنیم',
        paragraphs: [
          'با ایجاد حساب، ایمیل و اطلاعات ورود را ذخیره می‌کنیم. با Google یا Apple اطلاعات پایه پروفایل دریافت می‌شود.',
          'نحوه استفاده از اپ، مثل آزمون‌ها و فصل‌های تکمیل‌شده، برای نمایش پیشرفت ذخیره می‌شود.',
        ],
      },
      {
        title: 'نحوه استفاده از داده‌ها',
        paragraphs: [
          'داده‌ها برای ارائه سرویس، ذخیره پیشرفت، مدیریت اشتراک و بهبود اپ استفاده می‌شود.',
          'داده‌ها را برای فروش استفاده نمی‌کنیم و برای بازاریابی با اشخاص ثالث به اشتراک نمی‌گذاریم.',
        ],
      },
      {
        title: 'اشتراک‌گذاری با اشخاص ثالث',
        paragraphs: [
          'فقط با ارائه‌دهندگانی که سرویس را اجرا می‌کنند (مثل Supabase، Stripe و RevenueCat) داده به اشتراک می‌گذاریم.',
          'این ارائه‌دهندگان طبق دستور ما و قوانین حفاظت از داده عمل می‌کنند.',
        ],
      },
      {
        title: 'ذخیره‌سازی و امنیت',
        paragraphs: [
          'داده‌ها امن ذخیره و با اقدامات فنی و سازمانی محافظت می‌شود. تا زمانی که حساب فعال است نگه می‌داریم.',
          'رمزهای عبور همیشه رمزنگاری‌شده ذخیره می‌شوند و برای ما قابل مشاهده نیستند.',
        ],
      },
      {
        title: 'حقوق شما',
        paragraphs: [
          'طبق GDPR حق دسترسی، اصلاح یا حذف داده‌های شخصی دارید. هر زمان می‌توانید حساب را حذف کنید.',
          'برای اعمال حقوق یا سؤال درباره پردازش داده با ما تماس بگیرید.',
        ],
      },
      {
        title: 'تغییر سیاست',
        paragraphs: ['ممکن است این سیاست را به‌روز کنیم. در تغییرات مهم در اپ اطلاع می‌دهیم.'],
      },
    ],
    contactTitle: 'سؤال درباره حریم خصوصی؟',
    contactSubtitle: 'با ما تماس بگیرید تا کمک کنیم.',
  },
};

const so: MarketingStrings = {
  omOss: {
    title: 'Naga',
    subtitle: 'Waxaan kaa caawinaynaa jidkaaga muwaadinnimada Iswiidhishka',
    missionTitle: 'Himiladeena',
    missionText:
      'Medborgarprovet.se waxaa la aasaasay si loo fududeeyo qof kasta oo doonaya inuu noqdo muwaadin Iswiidhish ah. Waxaan aaminsanahay in helitaanka agab waxbarasho iyo taageero fiican aysan ku xirnayn luqadda aad ku hadasho ama lacagta aad haysato. Sidaa darteed waxaan bixinaa agab bilaash ah luqado badan.',
    valuesTitle: 'Waxa aan u taaganahay',
    values: [
      {
        title: 'Helitaanka',
        text: 'Waxaan bixinaa agab waxbarasho oo ku qoran Iswiidhish, Carabi, Ingiriisi, Soomaali iyo Faarsiga si qof walba ugu diyaar garoobo luqaddiisa.',
      },
      {
        title: 'Bulshada',
        text: "Madalkeena waxaad ku weydiin kartaa su'aalo, la wadaagi kartaa waayo-aragnimo oo aad kula baran kartaa kuwa kale ee isu diyaarinaya imtixaanka.",
      },
      {
        title: 'Tayada',
        text: 'Agabkeena si taxadar leh ayaa loo diyaariyey waxaana si joogto ah loo cusbooneysiiyaa si uu u waafajiyo waxyaabaha ugu dambeeyay ee imtixaanka muwaadinnimada.',
      },
    ],
    contactTitle: 'Nala soo xiriir',
    contactSubtitle: "Ma haysaa su'aalo, talooyin ama ma rabtaa inaad nala shaqeyso?",
  },
  omTest: {
    title: 'Ku saabsan imtixaanka muwaadinnimada',
    subtitle:
      'Wax kasta oo aad u baahan tahay inaad ka ogaato imtixaanka muwaadinnimada Iswiidhishka – laga bilaabo codsiga ilaa imtixaanka',
    whatTitle: 'Waa maxay imtixaanka muwaadinnimada?',
    whatP1:
      'Imtixaanka muwaadinnimadu waa imtixaan aad u baahan tahay inaad ka gudubto si aad u muujiso inaad ku filan tahay Iswiidhishka oo aad ka taqaanid bulshada Iswiidhishka.',
    whatP2:
      'Imtixaanku wuxuu leeyahay laba qaybood: Iswiidhish iyo aqoonta bulshada. Iswiidhishka waxaa lagu tijaabiyaa akhris, dhegeysi, hadal iyo qoraal. Aqoonta bulshada waxaa lagu tijaabiyaa aqoonta aasaasiga ah ee bulshada Iswiidhishka, imtixaankuna wuxuu ku qoran yahay Iswiidhish.',
    structureTitle: 'Qaab-dhismeedka imtixaanka',
    facts: [
      {
        title: "Tirada su'aalaha",
        value: "25 su'aalood",
        desc: "Doorasho badan oo leh 4 xulasho su'aal kasta",
      },
      { title: 'Waqtiga', value: '45 daqiiqo', desc: "Waqtiga ku filan ee lagu jawaabo dhammaan su'aalaha" },
      {
        title: 'Natiijada guusha',
        value: '75%',
        desc: 'Waxaad u baahan tahay ugu yaraan 19 jawaab sax ah oo ka mid ah 25',
      },
    ],
    coverageTitle: 'Waxa imtixaanku daboolo',
    societyTitle: 'Bulshada Iswiidhishka maanta',
    societyItems: [
      'Dimuqraadiyadda iyo nidaamyada siyaasadeed',
      'Xuquuqda aadanaha',
      'Sinnaanta iyo kala duwanaanshaha',
      'Nidaamka daryeelka bulshada',
    ],
    historyTitle: 'Taariikhda iyo dhaqanka Iswiidhishka',
    historyItems: [
      'Dhacdooyin taariikhi ah oo muhiim ah',
      'Dhaqamo dhaqameed',
      'Juqraafiga iyo dabeecadda',
      'Dhaqanka iyo xuquuqda reer Saami',
    ],
    ctaTitle: 'Bilow diyaarintaada maanta',
    ctaText:
      'Isticmaal agabkeena waxbarasho oo tijaabi aqoontaada imtixaannadeena si aad si fiican ugu diyaar garowdo imtixaanka muwaadinnimada.',
    ctaButton: 'Bilow barashada',
  },
  terms: {
    title: 'Shuruudaha isticmaalka',
    updated: 'Markii ugu dambeysay ee la cusbooneysiiyay: Juun 2026',
    intro:
      'Adigoo abuuraya akoon oo isticmaalaya Medborgarprovet waxaad ogolaatay shuruudahan. Fadlan si taxadar leh u akhri.',
    sections: [
      {
        title: 'Akoonkaaga',
        paragraphs: [
          "Si aad u isticmaasho qaar ka mid ah astaamaha waxaad u baahan tahay inaad abuurto akoon. Waxaad mas'uul ka tahay saxnaanta macluumaadka iyo qarinta eraygaaga sirta ah.",
          "Waxaad mas'uul ka tahay dhammaan waxqabadka akoonkaaga. Nala soo xiriir isla markiiba haddii aad ka shakiso isticmaal aan la oggolayn.",
        ],
      },
      {
        title: 'Isticmaalka adeegga',
        paragraphs: [
          'Medborgarprovet wuxuu bixiyaa agab waxbarasho, imtixaan iyo tijaabooyin si looga caawiyo diyaarinta imtixaanka muwaadinnimada. Agabku wuxuu u yahay isticmaalka shakhsi ahaaneed, aan ganacsi ahayn.',
          "Ma xariiri kartid, ma qaybin kartid ama ma iibin kartid nuxurkeena ogolaansho qoraal ah la'aan. Sidoo kale ha isku dayin inaad carqaladeyso ama si xun u isticmaasho adeegga.",
        ],
      },
      {
        title: 'Madasha iyo nuxurka isticmaaleyaasha',
        paragraphs: [
          'Madasha waxaa laga filayaa inaad ixtiraamto dadka kale. Nuxur sharci darro ah, caaya, khaldin ama aan habboonayn lama oggola.',
          'Waxaan xaq u leenahay inaan tirtirno qoraallo oo aan joojino akoonnada jebiya shuruudahan.',
        ],
      },
      {
        title: 'Lacag bixinta iyo rukhsadaha',
        paragraphs: [
          'Qaybaha qaar ee adeegga waxay u baahan yihiin rukhsad lacag ah. Qiimaha iyo shuruudaha waxaa lagu muujiyaa ka hor intaadan iibsan.',
          'Rukhsadaha si toos ah ayey u cusboonaadaan haddii aan la joojin ka hor inta aanay dhammaan. Iibka App Store ama Google Play waxaa lagu maamulaa xeerarka madal kasta.',
        ],
      },
      {
        title: "Xaddidaadda mas'uuliyadda",
        paragraphs: [
          'Waxaan ku dadaalnaa agab sax ah oo cusub laakiin ma dammaanad qaadi karno inaad imtixaanka ka gudubto. Adeeggu wuxuu la yimaadaa siduu yahay.',
          "Imtixaanka rasmiga ah ee muwaadinnimada waxaa maamula hay'adaha Iswiidhishka mana xiriirna annaga.",
        ],
      },
      {
        title: 'Isbeddelada shuruudaha',
        paragraphs: [
          'Waxaan cusbooneysiin karnaa shuruudahan. Isbeddel muhiim ah haddii uu dhaco waxaan kugu wargelin doonaa app-ka. Adigoo sii wada isticmaalaya adeegga waxaad ogolaatay shuruudaha cusub.',
        ],
      },
    ],
    contactTitle: "Su'aalo ku saabsan shuruudaha?",
    contactSubtitle: 'Nala soo xiriir haddii wax aan cadayn.',
  },
  privacy: {
    title: 'Siyaasadda asturnaanta',
    updated: 'Markii ugu dambeysay ee la cusbooneysiiyay: Juun 2026',
    intro:
      'Asturnaantaadu waa muhiim noo. Halkan waxaan ku sharaxnaa xogta aan ururino iyo sida aan u isticmaalno.',
    sections: [
      {
        title: 'Xogta aan ururino',
        paragraphs: [
          'Markaad abuurto akoon waxaan kaydinaa iimaylkaaga iyo macluumaadka gelitaanka. Haddii aad Google ama Apple ku gasho waxaan helnaa macluumaad aasaasi ah.',
          'Waxaan sidoo kale kaydinaa sida aad u isticmaasho app-ka, sida imtixaanada iyo cutubyada aad dhammayso, si aan u muujino horumarkaaga.',
        ],
      },
      {
        title: 'Sida aan u isticmaalno xogta',
        paragraphs: [
          'Xogtaada waxaan u isticmaalnaa bixinta adeegga, kaydinta horumarkaaga waxbarasho, maareynta rukhsaddaada iyo hagaajinta app-ka.',
          'Ma isticmaalno xogtaada iibinta alaab, mana la wadaagno dhinacyada saddexaad ujeeddo suuqgeyn.',
        ],
      },
      {
        title: 'La wadaagista dhinacyada saddexaad',
        paragraphs: [
          'Waxaan xog la wadaagnaa kaliya bixiyeyaasha naga caawiya adeegga, sida xaqiijinta, kaydinta iyo lacag bixinta (Supabase, Stripe iyo RevenueCat).',
          'Bixiyeyaashan waxay xogta u maareeyaan sida aanu tilmaamno iyo sharciga ilaalinta xogta.',
        ],
      },
      {
        title: 'Kaydinta iyo amniga',
        paragraphs: [
          'Xogtaada si ammaan ah ayaa loo kaydiyaa waxaana lagu ilaaliyaa tallaabooyin farsamo iyo urur. Waxaan haynaa inta akoonkaagu firfircoon yahay.',
          'Erayada sirta ah had iyo jeer waa la sirayaa mana arki karno.',
        ],
      },
      {
        title: 'Xuquuqdaada',
        paragraphs: [
          'Sida GDPR waxaad xaq u leedahay inaad hesho, saxdo ama tirtirto xogtaada shakhsi ahaaneed. Waad tirtiri kartaa akoonkaaga wakhti kasta.',
          "Nala soo xiriir haddii aad rabto inaad isticmaasho xuquuqdaada ama aad su'aalo ka qabtid sida aan xogta u maareyno.",
        ],
      },
      {
        title: 'Isbeddelada siyaasadda',
        paragraphs: [
          'Waxaan cusbooneysiin karnaa siyaasaddan asturnaanta. Isbeddel muhiim ah haddii uu dhaco waxaan kugu wargelin doonaa app-ka.',
        ],
      },
    ],
    contactTitle: "Su'aalo ku saabsan asturnaantaada?",
    contactSubtitle: 'Nala soo xiriir waan ku caawin doonaa.',
  },
};

const tr: MarketingStrings = {
  omOss: {
    title: 'Hakkımızda',
    subtitle: 'İsveç vatandaşlığı yolculuğunuzda yanınızdayız',
    missionTitle: 'Misyonumuz',
    missionText:
      'Medborgarprovet.se, İsveç vatandaşı olmak isteyen herkes için süreci kolaylaştırmak amacıyla kuruldu. İyi çalışma materyallerine ve desteğe erişimin konuşulan dile veya paraya bağlı olmaması gerektiğine inanıyoruz. Bu yüzden birçok dilde ücretsiz materyal sunuyoruz.',
    valuesTitle: 'Ne için varız',
    values: [
      {
        title: 'Erişilebilirlik',
        text: 'Herkesin kendi dilinde hazırlanabilmesi için İsveççe, Arapça, İngilizce, Somali dili ve Farsça materyaller sunuyoruz.',
      },
      {
        title: 'Topluluk',
        text: 'Forumumuzda soru sorabilir, deneyim paylaşabilir ve sınava hazırlanan diğerleriyle birlikte çalışabilirsiniz.',
      },
      {
        title: 'Kalite',
        text: 'Materyallerimiz özenle hazırlanır ve vatandaşlık sınavının güncel içeriğini yansıtmak için sürekli güncellenir.',
      },
    ],
    contactTitle: 'Bize ulaşın',
    contactSubtitle: 'Sorularınız, önerileriniz var mı veya bizimle iş birliği yapmak ister misiniz?',
  },
  omTest: {
    title: 'Vatandaşlık sınavı hakkında',
    subtitle:
      'İsveç vatandaşlık sınavı hakkında bilmeniz gereken her şey – başvurudan sınava kadar',
    whatTitle: 'Vatandaşlık sınavı nedir?',
    whatP1:
      'Vatandaşlık sınavı, yeterli İsveççe bildiğinizi ve İsveç toplumunu anladığınızı göstermek için geçmeniz gereken bir sınavdır.',
    whatP2:
      'Sınavın iki bölümü vardır: İsveççe ve toplum bilgisi. İsveççe bölümünde okuma, dinleme, konuşma ve yazma test edilir. Toplum bilgisinde İsveç toplumu hakkında temel bilgiler sorulur ve sınav İsveççedir.',
    structureTitle: 'Sınav yapısı',
    facts: [
      {
        title: 'Soru sayısı',
        value: '25 soru',
        desc: 'Her soruda 4 seçenekli çoktan seçmeli',
      },
      { title: 'Süre', value: '45 dakika', desc: 'Tüm soruları yanıtlamak için yeterli süre' },
      {
        title: 'Geçme notu',
        value: '%75',
        desc: '25 sorudan en az 19 doğru cevap gerekir',
      },
    ],
    coverageTitle: 'Sınavın kapsadığı konular',
    societyTitle: 'Günümüzde İsveç toplumu',
    societyItems: [
      'Demokrasi ve siyasi sistemler',
      'İnsan hakları',
      'Eşitlik ve çeşitlilik',
      'Refah sistemi',
    ],
    historyTitle: 'İsveç tarihi ve kültürü',
    historyItems: [
      'Önemli tarihi olaylar',
      'Kültürel gelenekler',
      'Coğrafya ve doğa',
      'Sami kültürü ve hakları',
    ],
    ctaTitle: 'Hazırlığınıza bugün başlayın',
    ctaText:
      'Çalışma materyallerimizi kullanın ve vatandaşlık sınavına iyi hazırlanmak için quizlerimizle bilginizi test edin.',
    ctaButton: 'Çalışmaya başla',
  },
  terms: {
    title: 'Kullanım koşulları',
    updated: 'Son güncelleme: Haziran 2026',
    intro:
      'Hesap oluşturarak ve Medborgarprovet kullanarak aşağıdaki koşulları kabul etmiş olursunuz. Lütfen dikkatlice okuyun.',
    sections: [
      {
        title: 'Hesabınız',
        paragraphs: [
          'Bazı özellikleri kullanmak için hesap oluşturmanız gerekir. Verdiğiniz bilgilerin doğruluğundan ve şifrenizi gizli tutmaktan siz sorumlusunuz.',
          'Hesabınızdaki tüm etkinliklerden siz sorumlusunuz. Yetkisiz kullanım şüphesi varsa hemen bize ulaşın.',
        ],
      },
      {
        title: 'Hizmetin kullanımı',
        paragraphs: [
          'Medborgarprovet, vatandaşlık sınavına hazırlık için çalışma materyalleri, quizler ve sınav simülasyonları sunar. Materyaller kişisel, ticari olmayan kullanım içindir.',
          'Yazılı iznimiz olmadan içeriğimizi kopyalayamaz, dağıtamaz veya satamazsınız. Hizmeti bozmaya veya kötüye kullanmaya çalışamazsınız.',
        ],
      },
      {
        title: 'Forum ve kullanıcı içeriği',
        paragraphs: [
          'Forumda başkalarına saygılı olmanız beklenir. Yasadışı, hakaret içeren, yanıltıcı veya uygunsuz içerik yasaktır.',
          'Bu koşulları ihlal eden gönderileri kaldırma ve hesapları askıya alma hakkımız saklıdır.',
        ],
      },
      {
        title: 'Ödemeler ve abonelikler',
        paragraphs: [
          'Hizmetin bazı bölümleri ücretli abonelik gerektirir. Fiyatlar ve koşullar satın almadan önce gösterilir.',
          'Abonelikler süre bitmeden iptal edilmezse otomatik yenilenir. App Store veya Google Play üzerinden yapılan satın almalar ilgili platform kurallarına tabidir.',
        ],
      },
      {
        title: 'Sorumluluk sınırlaması',
        paragraphs: [
          'Doğru ve güncel materyal sunmaya çalışsak da sınavı geçeceğinizi garanti edemeyiz. Hizmet olduğu gibi sunulur.',
          'Resmi vatandaşlık sınavı İsveç makamları tarafından yürütülür ve bizimle bağlantılı değildir.',
        ],
      },
      {
        title: 'Koşullardaki değişiklikler',
        paragraphs: [
          'Bu koşulları güncelleyebiliriz. Önemli değişikliklerde uygulama içinde bilgilendiririz. Hizmeti kullanmaya devam ederek güncel koşulları kabul etmiş olursunuz.',
        ],
      },
    ],
    contactTitle: 'Koşullar hakkında sorularınız mı var?',
    contactSubtitle: 'Bir şey net değilse bize ulaşın.',
  },
  privacy: {
    title: 'Gizlilik politikası',
    updated: 'Son güncelleme: Haziran 2026',
    intro:
      'Gizliliğiniz bizim için önemlidir. Hangi verileri topladığımızı ve nasıl kullandığımızı burada açıklıyoruz.',
    sections: [
      {
        title: 'Topladığımız veriler',
        paragraphs: [
          'Hesap oluşturduğunuzda e-posta adresinizi ve giriş bilgilerinizi saklarız. Google veya Apple ile giriş yaparsanız temel profil bilgileri alınır.',
          'Tamamladığınız quiz ve bölümler gibi uygulama kullanımınızı ilerlemenizi göstermek için de saklarız.',
        ],
      },
      {
        title: 'Verileri nasıl kullanıyoruz',
        paragraphs: [
          'Verilerinizi hizmeti sunmak, çalışma ilerlemenizi kaydetmek, aboneliğinizi yönetmek ve uygulamayı geliştirmek için kullanırız.',
          'Verilerinizi ürün satmak için kullanmıyoruz ve pazarlama amacıyla üçüncü taraflarla paylaşmıyoruz.',
        ],
      },
      {
        title: 'Üçüncü taraflarla paylaşım',
        paragraphs: [
          'Verileri yalnızca hizmeti işletmemize yardımcı sağlayıcılarla paylaşırız (ör. Supabase, Stripe ve RevenueCat).',
          'Bu sağlayıcılar verileri talimatlarımıza ve geçerli veri koruma yasalarına göre işler.',
        ],
      },
      {
        title: 'Depolama ve güvenlik',
        paragraphs: [
          'Verileriniz güvenli şekilde saklanır ve teknik ve organizasyonel önlemlerle korunur. Hesabınız aktif olduğu sürece saklarız.',
          'Şifreler her zaman şifrelenmiş olarak saklanır ve bize görünmez.',
        ],
      },
      {
        title: 'Haklarınız',
        paragraphs: [
          'GDPR kapsamında kişisel verilerinize erişme, düzeltme veya silme hakkınız vardır. Hesabınızı istediğiniz zaman silebilirsiniz.',
          'Haklarınızı kullanmak veya veri işleme hakkında sorularınız varsa bize ulaşın.',
        ],
      },
      {
        title: 'Politikadaki değişiklikler',
        paragraphs: [
          'Bu gizlilik politikasını güncelleyebiliriz. Önemli değişikliklerde uygulama içinde bilgilendiririz.',
        ],
      },
    ],
    contactTitle: 'Gizliliğiniz hakkında sorularınız mı var?',
    contactSubtitle: 'Bize ulaşın, size yardımcı olalım.',
  },
};

const all: Record<LandingLang, MarketingStrings> = { sv, en, ar, fa, so, tr };

export function getMarketingStrings(lang: string): MarketingStrings {
  return all[lang as LandingLang] ?? sv;
}

export const MARKETING_VALUE_ICONS = ['people', 'heart', 'locate'] as const;
export const MARKETING_FACT_ICONS = ['book', 'time', 'ribbon'] as const;
export const MARKETING_TERMS_ICONS = [
  'person-circle',
  'book',
  'chatbubbles',
  'card',
  'information-circle',
  'refresh',
] as const;
export const MARKETING_PRIVACY_ICONS = [
  'folder-open',
  'construct',
  'share-social',
  'shield-checkmark',
  'key',
  'refresh',
] as const;
