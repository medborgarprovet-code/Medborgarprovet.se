// Ported from Svenska Institutet+ src/contexts/LanguageContext.tsx (translations data).
/* eslint-disable */
export const legacyTranslations: Record<string, any> = {
  sv: {
    // Header
    header: {
      studyMaterial: "Studiematerial",
      about: "Om medborgarskapsprovet", 
      legalAdvice: "Juridisk rådgivning",
      forum: "Forum",
      myPages: "Mina sidor",
      login: "Logga in / Registrera",
      logout: "Logga ut"
    },
    
    // Hero Section
    hero: {
      badge: "Din väg mot ett godkänt medborgarskapsprov",
      title: "Din väg mot",
      titleHighlight: "ett godkänt Medborgarskapsprov",
      subtitle: "Komplett studiematerial, juridisk rådgivning och community, support för medborgarskapsprovet- på ditt språk",
      startStudying: "Börja studera gratis",
      learnMore: "Läs mer",
      multiLanguageSupport: "Flerspråkigt stöd",
      multiLanguageDesc: "Material på svenska, arabiska, engelska, somaliska och persiska",
      legalAdviceTitle: "Juridisk rådgivning",
      legalAdviceDesc: "Få professionell hjälp med dina migrationsfrågor", 
      communityForum: "Community Forum",
      communityForumDesc: "Diskutera och lär dig tillsammans med andra",
      stats: {
        languages: "Språk tillgängliga",
        questions: "Quiz-frågor",
        everywhere: "Tillgänglig överallt",
        legalSupport: "Juridiskt stöd"
      }
    },
    
    // Pricing Section
    pricing: {
      title: "Välj din plan",
      subtitle: "Få tillgång till det bästa studiematerialet för medborgarskapsprovet",
      popular: "Populärast",
      plans: {
        free: {
          name: "Gratisversion",
          price: "0",
          period: "kr/månad", 
          description: "Kom igång med grundläggande funktioner",
          features: [
            "3 quiz per vecka",
            "Grundläggande studiematerial", 
            "Begränsat forum-deltagande",
            "Email-support"
          ],
          buttonText: "Börja gratis"
        },
        premium: {
          name: "Premium",
          price: "149",
          period: "kr/månad",
          description: "Full tillgång till alla funktioner",
          features: [
            "Obegränsade quiz",
            "Komplett studiematerial",
            "Fullständig juridisk rådgivning",
            "Obegränsat forum-deltagande", 
            "Personlig studieplan",
            "Prioriterad support",
            "Offline-innehåll",
            "Certifikat efter genomfört prov"
          ],
          buttonText: "Välj Premium"
        },
        yearly: {
          name: "3-månaderspaket",
          price: "399", 
          period: "kr/3 månader",
          description: "Bästa värdet - spara 11%",
          monthlyEquivalent: "Motsvarar 133 kr/månad",
          features: [
            "Alla Premium-funktioner",
            "Spara 11% jämfört med månadsbetalning",
            "Exklusivt innehåll",
            "1-på-1 studierådgivning"
          ],
          buttonText: "Välj 3-månaderspaket"
        }
      }
    },
    
    // Legal Advice Section
    legalAdvice: {
      title: "Juridisk rådgivning",
      subtitle: "Få professionell juridisk rådgivning om migration och medborgarskap på ditt språk",
      formTitle: "Ställ din juridiska fråga", 
      formDesc: "Våra jurister svarar inom 24 timmar på ditt valda språk",
      questionLabel: "Din fråga",
      questionPlaceholder: "Beskriv din situation eller ställ din fråga om migration, medborgarskap eller relaterade juridiska ämnen...",
      emailLabel: "E-post",
      emailPlaceholder: "din.epost@exempel.se",
      phoneLabel: "Mobilnummer",
      phonePlaceholder: "070-123 45 67",
      contactMethodLabel: "Hur vill du bli kontaktad för svar?",
      contactEmail: "E-post",
      contactPhone: "Telefonsamtal",
      languageLabel: "Önskat språk för svar",
      languagePlaceholder: "Välj språk",
      submitButton: "Skicka fråga",
      submittingButton: "Skickar fråga...",
      successTitle: "Fråga skickad!",
      successDesc: "Vi återkommer med svar inom 24 timmar.",
      validation: {
        questionRequired: "Frågan måste vara minst 10 tecken lång.",
        emailInvalid: "Ange en giltig e-postadress.",
        phoneRequired: "Ange ett giltigt telefonnummer.",
        contactMethodRequired: "Välj hur du vill bli kontaktad.",
        languageRequired: "Välj ett språk."
      }
    },

    // Welcome Page
    welcome: {
      title: "Välkommen!",
      subtitle: "Du är nu inloggad och kan börja använda alla funktioner.",
      profile: "Din profil",
      profileDesc: "Information om ditt konto",
      memberSince: "Medlem sedan:",
      startTest: "Starta provet", 
      startTestDesc: "Öva på medborgarskapsprovet med våra frågor",
      startPracticing: "Börja öva",
      forumTitle: "Forum",
      forumDesc: "Diskutera med andra som förbereder sig",
      goToForum: "Gå till forum",
      subscription: "Ditt abonnemang",
      subscriptionDesc: "Hantera ditt abonnemang och faktureringsdetaljer",
      currentPlan: "Nuvarande plan:",
      nextBilling: "Nästa fakturering:",
      includedFeatures: "Inkluderade funktioner:",
      upgradeButton: "Uppgradera till Premium",
      changePlan: "Ändra plan",
      manageBilling: "Hantera fakturering",
      aboutTest: "Om medborgarskapsprovet",
      aboutTestDesc: "Läs mer om provet och hur du förbereder dig",
      readMore: "Läs mer",
      subscriptionTypes: {
        free: "Gratis",
        basic: "Basic", 
        premium: "Premium"
      },
      premiumFeatures: [
        "Tillgång till alla frågor",
        "Obegränsade provtest",
        "Detaljerad statistik", 
        "Prioriterad support"
      ]
    },

    // History Periods Page
    historyPeriods: {
      title: "Svensk historia",
      subtitle: "Välj en tidsperiod att studera",
      back: "Tillbaka",
      selectEpoch: "Välj denna epok",
      progress: "Framsteg",
      available: "tillgänglig",
      locked: "Låst",
      upgradeRequired: "Uppgradera för att låsa upp detta innehåll",
      totalParts: "delar totalt",
      parts: "delar",
      free: "Gratis",
      periods: {
        "prehistoric-early": {
          title: "Förhistoria och tidiga epoker",
          topics: [
            {
              title: "Istid och stenålder",
              description: "De första fynden av mänskligt liv i Sverige är upp till 13 000 år gamla och härstammar från jägare och samlare som invandrade efter att isen dragit sig tillbaka."
            },
            {
              title: "Brons- och järnåldern",
              description: "Dessa perioder kännetecknas av utvecklingen av metallurgi och jordbruk, samt ökat kulturellt utbyte."
            },
            {
              title: "Vikingatiden", 
              description: "Kännetecknande för denna tid är vikingarnas resor och handel i Europa, vilket bidrog till en bredare kulturell spridning och påverkan."
            }
          ]
        },
        "medieval-empire": {
          title: "Medeltiden till stormaktstiden",
          topics: [
            {
              title: "Formandet av riket",
              description: "Under medeltiden (ca 1050–1300) samlades olika landskap och styresformer för att gradvis forma ett enat Sverige."
            },
            {
              title: "Stormaktstiden",
              description: "Sverige växte till en stormakt i Europa under 1500- och 1600-talen, med expansion och krigföring som viktiga händelser."
            }
          ]
        },
        "modern-era": {
          title: "Nya Tiden till modern tid", 
          topics: [
            {
              title: "Frihetstiden och Gustavianska tiden",
              description: "Dessa perioder präglades av en maktkamp mellan kungen och riksdagen, där riksdagen emellanåt hade mer makt."
            },
            {
              title: "1800-talet",
              description: "En tid av stor politisk och social förändring med industrialisering, befolkningsökning och en ökad användning av naturresurser som skog och järn."
            },
            {
              title: "Modern tid",
              description: "Utvecklingen mot ett modernt samhälle innebar politiska reformer, som införandet av ett starkt parlamentariskt system, och en ökad internationell roll för Sverige."
            }
          ]
        }
      }
    },
    // Democracy Topics Page
    democracyTopics: {
      title: "Demokrati och rättigheter",
      subtitle: "Välj ett kapitel att studera",
      back: "Tillbaka",
      locked: "Låst",
      upgradeRequired: "Uppgradera för att låsa upp detta innehåll",
      parts: "delar",
      free: "Gratis",
      topics: {
        "demokrati": { title: "Demokrati", description: "Vad demokrati innebär, dess principer och hur det fungerar i praktiken." },
        "sveriges-statsskick": { title: "Sveriges statsskick", description: "Hur Sverige styrs, statschefens roll och den parlamentariska demokratin." },
        "riksdagen": { title: "Riksdagen", description: "Riksdagens uppgifter, hur lagar stiftas och hur den folkvalda församlingen arbetar." },
        "regeringen": { title: "Regeringen", description: "Regeringens roll, hur den bildas och dess ansvarsområden." },
        "kommuner-regioner": { title: "Kommuner och regioner", description: "Hur kommuner och regioner styrs och vilka tjänster de ansvarar för." },
        "val-i-sverige": { title: "Val i Sverige", description: "Hur valsystemet fungerar, rösträtt och de olika valen som hålls." },
        "grundlagar": { title: "Grundlagar", description: "Sveriges fyra grundlagar och deras betydelse för demokratin." },
        "manskliga-rattigheter": { title: "Mänskliga rättigheter", description: "De universella mänskliga rättigheterna och deras betydelse." },
        "fri-rattigheter": { title: "Fri- och rättigheter i Sverige", description: "De grundläggande fri- och rättigheter som skyddas i svensk lag." },
        "skyldigheter": { title: "Skyldigheter i Sverige", description: "De skyldigheter och ansvar som medborgare och invånare har." },
        "diskriminering-likabehandling": { title: "Diskriminering och likabehandling", description: "Diskrimineringslagen, likabehandling och allas lika värde." },
        "rattssystemet": { title: "Rättssystemet", description: "Hur det svenska rättssystemet fungerar med domstolar, polis och åklagare." },
        "minoriteter-i-sverige": { title: "Minoriteter i Sverige", description: "Nationella minoriteter, minoritetsspråk och deras rättigheter i Sverige." }
      }
    },

    // Geography Topics Page
    geographyTopics: {
      title: "Geografi",
      subtitle: "Välj ett kapitel att studera",
      back: "Tillbaka",
      locked: "Låst",
      upgradeRequired: "Uppgradera för att låsa upp detta innehåll",
      parts: "delar",
      free: "Gratis",
      topics: {
        "geografi": { title: "Geografi", description: "Sveriges geografiska förutsättningar, klimat och naturresurser." },
        "sverige-i-varlden": { title: "Sverige i världen", description: "Sveriges roll internationellt, EU-medlemskap och globala samarbeten." },
        "sveriges-landskap": { title: "Sveriges landskap", description: "De 25 landskapen, deras historia, kultur och särdrag." },
        "sveriges-lan": { title: "Sveriges län", description: "De 21 länen, deras funktion och hur de skiljer sig från landskapen." },
        "natur-i-sverige": { title: "Natur i Sverige", description: "Sveriges naturtyper, nationalparker och biologisk mångfald." },
        "sveriges-klimat": { title: "Sveriges klimat", description: "Klimatzoner, årstider och hur klimatet varierar i olika delar av landet." },
        "sveriges-naturresurser": { title: "Sveriges naturresurser", description: "Skog, malm, vattenkraft och andra viktiga naturresurser." },
        "sveriges-floder": { title: "Sveriges floder", description: "De stora älvarna och floderna, deras betydelse för landet." },
        "sveriges-befolkning": { title: "Sveriges befolkning", description: "Befolkningsfördelning, urbanisering och demografiska trender." }
      }
    },

    // Society Topics Page
    societyTopicsPage: {
      title: "Samhälle och politik",
      subtitle: "Välj ett kapitel att studera",
      back: "Tillbaka",
      locked: "Låst",
      upgradeRequired: "Uppgradera för att låsa upp",
      parts: "delar",
      free: "Gratis",
      readBefore: {
        badge: "Viktigt",
        title: "Så fungerar kapitlet",
        cta: "Börja läsa",
        readingTime: "~5 min läsning",
        intro: "Introduktion",
        paragraphs: [
          "Det här kapitlet är uppdelat i flera mindre delar för att göra det lättare att läsa, förstå och komma ihåg informationen.",
          "Du börjar med att läsa en del av kapitlet. Efter varje del finns ett quiz med frågor om det du precis har läst. Quizet hjälper dig att träna på viktiga fakta och förbereda dig inför medborgarskapsprovet.",
          "När du har gjort quizet kan du gå vidare till nästa del av kapitlet.",
          "I slutet av hela kapitlet finns också ett större slutquiz med frågor från alla delar. Slutquizet fungerar som ett mini-prov och hjälper dig att repetera allt du har lärt dig i kapitlet.",
          "Försök att läsa i lugn och ro och gör quizet efter varje del. Repetition hjälper dig att minnas bättre och känna dig tryggare inför provet."
        ]
      },
      topics: {
        "landet-sverige": { title: "Landet Sverige", description: "Geografi, befolkning och grundläggande fakta om Sverige.", subtopics: ["Geografi, klimat och natur", "Sveriges indelning och befolkning", "Naturresurser", "Klimatförändringar"] },
        "demokratiska-systemet": { title: "Sveriges demokratiska system", description: "Demokratins grunder, principer och hur den fungerar i Sverige." },
        "sa-styrs-sverige": { title: "Så här styrs Sverige", description: "Riksdag, regering, kommuner och regioner – maktfördelningen i Sverige." },
        "politiska-val-partier": { title: "Politiska val och partier", description: "Allmänna val, valsystemet och de politiska partierna i Sverige." },
        "lag-och-ratt": { title: "Lag och rätt", description: "Det svenska rättssystemet, domstolar, polis och dina rättigheter." },
        "mediernas-roll": { title: "Mediernas roll", description: "Mediernas funktion i demokratin, yttrandefrihet och källkritik." },
        "manskliga-rattigheter": { title: "Mänskliga rättigheter", description: "Grundläggande mänskliga rättigheter, jämlikhet och diskrimineringsskydd." },
        "arbetsmarknad-privatekonomi": { title: "Arbetsmarknad och privatekonomi", description: "Arbetsliv, rättigheter, skatter och privatekonomi i Sverige." },
        "valfardssamhallet": { title: "Välfärdssamhället", description: "Den svenska välfärdsstaten, socialförsäkringar och gemensamma tjänster." },
        "moderna-historia": { title: "Sveriges moderna historia", description: "Viktiga händelser och samhällsutveckling under 1900- och 2000-talet." },
        "sverige-omvarlden": { title: "Sverige och omvärlden", description: "Sveriges internationella roll, EU och utrikespolitik." },
        "sekular-mangreligios": { title: "En sekulär stat och ett mångreligiöst land", description: "Religionsfrihet, sekularism och religiös mångfald i Sverige." },
        "traditioner-hogtider": { title: "Traditioner och högtider", description: "Viktiga traditioner, högtider och firanden i Sverige." }
      }
    },

    // Culture Topics Page
    cultureTopicsPage: {
      title: "Kultur och traditioner",
      subtitle: "Välj ett kapitel att studera",
      back: "Tillbaka",
      locked: "Låst",
      upgradeRequired: "Uppgradera för att låsa upp",
      parts: "delar",
      free: "Gratis",
      topics: {
        "kultur-traditioner": { title: "Kultur och traditioner", description: "Svenska traditioner, högtider och kulturella värderingar i Sverige." },
        "svenska-hogtider": { title: "Svenska högtider", description: "Jul, påsk, midsommar, nationaldagen och andra viktiga högtider." },
        "svenska-traditioner": { title: "Svenska traditioner", description: "Valborg, Lucia, kräftskiva, fettisdagen och andra traditioner." },
        "svenska-varderingar": { title: "Svenska värderingar", description: "Jämställdhet, respekt, individens frihet och barns rättigheter." },
        "religion-i-sverige": { title: "Religion i Sverige", description: "Religionsfrihet, olika religioner i Sverige och Svenska kyrkan." },
        "mat-och-kultur": { title: "Mat och kultur", description: "Svensk mat, fika och traditionell matkultur." },
        "traditioner-i-vardagen": { title: "Traditioner i vardagen", description: "Fika, punktlighet och kö-kultur." },
        "familj-sociala-normer": { title: "Familj och sociala normer", description: "Barnuppfostran, jämställdhet i familjen och självständighet." },
        "hogtider-under-aret": { title: "Högtider i Sverige under året", description: "Högtider och firanden under vår, sommar, höst och vinter." },
        "fritid-foreningsliv": { title: "Fritid och föreningsliv", description: "Föreningar, idrott och friluftsliv i Sverige." }
      }
    },

    // About Page  
    about: {
      title: "Om medborgarskapsprovet",
      subtitle: "Allt du behöver veta om det svenska medborgarskapsprovet - från ansökan till examination",
      whatIsTest: "Vad är medborgarskapsprovet?",
      whatIsTestDesc1: "Medborgarskapsprovet är ett kunskapstest som du måste genomgå för att bli svensk medborgare. Provet testar dina kunskaper om Sverige - vårt samhälle, vår historia och våra demokratiska värderingar.",
      whatIsTestDesc2: "Provet infördes 2024 och är obligatoriskt för alla som ansöker om svenskt medborgarskap och är mellan 18-65 år gamla vid ansökningstillfället.",
      testStructure: "Provets uppbyggnad",
      numberOfQuestions: "Antal frågor",
      questionsDesc: "Flervalstest med 4 svarsalternativ per fråga",
      time: "Tid", 
      timeDesc: "Mer än tillräckligt för att svara på alla frågor",
      passingGrade: "Godkänt resultat",
      passingGradeDesc: "Du behöver svara rätt på minst 19 av 25 frågor",
      testCovers: "Vad provet täcker",
      societyToday: "Svenska samhället idag",
      societyTopics: [
        "Demokrati och politiska system",
        "Mänskliga rättigheter", 
        "Jämställdhet och mångfald",
        "Välfärdssystemet"
      ],
      historyCulture: "Svensk historia och kultur",
      historyTopics: [
        "Viktiga historiska händelser",
        "Kulturella traditioner",
        "Geografi och natur",
        "Samiska kultur och rättigheter"
      ],
      practicalInfo: "Praktisk information",
      booking: "Bokning av provtillfälle",
      bookingDesc1: "Efter att du lämnat in din medborgarskapsansökan får du en kallelse till provet. Du kan sedan boka tid på en av Migrationsverkets testcentra.",
      bookingDesc2: "Provet genomförs på svenska, arabiska, engelska, somaliska eller persiska.",
      failedTest: "Vad händer om du inte blir godkänd?",
      failedTestDesc1: "Om du inte når godkänt resultat kan du göra om provet. Det finns ingen gräns för hur många gånger du kan försöka.",
      failedTestDesc2: "Du får vänta minst 4 veckor innan du kan boka ett nytt provtillfälle.",
      startPreparation: "Börja din förberedelse idag",
      startPreparationDesc: "Använd vårt studiematerial och testa dina kunskaper med våra quiz för att vara väl förberedd inför medborgarskapsprovet.",
      startStudying: "Börja studera",
      testKnowledge: "Testa dina kunskaper"
    },
    
    // SubjectSelection
    chooseSubject: "Välj ämne att öva på",
    back: "Tillbaka",
    whichSubject: "Vilket ämne vill du öva på?",
    freeUserDesc: "Prova gratis med 3 övningar per ämne. Registrera dig för fler frågor!",
    premiumUserDesc: "Du har tillgång till alla premium frågor",
    standardUserDesc: "Du har tillgång till alla standard frågor",
    questionsAvailable: "frågor tillgängliga",
    freeExercises: "gratis övningar",
    premiumAccess: "Premium tillgång",
    startPractice: "Börja öva",
    tipsTitle: "Tips för bästa resultat",
    tipsDesc: "Börja med de ämnen du känner dig minst säker på. Varje ämne innehåller frågor som hjälper dig förbereda dig för det riktiga medborgarskapsprovet.",
    
    // Subjects
    subjects: {
      history: {
        title: "Svensk historia",
        description: "Lär dig om Sveriges historia från vikingatiden till modern tid"
      },
      society: {
        title: "Samhälle och politik", 
        description: "Svenska politiska systemet, myndigheter och samhällsstruktur"
      },
      culture: {
        title: "Kultur och traditioner",
        description: "Svenska traditioner, högtider och kulturella värderingar"
      },
      geography: {
        title: "Geografi",
        description: "Sveriges geografi, landskap, städer och regioner"
      },
      democracy: {
        title: "Demokrati och rättigheter",
        description: "Demokratiska principer och mänskliga rättigheter i Sverige"
      },
      mixed: {
        title: "Blandat innehåll",
        description: "Slumpmässiga frågor från alla ämnesområden"
      }
    }
  },
  en: {
    // Header
    header: {
      studyMaterial: "Study Material",
      about: "About the Citizenship Test", 
      legalAdvice: "Legal Advice",
      forum: "Forum",
      myPages: "My Pages",
      login: "Login / Register",
      logout: "Logout"
    },
    
    // Hero Section
    hero: {
      badge: "Your path to Swedish citizenship",
      title: "Your path to",
      titleHighlight: "Swedish citizenship",
      subtitle: "Complete study material, legal advice and community support for the citizenship test - in your language",
      startStudying: "Start studying for free",
      learnMore: "Learn more",
      multiLanguageSupport: "Multi-language support",
      multiLanguageDesc: "Materials in Swedish, Arabic, English, Somali and Persian",
      legalAdviceTitle: "Legal advice",
      legalAdviceDesc: "Get professional help with your immigration questions", 
      communityForum: "Community Forum",
      communityForumDesc: "Discuss and learn together with others",
      stats: {
        languages: "Languages available",
        questions: "Quiz questions",
        everywhere: "Available everywhere",
        legalSupport: "Legal support"
      }
    },
    
    // Pricing Section
    pricing: {
      title: "Choose your plan",
      subtitle: "Get access to the best study material for the citizenship test",
      popular: "Most Popular",
      plans: {
        free: {
          name: "Free Version",
          price: "0",
          period: "kr/month", 
          description: "Get started with basic features",
          features: [
            "3 quizzes per week",
            "Basic study material", 
            "Limited forum participation",
            "Email support"
          ],
          buttonText: "Start for free"
        },
        premium: {
          name: "Premium",
          price: "149",
          period: "kr/month",
          description: "Full access to all features",
          features: [
            "Unlimited quizzes",
            "Complete study material",
            "Full legal advice",
            "Unlimited forum participation", 
            "Personal study plan",
            "Priority support",
            "Offline content",
            "Certificate after completed test"
          ],
          buttonText: "Choose Premium"
        },
        yearly: {
          name: "3-month package",
          price: "399", 
          period: "kr/3 months",
          description: "Best value - save 11%",
          monthlyEquivalent: "Equivalent to 133 kr/month",
          features: [
            "All Premium features",
            "Save 11% compared to monthly",
            "Exclusive content",
            "1-on-1 study counseling"
          ],
          buttonText: "Choose 3-month package"
        }
      }
    },
    
    // Legal Advice Section
    legalAdvice: {
      title: "Legal Advice",
      subtitle: "Get professional legal advice on immigration and citizenship in your language",
      formTitle: "Ask your legal question", 
      formDesc: "Our lawyers respond within 24 hours in your chosen language",
      questionLabel: "Your question",
      questionPlaceholder: "Describe your situation or ask your question about immigration, citizenship or related legal topics...",
      emailLabel: "Email",
      emailPlaceholder: "your.email@example.com",
      phoneLabel: "Mobile number",
      phonePlaceholder: "+46 70-123 45 67",
      contactMethodLabel: "How would you like to be contacted for response?",
      contactEmail: "Email",
      contactPhone: "Phone call",
      languageLabel: "Preferred language for response",
      languagePlaceholder: "Choose language",
      submitButton: "Send question",
      submittingButton: "Sending question...",
      successTitle: "Question sent!",
      successDesc: "We will get back to you within 24 hours.",
      validation: {
        questionRequired: "Question must be at least 10 characters long.",
        emailInvalid: "Please enter a valid email address.",
        phoneRequired: "Please enter a valid phone number.",
        contactMethodRequired: "Choose how you want to be contacted.",
        languageRequired: "Choose a language."
      }
    },

    // Welcome Page
    welcome: {
      title: "Welcome!",
      subtitle: "You are now logged in and can start using all features.",
      profile: "Your profile",
      profileDesc: "Information about your account",
      memberSince: "Member since:",
      startTest: "Start the test", 
      startTestDesc: "Practice the citizenship test with our questions",
      startPracticing: "Start practicing",
      forumTitle: "Forum",
      forumDesc: "Discuss with others who are preparing",
      goToForum: "Go to forum",
      subscription: "Your subscription",
      subscriptionDesc: "Manage your subscription and billing details",
      currentPlan: "Current plan:",
      nextBilling: "Next billing:",
      includedFeatures: "Included features:",
      upgradeButton: "Upgrade to Premium",
      changePlan: "Change plan",
      manageBilling: "Manage billing",
      aboutTest: "About the citizenship test",
      aboutTestDesc: "Read more about the test and how to prepare",
      readMore: "Read more",
      subscriptionTypes: {
        free: "Free",
        basic: "Basic", 
        premium: "Premium"
      },
      premiumFeatures: [
        "Access to all questions",
        "Unlimited practice tests",
        "Detailed statistics", 
        "Priority support"
      ]
    },

    // History Periods Page
    historyPeriods: {
      title: "Swedish History",
      subtitle: "Choose a time period to study",
      back: "Back",
      selectEpoch: "Select this epoch",
      progress: "Progress",
      available: "available",
      locked: "Locked",
      upgradeRequired: "Upgrade to unlock this content",
      totalParts: "parts total",
      parts: "parts",
      free: "Free",
      periods: {
        "prehistoric-early": {
          title: "Prehistory and early epochs",
          topics: [
            {
              title: "Ice Age and Stone Age",
              description: "The first findings of human life in Sweden are up to 13,000 years old and originate from hunters and gatherers who immigrated after the ice retreated."
            },
            {
              title: "Bronze and Iron Age",
              description: "These periods are characterized by the development of metallurgy and agriculture, as well as increased cultural exchange."
            },
            {
              title: "Viking Age", 
              description: "Characteristic of this time are the Vikings' travels and trade in Europe, which contributed to a broader cultural spread and influence."
            }
          ]
        },
        "medieval-empire": {
          title: "Medieval to Great Power period",
          topics: [
            {
              title: "Formation of the realm",
              description: "During the medieval period (ca 1050–1300) various provinces and forms of government were gathered to gradually form a united Sweden."
            },
            {
              title: "Great Power period",
              description: "Sweden grew into a great power in Europe during the 1500s and 1600s, with expansion and warfare as important events."
            }
          ]
        },
        "modern-era": {
          title: "New Time to modern times", 
          topics: [
            {
              title: "Age of Liberty and Gustavian era",
              description: "These periods were characterized by a power struggle between the king and parliament, where parliament sometimes had more power."
            },
            {
              title: "19th century",
              description: "A time of great political and social change with industrialization, population growth and increased use of natural resources like forest and iron."
            },
            {
              title: "Modern times",
              description: "Development towards a modern society involved political reforms, such as the introduction of a strong parliamentary system, and an increased international role for Sweden."
            }
          ]
        }
      }
    },
    democracyTopics: {
      title: "Democracy and Rights",
      subtitle: "Choose a chapter to study",
      back: "Back",
      locked: "Locked",
      upgradeRequired: "Upgrade to unlock this content",
      parts: "parts",
      free: "Free",
      topics: {
        "demokrati": { title: "Democracy", description: "What democracy means, its principles and how it works in practice." },
        "sveriges-statsskick": { title: "Sweden's form of government", description: "How Sweden is governed, the role of the head of state and parliamentary democracy." },
        "riksdagen": { title: "The Riksdag", description: "The tasks of the Riksdag, how laws are enacted and how the elected assembly works." },
        "regeringen": { title: "The Government", description: "The role of the government, how it is formed and its areas of responsibility." },
        "kommuner-regioner": { title: "Municipalities and regions", description: "How municipalities and regions are governed and what services they are responsible for." },
        "val-i-sverige": { title: "Elections in Sweden", description: "How the electoral system works, voting rights and the different elections held." },
        "grundlagar": { title: "Fundamental laws", description: "Sweden's four fundamental laws and their importance for democracy." },
        "manskliga-rattigheter": { title: "Human rights", description: "Universal human rights and their significance." },
        "fri-rattigheter": { title: "Freedoms and rights in Sweden", description: "The fundamental freedoms and rights protected by Swedish law." },
        "skyldigheter": { title: "Obligations in Sweden", description: "The obligations and responsibilities of citizens and residents." },
        "diskriminering-likabehandling": { title: "Discrimination and equal treatment", description: "The Discrimination Act, equal treatment and equal value of all people." },
        "rattssystemet": { title: "The legal system", description: "How the Swedish legal system works with courts, police and prosecutors." },
        "minoriteter-i-sverige": { title: "Minorities in Sweden", description: "National minorities, minority languages and their rights in Sweden." }
      }
    },
    geographyTopics: {
      title: "Geography",
      subtitle: "Choose a chapter to study",
      back: "Back",
      locked: "Locked",
      upgradeRequired: "Upgrade to unlock this content",
      parts: "parts",
      free: "Free",
      topics: {
        "geografi": { title: "Geography", description: "Sweden's geographical conditions, climate and natural resources." },
        "sverige-i-varlden": { title: "Sweden in the world", description: "Sweden's international role, EU membership and global cooperation." },
        "sveriges-landskap": { title: "Sweden's provinces", description: "The 25 provinces, their history, culture and characteristics." },
        "sveriges-lan": { title: "Sweden's counties", description: "The 21 counties, their function and how they differ from provinces." },
        "natur-i-sverige": { title: "Nature in Sweden", description: "Sweden's nature types, national parks and biodiversity." },
        "sveriges-klimat": { title: "Sweden's climate", description: "Climate zones, seasons and how the climate varies across the country." },
        "sveriges-naturresurser": { title: "Sweden's natural resources", description: "Forest, ore, hydropower and other important natural resources." },
        "sveriges-floder": { title: "Sweden's rivers", description: "The major rivers and their importance for the country." },
        "sveriges-befolkning": { title: "Sweden's population", description: "Population distribution, urbanization and demographic trends." }
      }
    },
    societyTopicsPage: {
      title: "Society and politics",
      subtitle: "Choose a chapter to study",
      back: "Back",
      locked: "Locked",
      upgradeRequired: "Upgrade to unlock",
      parts: "parts",
      free: "Free",
      readBefore: {
        badge: "Important",
        title: "How the chapter works",
        cta: "Start reading",
        readingTime: "~5 min read",
        intro: "Introduction",
        paragraphs: [
          "This chapter is divided into several smaller parts to make it easier to read, understand and remember the information.",
          "You start by reading one part of the chapter. After each part there is a quiz with questions about what you just read. The quiz helps you practice key facts and prepare for the citizenship test.",
          "Once you have completed the quiz, you can move on to the next part of the chapter.",
          "At the end of the entire chapter there is also a larger final quiz with questions from all the parts. The final quiz works like a mini test and helps you review everything you have learned in the chapter.",
          "Try to read calmly and take the quiz after each part. Repetition helps you remember better and feel more confident before the test."
        ]
      },
      topics: {
        "landet-sverige": { title: "The country of Sweden", description: "Geography, population and basic facts about Sweden.", subtopics: ["Geography, climate and nature", "Sweden's divisions and population", "Natural resources", "Climate change"] },
        "demokratiska-systemet": { title: "Sweden's democratic system", description: "The foundations and principles of democracy and how it works in Sweden." },
        "sa-styrs-sverige": { title: "How Sweden is governed", description: "Parliament, government, municipalities and regions – the distribution of power." },
        "politiska-val-partier": { title: "Political elections and parties", description: "General elections, the electoral system and the political parties of Sweden." },
        "lag-och-ratt": { title: "Law and order", description: "The Swedish legal system, courts, police and your rights." },
        "mediernas-roll": { title: "The role of the media", description: "The function of media in democracy, freedom of expression and source criticism." },
        "manskliga-rattigheter": { title: "Human rights", description: "Fundamental human rights, equality and protection from discrimination." },
        "arbetsmarknad-privatekonomi": { title: "Labour market and personal finance", description: "Working life, rights, taxes and personal economy in Sweden." },
        "valfardssamhallet": { title: "The welfare society", description: "The Swedish welfare state, social insurance and shared services." },
        "moderna-historia": { title: "Sweden's modern history", description: "Important events and societal developments in the 20th and 21st centuries." },
        "sverige-omvarlden": { title: "Sweden and the world", description: "Sweden's international role, the EU and foreign policy." },
        "sekular-mangreligios": { title: "A secular state and a multi-religious country", description: "Religious freedom, secularism and religious diversity in Sweden." },
        "traditioner-hogtider": { title: "Traditions and holidays", description: "Important traditions, holidays and celebrations in Sweden." }
      }
    },

    cultureTopicsPage: {
      title: "Culture and traditions",
      subtitle: "Choose a chapter to study",
      back: "Back", locked: "Locked", upgradeRequired: "Upgrade to unlock", parts: "parts", free: "Free",
      topics: {
        "kultur-traditioner": { title: "Culture and traditions", description: "Swedish traditions, holidays and cultural values." },
        "svenska-hogtider": { title: "Swedish holidays", description: "Christmas, Easter, Midsummer, National Day and other important holidays." },
        "svenska-traditioner": { title: "Swedish traditions", description: "Walpurgis Night, Lucia, crayfish party, Fat Tuesday and other traditions." },
        "svenska-varderingar": { title: "Swedish values", description: "Gender equality, respect, individual freedom and children's rights." },
        "religion-i-sverige": { title: "Religion in Sweden", description: "Freedom of religion, different religions and the Church of Sweden." },
        "mat-och-kultur": { title: "Food and culture", description: "Swedish food, fika and traditional food culture." },
        "traditioner-i-vardagen": { title: "Everyday traditions", description: "Fika, punctuality and queuing culture." },
        "familj-sociala-normer": { title: "Family and social norms", description: "Parenting, gender equality in the family and independence." },
        "hogtider-under-aret": { title: "Holidays throughout the year", description: "Holidays and celebrations during spring, summer, autumn and winter." },
        "fritid-foreningsliv": { title: "Leisure and associations", description: "Associations, sports and outdoor life in Sweden." }
      }
    },

    // About Page  
    about: {
      title: "About the citizenship test",
      subtitle: "Everything you need to know about the Swedish citizenship test - from application to examination",
      whatIsTest: "What is the citizenship test?",
      whatIsTestDesc1: "The citizenship test is a knowledge test that you must complete to become a Swedish citizen. The test examines your knowledge of Sweden - our society, our history and our democratic values.",
      whatIsTestDesc2: "The test was introduced in 2024 and is mandatory for all who apply for Swedish citizenship and are between 18-65 years old at the time of application.",
      testStructure: "Test structure",
      numberOfQuestions: "Number of questions",
      questionsDesc: "Multiple choice test with 4 answer options per question",
      time: "Time", 
      timeDesc: "More than enough to answer all questions",
      passingGrade: "Passing grade",
      passingGradeDesc: "You need to answer correctly on at least 19 of 25 questions",
      testCovers: "What the test covers",
      societyToday: "Swedish society today",
      societyTopics: [
        "Democracy and political systems",
        "Human rights", 
        "Gender equality and diversity",
        "Welfare system"
      ],
      historyCulture: "Swedish history and culture",
      historyTopics: [
        "Important historical events",
        "Cultural traditions",
        "Geography and nature",
        "Sami culture and rights"
      ],
      practicalInfo: "Practical information",
      booking: "Booking test appointment",
      bookingDesc1: "After you have submitted your citizenship application, you will receive a summons to the test. You can then book a time at one of the Migration Agency's test centers.",
      bookingDesc2: "The test is conducted in Swedish, Arabic, English, Somali or Persian.",
      failedTest: "What happens if you don't pass?",
      failedTestDesc1: "If you don't achieve a passing grade, you can retake the test. There is no limit to how many times you can try.",
      failedTestDesc2: "You must wait at least 4 weeks before you can book a new test appointment.",
      startPreparation: "Start your preparation today",
      startPreparationDesc: "Use our study material and test your knowledge with our quizzes to be well prepared for the citizenship test.",
      startStudying: "Start studying",
      testKnowledge: "Test your knowledge"
    },
    
    // SubjectSelection
    chooseSubject: "Choose Subject to Practice",
    back: "Back",
    whichSubject: "Which subject do you want to practice?",
    freeUserDesc: "Try free with 3 exercises per subject. Register for more questions!",
    premiumUserDesc: "You have access to all premium questions",
    standardUserDesc: "You have access to all standard questions", 
    questionsAvailable: "questions available",
    freeExercises: "free exercises",
    premiumAccess: "Premium access",
    startPractice: "Start practicing",
    tipsTitle: "Tips for best results",
    tipsDesc: "Start with the subjects you feel least confident about. Each subject contains questions that help you prepare for the real citizenship test.",
    
    // Subjects
    subjects: {
      history: {
        title: "Swedish History",
        description: "Learn about Sweden's history from the Viking Age to modern times"
      },
      society: {
        title: "Society and Politics",
        description: "Swedish political system, authorities and social structure"
      },
      culture: {
        title: "Culture and Traditions",
        description: "Swedish traditions, holidays and cultural values"
      },
      geography: {
        title: "Geography", 
        description: "Sweden's geography, landscapes, cities and regions"
      },
      democracy: {
        title: "Democracy and Rights",
        description: "Democratic principles and human rights in Sweden"
      },
      mixed: {
        title: "Mixed Content",
        description: "Random questions from all subject areas"
      }
    }
  },
  ar: {
    // Header
    header: {
      studyMaterial: "المواد الدراسية",
      about: "حول اختبار المواطنة", 
      legalAdvice: "الاستشارة القانونية",
      forum: "المنتدى",
      myPages: "صفحاتي",
      login: "تسجيل الدخول / التسجيل",
      logout: "تسجيل الخروج"
    },
    
    // Hero Section
    hero: {
      badge: "طريقك إلى الجنسية السويدية",
      title: "طريقك إلى",
      titleHighlight: "الجنسية السويدية",
      subtitle: "مواد دراسية كاملة، استشارة قانونية ودعم المجتمع لاختبار المواطنة - بلغتك",
      startStudying: "ابدأ الدراسة مجاناً",
      learnMore: "اعرف المزيد",
      multiLanguageSupport: "دعم متعدد اللغات",
      multiLanguageDesc: "مواد باللغة السويدية والعربية والإنجليزية والصومالية والفارسية",
      legalAdviceTitle: "الاستشارة القانونية",
      legalAdviceDesc: "احصل على مساعدة مهنية في أسئلة الهجرة الخاصة بك", 
      communityForum: "منتدى المجتمع",
      communityForumDesc: "ناقش وتعلم مع الآخرين",
      stats: {
        languages: "لغات متاحة",
        questions: "أسئلة اختبار",
        everywhere: "متاح في كل مكان",
        legalSupport: "دعم قانوني"
      }
    },
    
    // Pricing Section
    pricing: {
      title: "اختر خطتك",
      subtitle: "احصل على أفضل مواد دراسية لاختبار المواطنة",
      popular: "الأكثر شعبية",
      plans: {
        free: {
          name: "النسخة المجانية",
          price: "0",
          period: "كرونة/شهر", 
          description: "ابدأ بالميزات الأساسية",
          features: [
            "3 اختبارات في الأسبوع",
            "مواد دراسية أساسية", 
            "مشاركة محدودة في المنتدى",
            "دعم البريد الإلكتروني"
          ],
          buttonText: "ابدأ مجاناً"
        },
        premium: {
          name: "بريميوم",
          price: "149",
          period: "كرونة/شهر",
          description: "وصول كامل لجميع الميزات",
          features: [
            "اختبارات غير محدودة",
            "مواد دراسية كاملة",
            "استشارة قانونية شاملة",
            "مشاركة غير محدودة في المنتدى", 
            "خطة دراسية شخصية",
            "دعم بأولوية",
            "محتوى بدون إنترنت",
            "شهادة بعد إتمام الاختبار"
          ],
          buttonText: "اختر بريميوم"
        },
        yearly: {
          name: "باقة 3 أشهر",
          price: "399", 
          period: "كرونة/3 أشهر",
          description: "أفضل قيمة - وفر 11%",
          monthlyEquivalent: "يعادل 133 كرونة/شهر",
          features: [
            "جميع ميزات بريميوم",
            "وفر 11% مقارنة بالدفع الشهري",
            "محتوى حصري",
            "استشارة دراسية فردية"
          ],
          buttonText: "اختر باقة 3 أشهر"
        }
      }
    },
    
    // Legal Advice Section
    legalAdvice: {
      title: "الاستشارة القانونية",
      subtitle: "احصل على استشارة قانونية مهنية حول الهجرة والجنسية بلغتك",
      formTitle: "اطرح سؤالك القانوني", 
      formDesc: "محامونا يجيبون خلال 24 ساعة باللغة التي تختارها",
      questionLabel: "سؤالك",
      questionPlaceholder: "صف حالتك أو اطرح سؤالك حول الهجرة أو الجنسية أو المواضيع القانونية ذات الصلة...",
      emailLabel: "البريد الإلكتروني",
      emailPlaceholder: "your.email@example.com",
      phoneLabel: "رقم الهاتف المحمول",
      phonePlaceholder: "+46 70-123 45 67",
      contactMethodLabel: "كيف تريد أن نتواصل معك للرد؟",
      contactEmail: "البريد الإلكتروني",
      contactPhone: "مكالمة هاتفية",
      languageLabel: "اللغة المفضلة للرد",
      languagePlaceholder: "اختر اللغة",
      submitButton: "أرسل السؤال",
      submittingButton: "جارٍ الإرسال...",
      successTitle: "تم إرسال السؤال!",
      successDesc: "سنعود إليك خلال 24 ساعة.",
      validation: {
        questionRequired: "يجب أن يكون السؤال 10 أحرف على الأقل.",
        emailInvalid: "يرجى إدخال عنوان بريد إلكتروني صحيح.",
        phoneRequired: "يرجى إدخال رقم هاتف صحيح.",
        contactMethodRequired: "اختر كيف تريد أن نتواصل معك.",
        languageRequired: "اختر لغة."
      }
    },

    // Welcome Page
    welcome: {
      title: "مرحباً!",
      subtitle: "لقد قمت بتسجيل الدخول الآن ويمكنك البدء في استخدام جميع الميزات.",
      profile: "ملفك الشخصي",
      profileDesc: "معلومات عن حسابك",
      memberSince: "عضو منذ:",
      startTest: "ابدأ الاختبار", 
      startTestDesc: "تدرب على اختبار المواطنة مع أسئلتنا",
      startPracticing: "ابدأ التدريب",
      forumTitle: "المنتدى",
      forumDesc: "ناقش مع آخرين يستعدون",
      goToForum: "اذهب إلى المنتدى",
      subscription: "اشتراكك",
      subscriptionDesc: "إدارة اشتراكك وتفاصيل الفوترة",
      currentPlan: "الخطة الحالية:",
      nextBilling: "الفاتورة التالية:",
      includedFeatures: "الميزات المشمولة:",
      upgradeButton: "ترقية إلى بريميوم",
      changePlan: "تغيير الخطة",
      manageBilling: "إدارة الفوترة",
      aboutTest: "حول اختبار المواطنة",
      aboutTestDesc: "اقرأ المزيد عن الاختبار وكيفية التحضير",
      readMore: "اقرأ المزيد",
      subscriptionTypes: {
        free: "مجاني",
        basic: "أساسي", 
        premium: "بريميوم"
      },
      premiumFeatures: [
        "الوصول لجميع الأسئلة",
        "اختبارات تدريب غير محدودة",
        "إحصائيات مفصلة", 
        "دعم بأولوية"
      ]
    },

    // History Periods Page
    historyPeriods: {
      title: "التاريخ السويدي",
      subtitle: "اختر فترة زمنية للدراسة",
      back: "العودة",
      selectEpoch: "اختر هذا العصر",
      progress: "التقدم",
      available: "متاح",
      locked: "مقفل",
      upgradeRequired: "ترقية لفتح هذا المحتوى",
      totalParts: "أجزاء إجمالي",
      parts: "أجزاء",
      free: "مجاني",
      periods: {
        "prehistoric-early": {
          title: "ما قبل التاريخ والعصور المبكرة",
          topics: [
            {
              title: "العصر الجليدي والعصر الحجري",
              description: "أقدم الاكتشافات للحياة البشرية في السويد تبلغ 13000 عام وتنتمي للصيادين والجامعين الذين هاجروا بعد انحسار الجليد."
            },
            {
              title: "العصر البرونزي والحديدي",
              description: "تتميز هذه الفترات بتطوير علم المعادن والزراعة، بالإضافة إلى زيادة التبادل الثقافي."
            },
            {
              title: "عصر الفايكنغ", 
              description: "يتميز هذا الوقت برحلات الفايكنغ وتجارتهم في أوروبا، مما ساهم في انتشار وتأثير ثقافي أوسع."
            }
          ]
        },
        "medieval-empire": {
          title: "العصور الوسطى إلى عصر القوة العظمى",
          topics: [
            {
              title: "تشكيل المملكة",
              description: "خلال العصور الوسطى (حوالي 1050-1300) تم جمع مختلف الأقاليم وأشكال الحكم لتشكيل السويد الموحدة تدريجياً."
            },
            {
              title: "عصر القوة العظمى",
              description: "نمت السويد لتصبح قوة عظمى في أوروبا خلال القرنين السادس عشر والسابع عشر، مع التوسع والحروب كأحداث مهمة."
            }
          ]
        },
        "modern-era": {
          title: "العصر الحديث إلى الوقت المعاصر", 
          topics: [
            {
              title: "عصر الحرية والعصر الغوستافي",
              description: "تميزت هذه الفترات بصراع على السلطة بين الملك والبرلمان، حيث كان للبرلمان أحياناً سلطة أكبر."
            },
            {
              title: "القرن التاسع عشر",
              description: "فترة من التغيير السياسي والاجتماعي الكبير مع التصنيع ونمو السكان وزيادة استخدام الموارد الطبيعية مثل الغابات والحديد."
            },
            {
              title: "العصر الحديث",
              description: "شمل التطوير نحو مجتمع حديث إصلاحات سياسية، مثل إدخال نظام برلماني قوي، ودور دولي متزايد للسويد."
            }
          ]
        }
      }
    },
    democracyTopics: {
      title: "الديمقراطية والحقوق",
      subtitle: "اختر فصلاً للدراسة",
      back: "العودة",
      locked: "مقفل",
      upgradeRequired: "ترقية لفتح هذا المحتوى",
      parts: "أجزاء",
      free: "مجاني",
      topics: {
        "demokrati": { title: "الديمقراطية", description: "ما تعنيه الديمقراطية ومبادئها وكيف تعمل في الممارسة." },
        "sveriges-statsskick": { title: "نظام الحكم في السويد", description: "كيف تُحكم السويد ودور رئيس الدولة والديمقراطية البرلمانية." },
        "riksdagen": { title: "البرلمان", description: "مهام البرلمان وكيف تُسن القوانين وكيف تعمل الجمعية المنتخبة." },
        "regeringen": { title: "الحكومة", description: "دور الحكومة وكيف تُشكل ومجالات مسؤوليتها." },
        "kommuner-regioner": { title: "البلديات والأقاليم", description: "كيف تُحكم البلديات والأقاليم وما الخدمات المسؤولة عنها." },
        "val-i-sverige": { title: "الانتخابات في السويد", description: "كيف يعمل النظام الانتخابي وحق التصويت والانتخابات المختلفة." },
        "grundlagar": { title: "القوانين الأساسية", description: "القوانين الأساسية الأربعة في السويد وأهميتها للديمقراطية." },
        "manskliga-rattigheter": { title: "حقوق الإنسان", description: "حقوق الإنسان العالمية وأهميتها." },
        "fri-rattigheter": { title: "الحريات والحقوق في السويد", description: "الحريات والحقوق الأساسية المحمية بموجب القانون السويدي." },
        "skyldigheter": { title: "الواجبات في السويد", description: "واجبات ومسؤوليات المواطنين والمقيمين." },
        "diskriminering-likabehandling": { title: "التمييز والمساواة في المعاملة", description: "قانون التمييز والمساواة في المعاملة والقيمة المتساوية لجميع الناس." },
        "rattssystemet": { title: "النظام القضائي", description: "كيف يعمل النظام القضائي السويدي مع المحاكم والشرطة والمدعين العامين." },
        "minoriteter-i-sverige": { title: "الأقليات في السويد", description: "الأقليات الوطنية ولغات الأقليات وحقوقها في السويد." }
      }
    },
    geographyTopics: {
      title: "الجغرافيا",
      subtitle: "اختر فصلاً للدراسة",
      back: "العودة",
      locked: "مقفل",
      upgradeRequired: "ترقية لفتح هذا المحتوى",
      parts: "أجزاء",
      free: "مجاني",
      topics: {
        "geografi": { title: "الجغرافيا", description: "الظروف الجغرافية للسويد والمناخ والموارد الطبيعية." },
        "sverige-i-varlden": { title: "السويد في العالم", description: "دور السويد الدولي وعضوية الاتحاد الأوروبي والتعاون العالمي." },
        "sveriges-landskap": { title: "مقاطعات السويد", description: "المقاطعات الـ25 وتاريخها وثقافتها وخصائصها." },
        "sveriges-lan": { title: "محافظات السويد", description: "المحافظات الـ21 ووظيفتها وكيف تختلف عن المقاطعات." },
        "natur-i-sverige": { title: "الطبيعة في السويد", description: "أنواع الطبيعة في السويد والحدائق الوطنية والتنوع البيولوجي." },
        "sveriges-klimat": { title: "مناخ السويد", description: "المناطق المناخية والفصول وكيف يختلف المناخ في أنحاء البلاد." },
        "sveriges-naturresurser": { title: "الموارد الطبيعية للسويد", description: "الغابات والمعادن والطاقة المائية وغيرها من الموارد الطبيعية." },
        "sveriges-floder": { title: "أنهار السويد", description: "الأنهار الكبرى وأهميتها للبلاد." },
        "sveriges-befolkning": { title: "سكان السويد", description: "توزيع السكان والتحضر والاتجاهات الديموغرافية." }
      }
    },
    societyTopicsPage: {
      title: "المجتمع والسياسة",
      subtitle: "اختر فصلاً للدراسة",
      back: "العودة",
      locked: "مقفل",
      upgradeRequired: "ترقية لفتح المحتوى",
      parts: "أجزاء",
      free: "مجاني",
      readBefore: {
        badge: "مهم",
        title: "كيف يعمل الفصل",
        cta: "ابدأ القراءة",
        readingTime: "~5 دقائق قراءة",
        intro: "مقدمة",
        paragraphs: [
          "هذا الفصل مقسم إلى عدة أجزاء أصغر لتسهيل قراءة المعلومات وفهمها وتذكرها.",
          "تبدأ بقراءة جزء من الفصل. بعد كل جزء يوجد اختبار بأسئلة حول ما قرأته للتو. يساعدك الاختبار على التدرب على الحقائق المهمة والاستعداد لاختبار الجنسية.",
          "بعد إكمال الاختبار، يمكنك الانتقال إلى الجزء التالي من الفصل.",
          "في نهاية الفصل بأكمله يوجد أيضاً اختبار نهائي أكبر يحتوي على أسئلة من جميع الأجزاء. يعمل الاختبار النهائي كاختبار مصغر ويساعدك على مراجعة كل ما تعلمته في الفصل.",
          "حاول أن تقرأ بهدوء وأن تجري الاختبار بعد كل جزء. التكرار يساعدك على التذكر بشكل أفضل والشعور بثقة أكبر قبل الاختبار."
        ]
      },
      topics: {
        "landet-sverige": { title: "بلد السويد", description: "الجغرافيا والسكان والحقائق الأساسية عن السويد.", subtopics: ["الجغرافيا والمناخ والطبيعة", "تقسيمات السويد والسكان", "الموارد الطبيعية", "التغير المناخي"] },
        "demokratiska-systemet": { title: "النظام الديمقراطي في السويد", description: "أسس الديمقراطية ومبادئها وكيف تعمل في السويد." },
        "sa-styrs-sverige": { title: "كيف تُحكم السويد", description: "البرلمان والحكومة والبلديات والمناطق وتوزيع السلطة." },
        "politiska-val-partier": { title: "الانتخابات والأحزاب السياسية", description: "الانتخابات العامة والنظام الانتخابي والأحزاب السياسية في السويد." },
        "lag-och-ratt": { title: "القانون والعدالة", description: "النظام القانوني السويدي والمحاكم والشرطة وحقوقك." },
        "mediernas-roll": { title: "دور الإعلام", description: "وظيفة الإعلام في الديمقراطية وحرية التعبير والنقد المصدري." },
        "manskliga-rattigheter": { title: "حقوق الإنسان", description: "حقوق الإنسان الأساسية والمساواة والحماية من التمييز." },
        "arbetsmarknad-privatekonomi": { title: "سوق العمل والاقتصاد الشخصي", description: "الحياة العملية والحقوق والضرائب والاقتصاد الشخصي في السويد." },
        "valfardssamhallet": { title: "مجتمع الرفاهية", description: "دولة الرفاهية السويدية والتأمينات الاجتماعية والخدمات العامة." },
        "moderna-historia": { title: "تاريخ السويد الحديث", description: "أحداث مهمة وتطورات اجتماعية في القرنين العشرين والحادي والعشرين." },
        "sverige-omvarlden": { title: "السويد والعالم", description: "دور السويد الدولي، والاتحاد الأوروبي، والسياسة الخارجية." },
        "sekular-mangreligios": { title: "دولة علمانية وبلد متعدد الأديان", description: "حرية الدين والعلمانية والتنوع الديني في السويد." },
        "traditioner-hogtider": { title: "التقاليد والأعياد", description: "التقاليد والأعياد والاحتفالات المهمة في السويد." }
      }
    },

    cultureTopicsPage: {
      title: "الثقافة والتقاليد",
      subtitle: "اختر فصلاً للدراسة",
      back: "العودة", locked: "مقفل", upgradeRequired: "ترقية لفتح المحتوى", parts: "أجزاء", free: "مجاني",
      topics: {
        "kultur-traditioner": { title: "الثقافة والتقاليد", description: "التقاليد السويدية والأعياد والقيم الثقافية." },
        "svenska-hogtider": { title: "الأعياد السويدية", description: "عيد الميلاد، عيد الفصح، منتصف الصيف واليوم الوطني." },
        "svenska-traditioner": { title: "التقاليد السويدية", description: "ليلة فالبورغ، لوسيا، حفلة جراد البحر وثلاثاء المرافع." },
        "svenska-varderingar": { title: "القيم السويدية", description: "المساواة بين الجنسين والاحترام وحرية الفرد وحقوق الأطفال." },
        "religion-i-sverige": { title: "الدين في السويد", description: "حرية الدين والأديان المختلفة والكنيسة السويدية." },
        "mat-och-kultur": { title: "الطعام والثقافة", description: "الطعام السويدي والفيكا وثقافة الطعام التقليدية." },
        "traditioner-i-vardagen": { title: "تقاليد الحياة اليومية", description: "الفيكا والالتزام بالمواعيد وثقافة الطابور." },
        "familj-sociala-normer": { title: "الأسرة والأعراف الاجتماعية", description: "تربية الأطفال والمساواة في الأسرة والاستقلالية." },
        "hogtider-under-aret": { title: "الأعياد على مدار السنة", description: "الأعياد والاحتفالات في الربيع والصيف والخريف والشتاء." },
        "fritid-foreningsliv": { title: "أوقات الفراغ والجمعيات", description: "الجمعيات والرياضة والحياة في الهواء الطلق." }
      }
    },

    // About Page  
    about: {
      title: "حول اختبار المواطنة",
      subtitle: "كل ما تحتاج معرفته عن اختبار المواطنة السويدي - من التقديم إلى الامتحان",
      whatIsTest: "ما هو اختبار المواطنة؟",
      whatIsTestDesc1: "اختبار المواطنة هو اختبار معرفة يجب أن تجتازه لتصبح مواطناً سويدياً. يختبر الاختبار معرفتك بالسويد - مجتمعنا وتاريخنا وقيمنا الديمقراطية.",
      whatIsTestDesc2: "تم إدخال الاختبار في 2024 وهو إلزامي لجميع المتقدمين للجنسية السويدية الذين تتراوح أعمارهم بين 18-65 عاماً وقت التقديم.",
      testStructure: "هيكل الاختبار",
      numberOfQuestions: "عدد الأسئلة",
      questionsDesc: "اختبار متعدد الخيارات مع 4 خيارات إجابة لكل سؤال",
      time: "الوقت", 
      timeDesc: "أكثر من كافٍ للإجابة على جميع الأسئلة",
      passingGrade: "درجة النجاح",
      passingGradeDesc: "تحتاج للإجابة بشكل صحيح على 19 من 25 سؤالاً على الأقل",
      testCovers: "ما يغطيه الاختبار",
      societyToday: "المجتمع السويدي اليوم",
      societyTopics: [
        "الديمقراطية والأنظمة السياسية",
        "حقوق الإنسان", 
        "المساواة بين الجنسين والتنوع",
        "نظام الرفاه"
      ],
      historyCulture: "التاريخ والثقافة السويدية",
      historyTopics: [
        "الأحداث التاريخية المهمة",
        "التقاليد الثقافية",
        "الجغرافيا والطبيعة",
        "الثقافة والحقوق السامية"
      ],
      practicalInfo: "المعلومات العملية",
      booking: "حجز موعد الاختبار",
      bookingDesc1: "بعد تقديم طلب الجنسية، ستتلقى استدعاء للاختبار. يمكنك بعدها حجز موعد في أحد مراكز اختبار هيئة الهجرة.",
      bookingDesc2: "يُجرى الاختبار باللغة السويدية أو العربية أو الإنجليزية أو الصومالية أو الفارسية.",
      failedTest: "ماذا يحدث إذا لم تنجح؟",
      failedTestDesc1: "إذا لم تحقق درجة النجاح، يمكنك إعادة الاختبار. لا يوجد حد لعدد المحاولات.",
      failedTestDesc2: "يجب انتظار 4 أسابيع على الأقل قبل حجز موعد اختبار جديد.",
      startPreparation: "ابدأ تحضيرك اليوم",
      startPreparationDesc: "استخدم مواد الدراسة واختبر معرفتك مع اختباراتنا لتكون مستعداً جيداً لاختبار المواطنة.",
      startStudying: "ابدأ الدراسة",
      testKnowledge: "اختبر معرفتك"
    },
    
    // SubjectSelection
    chooseSubject: "اختر المادة للممارسة",
    back: "العودة",
    whichSubject: "أي مادة تريد أن تمارس؟",
    freeUserDesc: "جرب مجاناً مع 3 تمارين لكل مادة. سجل للحصول على المزيد من الأسئلة!",
    premiumUserDesc: "لديك إمكانية الوصول إلى جميع الأسئلة المميزة",
    standardUserDesc: "لديك إمكانية الوصول إلى جميع الأسئلة العادية",
    questionsAvailable: "أسئلة متاحة",
    freeExercises: "تمارين مجانية", 
    premiumAccess: "وصول مميز",
    startPractice: "ابدأ الممارسة",
    tipsTitle: "نصائح لأفضل النتائج",
    tipsDesc: "ابدأ بالمواد التي تشعر بأنك أقل ثقة فيها. تحتوي كل مادة على أسئلة تساعدك في التحضير لاختبار المواطنة الحقيقي.",
    
    // Subjects
    subjects: {
      history: {
        title: "التاريخ السويدي",
        description: "تعلم عن تاريخ السويد من عصر الفايكنغ إلى العصر الحديث"
      },
      society: {
        title: "المجتمع والسياسة",
        description: "النظام السياسي السويدي والسلطات والهيكل الاجتماعي"
      },
      culture: {
        title: "الثقافة والتقاليد", 
        description: "التقاليد السويدية والأعياد والقيم الثقافية"
      },
      geography: {
        title: "الجغرافيا",
        description: "جغرافية السويد والمناظر الطبيعية والمدن والمناطق"
      },
      democracy: {
        title: "الديمقراطية والحقوق",
        description: "المبادئ الديمقراطية وحقوق الإنسان في السويد"
      },
      mixed: {
        title: "محتوى مختلط",
        description: "أسئلة عشوائية من جميع المواد"
      }
    }
  },
  es: {
    // Header
    header: {
      studyMaterial: "Material de Estudio",
      about: "Sobre el Examen de Ciudadanía", 
      legalAdvice: "Asesoría Legal",
      forum: "Foro",
      myPages: "Mis Páginas",
      login: "Iniciar Sesión / Registrarse",
      logout: "Cerrar Sesión"
    },
    
    // Hero Section
    hero: {
      badge: "Tu camino hacia la ciudadanía sueca",
      title: "Tu camino hacia",
      titleHighlight: "la ciudadanía sueca",
      subtitle: "Material de estudio completo, asesoría legal y apoyo comunitario para el examen de ciudadanía - en tu idioma",
      startStudying: "Comenzar a estudiar gratis",
      learnMore: "Saber más",
      multiLanguageSupport: "Soporte multiidioma",
      multiLanguageDesc: "Materiales en sueco, árabe, inglés, somalí y persa",
      legalAdviceTitle: "Asesoría legal",
      legalAdviceDesc: "Obtén ayuda profesional con tus preguntas de inmigración", 
      communityForum: "Foro Comunitario",
      communityForumDesc: "Discute y aprende junto con otros",
      stats: {
        languages: "Idiomas disponibles",
        questions: "Preguntas de quiz",
        everywhere: "Disponible en todas partes",
        legalSupport: "Soporte legal"
      }
    },
    
    // Pricing Section
    pricing: {
      title: "Elige tu plan",
      subtitle: "Accede al mejor material de estudio para el examen de ciudadanía",
      popular: "Más Popular",
      plans: {
        free: {
          name: "Versión Gratuita",
          price: "0",
          period: "kr/mes", 
          description: "Comienza con características básicas",
          features: [
            "3 cuestionarios por semana",
            "Material de estudio básico", 
            "Participación limitada en el foro",
            "Soporte por email"
          ],
          buttonText: "Comenzar gratis"
        },
        premium: {
          name: "Premium",
          price: "149",
          period: "kr/mes",
          description: "Acceso completo a todas las características",
          features: [
            "Cuestionarios ilimitados",
            "Material de estudio completo",
            "Asesoría legal completa",
            "Participación ilimitada en el foro", 
            "Plan de estudio personalizado",
            "Soporte prioritario",
            "Contenido sin conexión",
            "Certificado después del examen completado"
          ],
          buttonText: "Elegir Premium"
        },
        yearly: {
          name: "Paquete de 3 meses",
          price: "399", 
          period: "kr/3 meses",
          description: "Mejor valor - ahorra 11%",
          monthlyEquivalent: "Equivalente a 133 kr/mes",
          features: [
            "Todas las características Premium",
            "Ahorra 11% vs pago mensual",
            "Contenido exclusivo",
            "Asesoramiento de estudio 1-a-1", 
            "Garantía de aprobación o devolución del dinero"
          ],
          buttonText: "Elegir paquete de 3 meses"
        }
      }
    },
    
    // Legal Advice Section
    legalAdvice: {
      title: "Asesoría Legal",
      subtitle: "Obtén asesoría legal profesional sobre inmigración y ciudadanía en tu idioma",
      formTitle: "Haz tu pregunta legal", 
      formDesc: "Nuestros abogados responden dentro de 24 horas en tu idioma elegido",
      questionLabel: "Tu pregunta",
      questionPlaceholder: "Describe tu situación o haz tu pregunta sobre inmigración, ciudadanía o temas legales relacionados...",
      emailLabel: "Email",
      emailPlaceholder: "tu.email@ejemplo.com",
      phoneLabel: "Número de móvil",
      phonePlaceholder: "+46 70-123 45 67",
      contactMethodLabel: "¿Cómo te gustaría ser contactado para la respuesta?",
      contactEmail: "Email",
      contactPhone: "Llamada telefónica",
      languageLabel: "Idioma preferido para la respuesta",
      languagePlaceholder: "Elegir idioma",
      submitButton: "Enviar pregunta",
      submittingButton: "Enviando pregunta...",
      successTitle: "¡Pregunta enviada!",
      successDesc: "Te contactaremos dentro de 24 horas.",
      validation: {
        questionRequired: "La pregunta debe tener al menos 10 caracteres.",
        emailInvalid: "Por favor ingresa una dirección de email válida.",
        phoneRequired: "Por favor ingresa un número de teléfono válido.",
        contactMethodRequired: "Elige cómo quieres ser contactado.",
        languageRequired: "Elige un idioma."
      }
    },

    // Welcome Page
    welcome: {
      title: "¡Bienvenido!",
      subtitle: "Ahora has iniciado sesión y puedes comenzar a usar todas las características.",
      profile: "Tu perfil",
      profileDesc: "Información sobre tu cuenta",
      memberSince: "Miembro desde:",
      startTest: "Comenzar el examen", 
      startTestDesc: "Practica el examen de ciudadanía con nuestras preguntas",
      startPracticing: "Comenzar a practicar",
      forumTitle: "Foro",
      forumDesc: "Discute con otros que se están preparando",
      goToForum: "Ir al foro",
      subscription: "Tu suscripción",
      subscriptionDesc: "Gestiona tu suscripción y detalles de facturación",
      currentPlan: "Plan actual:",
      nextBilling: "Próxima facturación:",
      includedFeatures: "Características incluidas:",
      upgradeButton: "Actualizar a Premium",
      changePlan: "Cambiar plan",
      manageBilling: "Gestionar facturación",
      aboutTest: "Sobre el examen de ciudadanía",
      aboutTestDesc: "Lee más sobre el examen y cómo prepararte",
      readMore: "Leer más",
      subscriptionTypes: {
        free: "Gratuito",
        basic: "Básico", 
        premium: "Premium"
      },
      premiumFeatures: [
        "Acceso a todas las preguntas",
        "Exámenes de práctica ilimitados",
        "Estadísticas detalladas", 
        "Soporte prioritario"
      ]
    },

    // History Periods Page
    historyPeriods: {
      title: "Historia Sueca",
      subtitle: "Elige un período de tiempo para estudiar",
      back: "Atrás",
      selectEpoch: "Seleccionar esta época",
      progress: "Progreso",
      available: "disponible",
      locked: "Bloqueado",
      upgradeRequired: "Actualiza para desbloquear este contenido",
      totalParts: "partes en total",
      parts: "partes",
      free: "Gratuito",
      periods: {
        "prehistoric-early": {
          title: "Prehistoria y épocas tempranas",
          topics: [
            {
              title: "Era Glacial y Edad de Piedra",
              description: "Los primeros hallazgos de vida humana en Suecia tienen hasta 13,000 años y provienen de cazadores y recolectores que inmigraron después de que el hielo se retiró."
            },
            {
              title: "Edad de Bronce y Hierro",
              description: "Estos períodos se caracterizan por el desarrollo de la metalurgia y la agricultura, así como el aumento del intercambio cultural."
            },
            {
              title: "Era Vikinga", 
              description: "Característico de este tiempo son los viajes y comercio de los vikingos en Europa, lo que contribuyó a una difusión e influencia cultural más amplia."
            }
          ]
        },
        "medieval-empire": {
          title: "Medieval al período de gran potencia",
          topics: [
            {
              title: "Formación del reino",
              description: "Durante el período medieval (ca 1050–1300) se reunieron varias provincias y formas de gobierno para formar gradualmente una Suecia unida."
            },
            {
              title: "Período de gran potencia",
              description: "Suecia creció hasta convertirse en una gran potencia en Europa durante los siglos XVI y XVII, con expansión y guerra como eventos importantes."
            }
          ]
        },
        "modern-era": {
          title: "Tiempo Nuevo a tiempos modernos", 
          topics: [
            {
              title: "Era de la Libertad y era Gustaviana",
              description: "Estos períodos se caracterizaron por una lucha de poder entre el rey y el parlamento, donde el parlamento a veces tenía más poder."
            },
            {
              title: "Siglo XIX",
              description: "Un tiempo de gran cambio político y social con industrialización, crecimiento poblacional y mayor uso de recursos naturales como bosque y hierro."
            },
            {
              title: "Tiempos modernos",
              description: "El desarrollo hacia una sociedad moderna involucró reformas políticas, como la introducción de un sistema parlamentario fuerte, y un papel internacional creciente para Suecia."
            }
          ]
        }
      }
    },
    democracyTopics: {
      title: "Democracia y Derechos",
      subtitle: "Elige un capítulo para estudiar",
      back: "Atrás",
      locked: "Bloqueado",
      upgradeRequired: "Actualiza para desbloquear este contenido",
      parts: "partes",
      free: "Gratuito",
      topics: {
        "demokrati": { title: "Democracia", description: "Qué significa la democracia, sus principios y cómo funciona en la práctica." },
        "sveriges-statsskick": { title: "Forma de gobierno de Suecia", description: "Cómo se gobierna Suecia, el rol del jefe de estado y la democracia parlamentaria." },
        "riksdagen": { title: "El Riksdag", description: "Las tareas del parlamento, cómo se promulgan las leyes." },
        "regeringen": { title: "El Gobierno", description: "El rol del gobierno, cómo se forma y sus áreas de responsabilidad." },
        "kommuner-regioner": { title: "Municipios y regiones", description: "Cómo se gobiernan los municipios y regiones." },
        "val-i-sverige": { title: "Elecciones en Suecia", description: "Cómo funciona el sistema electoral y el derecho al voto." },
        "grundlagar": { title: "Leyes fundamentales", description: "Las cuatro leyes fundamentales de Suecia y su importancia para la democracia." },
        "manskliga-rattigheter": { title: "Derechos humanos", description: "Los derechos humanos universales y su importancia." },
        "fri-rattigheter": { title: "Libertades y derechos en Suecia", description: "Las libertades y derechos fundamentales protegidos por la ley sueca." },
        "skyldigheter": { title: "Obligaciones en Suecia", description: "Las obligaciones y responsabilidades de ciudadanos y residentes." },
        "diskriminering-likabehandling": { title: "Discriminación e igualdad de trato", description: "La Ley de Discriminación, igualdad de trato y valor igual de todas las personas." },
        "rattssystemet": { title: "El sistema legal", description: "Cómo funciona el sistema legal sueco con tribunales, policía y fiscales." },
        "minoriteter-i-sverige": { title: "Minorías en Suecia", description: "Minorías nacionales, lenguas minoritarias y sus derechos en Suecia." }
      }
    },
    geographyTopics: {
      title: "Geografía",
      subtitle: "Elige un capítulo para estudiar",
      back: "Atrás",
      locked: "Bloqueado",
      upgradeRequired: "Actualiza para desbloquear este contenido",
      parts: "partes",
      free: "Gratuito",
      topics: {
        "geografi": { title: "Geografía", description: "Condiciones geográficas de Suecia, clima y recursos naturales." },
        "sverige-i-varlden": { title: "Suecia en el mundo", description: "El rol internacional de Suecia, membresía de la UE y cooperación global." },
        "sveriges-landskap": { title: "Provincias de Suecia", description: "Las 25 provincias, su historia, cultura y características." },
        "sveriges-lan": { title: "Condados de Suecia", description: "Los 21 condados, su función y cómo difieren de las provincias." },
        "natur-i-sverige": { title: "Naturaleza en Suecia", description: "Tipos de naturaleza de Suecia, parques nacionales y biodiversidad." },
        "sveriges-klimat": { title: "Clima de Suecia", description: "Zonas climáticas, estaciones y variación climática en el país." },
        "sveriges-naturresurser": { title: "Recursos naturales de Suecia", description: "Bosque, minerales, energía hidráulica y otros recursos naturales." },
        "sveriges-floder": { title: "Ríos de Suecia", description: "Los grandes ríos y su importancia para el país." },
        "sveriges-befolkning": { title: "Población de Suecia", description: "Distribución de la población, urbanización y tendencias demográficas." }
      }
    },
    societyTopicsPage: {
      title: "Sociedad y política",
      subtitle: "Elige un capítulo para estudiar",
      back: "Atrás",
      locked: "Bloqueado",
      upgradeRequired: "Actualiza para desbloquear",
      parts: "partes",
      free: "Gratuito",
      readBefore: {
        badge: "Importante",
        title: "Cómo funciona el capítulo",
        cta: "Empezar a leer",
        readingTime: "~5 min de lectura",
        intro: "Introducción",
        paragraphs: [
          "Este capítulo está dividido en varias partes más pequeñas para que sea más fácil leer, entender y recordar la información.",
          "Empiezas leyendo una parte del capítulo. Después de cada parte hay un cuestionario con preguntas sobre lo que acabas de leer. El cuestionario te ayuda a practicar datos clave y prepararte para la prueba de ciudadanía.",
          "Cuando hayas completado el cuestionario, puedes pasar a la siguiente parte del capítulo.",
          "Al final de todo el capítulo también hay un cuestionario final más grande con preguntas de todas las partes. El cuestionario final funciona como un mini examen y te ayuda a repasar todo lo que has aprendido.",
          "Intenta leer con calma y hacer el cuestionario después de cada parte. La repetición te ayuda a recordar mejor y a sentirte más seguro antes de la prueba."
        ]
      },
      topics: {
        "landet-sverige": { title: "El país de Suecia", description: "Geografía, población y datos básicos sobre Suecia.", subtopics: ["Geografía, clima y naturaleza", "Divisiones y población de Suecia", "Recursos naturales", "Cambio climático"] },
        "demokratiska-systemet": { title: "El sistema democrático de Suecia", description: "Los fundamentos y principios de la democracia y cómo funciona en Suecia." },
        "sa-styrs-sverige": { title: "Cómo se gobierna Suecia", description: "Parlamento, gobierno, municipios y regiones – la distribución del poder." },
        "politiska-val-partier": { title: "Elecciones y partidos políticos", description: "Elecciones generales, sistema electoral y partidos políticos de Suecia." },
        "lag-och-ratt": { title: "Ley y orden", description: "El sistema judicial sueco, tribunales, policía y tus derechos." },
        "mediernas-roll": { title: "El papel de los medios", description: "La función de los medios en la democracia, libertad de expresión y crítica de fuentes." },
        "manskliga-rattigheter": { title: "Derechos humanos", description: "Derechos humanos fundamentales, igualdad y protección contra la discriminación." },
        "arbetsmarknad-privatekonomi": { title: "Mercado laboral y finanzas personales", description: "Vida laboral, derechos, impuestos y economía personal en Suecia." },
        "valfardssamhallet": { title: "La sociedad del bienestar", description: "El estado de bienestar sueco, los seguros sociales y los servicios comunes." },
        "moderna-historia": { title: "Historia moderna de Suecia", description: "Eventos importantes y desarrollos sociales en los siglos XX y XXI." },
        "sverige-omvarlden": { title: "Suecia y el mundo", description: "El papel internacional de Suecia, la UE y la política exterior." },
        "sekular-mangreligios": { title: "Un estado laico y un país multirreligioso", description: "Libertad de religión, laicidad y diversidad religiosa en Suecia." },
        "traditioner-hogtider": { title: "Tradiciones y festividades", description: "Tradiciones, festividades y celebraciones importantes en Suecia." }
      }
    },

    cultureTopicsPage: {
      title: "Cultura y tradiciones",
      subtitle: "Elige un capítulo para estudiar",
      back: "Atrás", locked: "Bloqueado", upgradeRequired: "Actualiza para desbloquear", parts: "partes", free: "Gratuito",
      topics: {
        "kultur-traditioner": { title: "Cultura y tradiciones", description: "Tradiciones suecas, fiestas y valores culturales." },
        "svenska-hogtider": { title: "Fiestas suecas", description: "Navidad, Pascua, Midsommar y el Día Nacional." },
        "svenska-traditioner": { title: "Tradiciones suecas", description: "Noche de Walpurgis, Lucía, fiesta de cangrejos y Martes de Carnaval." },
        "svenska-varderingar": { title: "Valores suecos", description: "Igualdad de género, respeto, libertad individual y derechos de los niños." },
        "religion-i-sverige": { title: "Religión en Suecia", description: "Libertad religiosa, diferentes religiones y la Iglesia de Suecia." },
        "mat-och-kultur": { title: "Comida y cultura", description: "Comida sueca, fika y cultura gastronómica tradicional." },
        "traditioner-i-vardagen": { title: "Tradiciones cotidianas", description: "Fika, puntualidad y cultura de hacer cola." },
        "familj-sociala-normer": { title: "Familia y normas sociales", description: "Crianza, igualdad en la familia e independencia." },
        "hogtider-under-aret": { title: "Fiestas durante el año", description: "Fiestas y celebraciones en primavera, verano, otoño e invierno." },
        "fritid-foreningsliv": { title: "Ocio y asociaciones", description: "Asociaciones, deportes y vida al aire libre." }
      }
    },

    // About Page  
    about: {
      title: "Sobre el examen de ciudadanía",
      subtitle: "Todo lo que necesitas saber sobre el examen de ciudadanía sueco - desde la aplicación hasta el examen",
      whatIsTest: "¿Qué es el examen de ciudadanía?",
      whatIsTestDesc1: "El examen de ciudadanía es una prueba de conocimiento que debes completar para convertirte en ciudadano sueco. El examen evalúa tu conocimiento sobre Suecia - nuestra sociedad, nuestra historia y nuestros valores democráticos.",
      whatIsTestDesc2: "El examen fue introducido en 2024 y es obligatorio para todos los que solicitan ciudadanía sueca y tienen entre 18-65 años al momento de la aplicación.",
      testStructure: "Estructura del examen",
      numberOfQuestions: "Número de preguntas",
      questionsDesc: "Examen de opción múltiple con 4 opciones de respuesta por pregunta",
      time: "Tiempo", 
      timeDesc: "Más que suficiente para responder todas las preguntas",
      passingGrade: "Calificación aprobatoria",
      passingGradeDesc: "Necesitas responder correctamente al menos 19 de 25 preguntas",
      testCovers: "Lo que cubre el examen",
      societyToday: "Sociedad sueca hoy",
      societyTopics: [
        "Democracia y sistemas políticos",
        "Derechos humanos", 
        "Igualdad de género y diversidad",
        "Sistema de bienestar"
      ],
      historyCulture: "Historia y cultura sueca",
      historyTopics: [
        "Eventos históricos importantes",
        "Tradiciones culturales",
        "Geografía y naturaleza",
        "Cultura y derechos Sami"
      ],
      practicalInfo: "Información práctica",
      booking: "Reservar cita para el examen",
      bookingDesc1: "Después de haber enviado tu aplicación de ciudadanía, recibirás una citación al examen. Luego puedes reservar un horario en uno de los centros de prueba de la Agencia de Migración.",
      bookingDesc2: "El examen se realiza en sueco, árabe, inglés, somalí o persa.",
      failedTest: "¿Qué pasa si no apruebas?",
      failedTestDesc1: "Si no alcanzas una calificación aprobatoria, puedes retomar el examen. No hay límite en cuántas veces puedes intentar.",
      failedTestDesc2: "Debes esperar al menos 4 semanas antes de poder reservar una nueva cita para el examen.",
      startPreparation: "Comienza tu preparación hoy",
      startPreparationDesc: "Usa nuestro material de estudio y prueba tu conocimiento con nuestros cuestionarios para estar bien preparado para el examen de ciudadanía.",
      startStudying: "Comenzar a estudiar",
      testKnowledge: "Probar tu conocimiento"
    },
    
    // SubjectSelection
    chooseSubject: "Elige Materia para Practicar",
    back: "Atrás",
    whichSubject: "¿Qué materia quieres practicar?",
    freeUserDesc: "Prueba gratis con 3 ejercicios por materia. ¡Regístrate para más preguntas!",
    premiumUserDesc: "Tienes acceso a todas las preguntas premium",
    standardUserDesc: "Tienes acceso a todas las preguntas estándar",
    questionsAvailable: "preguntas disponibles",
    freeExercises: "ejercicios gratuitos",
    premiumAccess: "Acceso premium",
    startPractice: "Comenzar a practicar",
    tipsTitle: "Consejos para mejores resultados",
    tipsDesc: "Comienza con las materias en las que te sientes menos seguro. Cada materia contiene preguntas que te ayudan a prepararte para el examen real de ciudadanía.",
    
    // Subjects
    subjects: {
      history: {
        title: "Historia Sueca",
        description: "Aprende sobre la historia de Suecia desde la Era Vikinga hasta los tiempos modernos"
      },
      society: {
        title: "Sociedad y Política",
        description: "Sistema político sueco, autoridades y estructura social"
      },
      culture: {
        title: "Cultura y Tradiciones",
        description: "Tradiciones suecas, festividades y valores culturales"
      },
      geography: {
        title: "Geografía",
        description: "Geografía de Suecia, paisajes, ciudades y regiones"
      },
      democracy: {
        title: "Democracia y Derechos",
        description: "Principios democráticos y derechos humanos en Suecia"
      },
      mixed: {
        title: "Contenido Mixto",
        description: "Preguntas aleatorias de todas las áreas temáticas"
      }
    }
  },
  so: {
    header: {
      studyMaterial: "Agabka Waxbarashada",
      about: "Ku saabsan Imtixaanka Muwaadinnimada",
      legalAdvice: "Talo Sharci",
      forum: "Madal",
      myPages: "Bogageyga",
      login: "Gal / Isdiiwaangeli",
      logout: "Ka bax"
    },
    hero: {
      badge: "Jidkaaga loo maro imtixaan muwaadinnimo oo la gudbay",
      title: "Jidkaaga loo maro",
      titleHighlight: "imtixaan muwaadinnimo oo la gudbay",
      subtitle: "Agab waxbarasho oo dhamaystiran, talo sharci iyo taageero bulsho oo loogu talagalay imtixaanka muwaadinnimada - luqaddaada",
      startStudying: "Bilow barashada lacag la'aan",
      learnMore: "Wax badan ka ogow",
      multiLanguageSupport: "Taageero luqado badan",
      multiLanguageDesc: "Agab ku qoran Iswiidhish, Carabi, Ingiriisi, Soomaali iyo Faarsi",
      legalAdviceTitle: "Talo sharci",
      legalAdviceDesc: "Hel caawimaad xirfadleh oo ku saabsan su'aalaha socdaalka",
      communityForum: "Madal Bulsho",
      communityForumDesc: "Ka wada hadal oo wada baro kuwa kale",
      stats: {
        languages: "Luqado la heli karo",
        questions: "Su'aalaha imtixaanka",
        everywhere: "Meel kasta oo la heli karo",
        legalSupport: "Taageero sharci"
      }
    },
    pricing: {
      title: "Dooro qorshahaaga",
      subtitle: "Hel agabka waxbarashada ugu fiican ee imtixaanka muwaadinnimada",
      popular: "Ugu caansan",
      plans: {
        free: {
          name: "Nooca Bilaashka ah",
          price: "0",
          period: "kr/bishii",
          description: "Ku bilow sifooyin aasaasi ah",
          features: ["3 imtixaan bishii", "Agab waxbarasho aasaasi ah", "Ka qayb qaadashada madasha oo xaddidan", "Taageero email"],
          buttonText: "Bilow bilaash"
        },
        premium: {
          name: "Premium",
          price: "149",
          period: "kr/bishii",
          description: "Gal buuxa oo dhan sifoyinka",
          features: ["Imtixaamo aan xaddidnayn", "Agab waxbarasho oo dhamaystiran", "Talo sharci oo buuxda", "Ka qayb qaadashada madasha oo aan xaddidnayn", "Qorshaha waxbarashada shakhsi ahaaneed", "Taageero mudnaanta leh", "Nuxurka offline", "Shahaado ka dib markii la dhammeeyo imtixaanka"],
          buttonText: "Dooro Premium"
        },
        yearly: {
          name: "Xirmada 3 bilood",
          price: "399",
          period: "kr/3 bilood",
          description: "Qiimaha ugu fiican - kaydi 11%",
          monthlyEquivalent: "Waxay u dhigantaa 133 kr/bilood",
          features: ["Dhammaan sifoyinka Premium", "Kaydi 11% marka la barbar dhigo bishan", "Nuxur gaar ah", "Talo waxbarasho 1-1"],
          buttonText: "Dooro xirmada 3 bilood"
        }
      }
    },
    legalAdvice: {
      title: "Talo Sharci",
      subtitle: "Hel talo sharci oo xirfadeed oo ku saabsan socdaalka iyo muwaadinnimada luqaddaada",
      formTitle: "Weydii su'aashaada sharciga ah",
      formDesc: "Qareenadeena waxay ka jawaabayaan 24 saacadood gudahood luqadda aad dooratay",
      questionLabel: "Su'aashaada",
      questionPlaceholder: "Sharax xaaladaada ama weydii su'aashaada...",
      emailLabel: "Email",
      emailPlaceholder: "emailkaaga@tusaale.com",
      phoneLabel: "Lambarka taleefanka",
      phonePlaceholder: "+46 70-123 45 67",
      contactMethodLabel: "Sidee rabtaa in lagaala soo xiriiro?",
      contactEmail: "Email",
      contactPhone: "Wicitaan telefoon",
      languageLabel: "Luqadda rabtid jawaabta",
      languagePlaceholder: "Dooro luqad",
      submitButton: "Dir su'aasha",
      submittingButton: "Waa la direyaa...",
      successTitle: "Su'aasha waa la diray!",
      successDesc: "Waxaan kugula soo laaban doonaa 24 saacadood gudahood.",
      validation: {
        questionRequired: "Su'aashu waa inay ka yar tahay 10 xaraf.",
        emailInvalid: "Fadlan geli cinwaan email sax ah.",
        phoneRequired: "Fadlan geli lambar taleefan sax ah.",
        contactMethodRequired: "Dooro sida aad rabto in lagaala soo xiriiro.",
        languageRequired: "Dooro luqad."
      }
    },
    welcome: {
      title: "Soo dhowow!",
      subtitle: "Waad soo gashay waxaadna bilaabi kartaa isticmaalka dhammaan sifoyinka.",
      profile: "Profilekaaga",
      profileDesc: "Macluumaadka akoonkaaga",
      memberSince: "Xubin tan iyo:",
      startTest: "Bilow imtixaanka",
      startTestDesc: "Ku baro imtixaanka muwaadinnimada su'aalahayaga",
      startPracticing: "Bilow tababarka",
      forumTitle: "Madal",
      forumDesc: "Kala hadal kuwa kale ee diyaargaroobaya",
      goToForum: "Aad madasha",
      subscription: "Rukunkaaga",
      subscriptionDesc: "Maamul rukunkaaga iyo faahfaahinaha biilka",
      currentPlan: "Qorshaha hadda:",
      nextBilling: "Biilka xiga:",
      includedFeatures: "Sifoyinka ku jira:",
      upgradeButton: "U kor u qaad Premium",
      changePlan: "Bedel qorshaha",
      manageBilling: "Maamul biilka",
      aboutTest: "Ku saabsan imtixaanka muwaadinnimada",
      aboutTestDesc: "Wax badan ka aqri imtixaanka iyo sida loo diyaargaro",
      readMore: "Wax badan ka aqri",
      subscriptionTypes: { free: "Bilaash", basic: "Aasaasi", premium: "Premium" },
      premiumFeatures: ["Gal dhammaan su'aalaha", "Imtixaamo tababar oo aan xaddidnayn", "Tirakoob faahfaahsan", "Taageero mudnaanta leh"]
    },
    historyPeriods: {
      title: "Taariikhda Iswiidhishka",
      subtitle: "Dooro wakhti xilli ah si aad u barato",
      back: "Dib u noqo",
      selectEpoch: "Dooro xiligan",
      progress: "Horumar",
      available: "la heli karo",
      locked: "Xidhan",
      upgradeRequired: "Kor u qaad si aad u furto nuxurkan",
      totalParts: "qaybo wadarta",
      parts: "qaybo",
      free: "Bilaash",
      periods: {
        "prehistoric-early": {
          title: "Taariikhda hore iyo xilliyadii hore",
          topics: [
            { title: "Xilliga Barafka iyo Da'da Dhagaxa", description: "Alaabtii ugu horreysay ee nolosha aadanaha ee Iswiidhan waxay gaartaa ilaa 13,000 sano waxayna ka soo jeedaan ugaadhsadayaal iyo ururiyayaal." },
            { title: "Da'da Bironiska iyo Birta", description: "Xilliyadaan waxaa lagu tilmaamay horumarinta biraha iyo beeraha." },
            { title: "Xilliga Vikings", description: "Waxaa loo yaqaan saffarradii Vikings iyo ganacsigoodii Yurub." }
          ]
        },
        "medieval-empire": {
          title: "Dhexe ilaa xilliga awoodda weyn",
          topics: [
            { title: "Samaynta boqortooyada", description: "Muddadii dhexe (1050-1300) waxaa la isku keenay gobolbo kala duwan." },
            { title: "Xilliga Awoodda Weyn", description: "Iswiidhan waxay noqotay awood weyn Yurub qarniyadii 16aad iyo 17aad." }
          ]
        },
        "modern-era": {
          title: "Wakhti Cusub ilaa wakhtiga casriga ah",
          topics: [
            { title: "Xilliga Xorriyadda", description: "Xilliyadaan waxaa lagu tilmaamay dagaal awood oo u dhexeeyay boqorka iyo baarlamaanka." },
            { title: "Qarnigii 19aad", description: "Wakhti isbeddel siyaasadeed iyo bulsho oo weyn." },
            { title: "Wakhtiga casriga ah", description: "Horumarinta bulshada casriga ah oo ay ku jiraan dib-u-habeynno siyaasadeed." }
          ]
        }
      }
    },
    democracyTopics: {
      title: "Dimuqraadiyada iyo Xuquuqda",
      subtitle: "Dooro cutub si aad u barato",
      back: "Dib u noqo",
      locked: "Xidhan",
      upgradeRequired: "Kor u qaad si aad u furto nuxurkan",
      parts: "qaybo",
      free: "Bilaash",
      topics: {
        "demokrati": { title: "Dimuqraadiyada", description: "Waxa dimuqraadiyadu tahay, mabaadi'deeda iyo sida ay u shaqayso." },
        "sveriges-statsskick": { title: "Nidaamka dawladda Iswiidhan", description: "Sida Iswiidhan loo maamuulo, doorka madaxweynaha iyo dimuqraadiyada baarlamaanka." },
        "riksdagen": { title: "Baarlamaanka", description: "Hawlaha baarlamaanka, sida sharciyadda loo sameeyo." },
        "regeringen": { title: "Xukuumadda", description: "Doorka xukuumadda, sida loo sameeyo iyo meelaha masuuliyaddeeda." },
        "kommuner-regioner": { title: "Degmooyinka iyo gobollada", description: "Sida degmooyinka iyo gobollada loo maamuulo." },
        "val-i-sverige": { title: "Doorashooyinka Iswiidhan", description: "Sida nidaamka doorashadu u shaqeeyo iyo xuquuqda codbixinta." },
        "grundlagar": { title: "Sharciyadda aasaasiga ah", description: "Afarta sharci ee aasaasiga ah ee Iswiidhan." },
        "manskliga-rattigheter": { title: "Xuquuqda aadanaha", description: "Xuquuqda aadanaha ee caalamiga ah." },
        "fri-rattigheter": { title: "Xorriyadaha iyo xuquuqda Iswiidhan", description: "Xorriyadaha iyo xuquuqda aasaasiga ah ee sharciga Iswiidhishka." },
        "skyldigheter": { title: "Waajibaadka Iswiidhan", description: "Waajibaadka iyo masuuliyadda muwaadiniinta iyo dadka deggan." },
        "diskriminering-likabehandling": { title: "Takoorka iyo sinnaanta", description: "Sharciga takoorka, sinnaanta iyo qiimaha isku midka ah ee dadka oo dhan." },
        "rattssystemet": { title: "Nidaamka sharciga", description: "Sida nidaamka sharciga Iswiidhishka u shaqeeyo." },
        "minoriteter-i-sverige": { title: "Laga tirada Iswiidhan", description: "Laga tirada qaranka, luqadaha laga tirada iyo xuquuqdooda." }
      }
    },
    geographyTopics: {
      title: "Juquraafiyada",
      subtitle: "Dooro cutub si aad u barato",
      back: "Dib u noqo",
      locked: "Xidhan",
      upgradeRequired: "Kor u qaad si aad u furto nuxurkan",
      parts: "qaybo",
      free: "Bilaash",
      topics: {
        "geografi": { title: "Juquraafiyada", description: "Xaaladaha juquraafiga ah ee Iswiidhan, cimilada iyo kheyraadka dabiiciga ah." },
        "sverige-i-varlden": { title: "Iswiidhan adduunka", description: "Doorka caalamiga ah ee Iswiidhan iyo xubinimada EU." },
        "sveriges-landskap": { title: "Gobollada Iswiidhan", description: "25-ka gobol, taariikhdooda iyo dhaqankooda." },
        "sveriges-lan": { title: "Degmooyinka Iswiidhan", description: "21-ka degmo, hawlgalkooda iyo sida ay uga duwan yihiin gobollada." },
        "natur-i-sverige": { title: "Dabiiciga Iswiidhan", description: "Noocyada dabiiciga ah ee Iswiidhan iyo beerta qaranka." },
        "sveriges-klimat": { title: "Cimilada Iswiidhan", description: "Aagagga cimilada, xilliyadda sannadka." },
        "sveriges-naturresurser": { title: "Kheyraadka dabiiciga ah", description: "Kaymaha, macdanta iyo tamarta biyaha." },
        "sveriges-floder": { title: "Webiyaasha Iswiidhan", description: "Webiyaasha waaweyn iyo muhiimaddooda." },
        "sveriges-befolkning": { title: "Dadka Iswiidhan", description: "Qaybinta dadka iyo isbeddelada tirada dadka." }
      }
    },
    societyTopicsPage: {
      title: "Bulshada iyo siyaasadda",
      subtitle: "Dooro cutub si aad u barato",
      back: "Dib u noqo",
      locked: "Xidhan",
      upgradeRequired: "Kor u qaad si aad u furto",
      parts: "qaybo",
      free: "Bilaash",
      readBefore: {
        badge: "Muhiim",
        title: "Sida cutubku u shaqeeyo",
        cta: "Bilow akhriska",
        readingTime: "~5 daqiiqo akhris",
        intro: "Hordhac",
        paragraphs: [
          "Cutubkani waxa loo qaybiyay dhowr qaybood oo yaryar si ay ugu fududaato akhriska, fahmidda iyo xusuusashada macluumaadka.",
          "Waxaad bilaabaysaa adigoo akhrinaya qayb cutubka ka mid ah. Qayb kasta kadib waxaa jira imtixaan kooban oo wax laga waydiinayo waxaad akhriday. Imtixaanku wuxuu kaa caawinayaa inaad ku tababarato xaqiiqooyinka muhiimka ah oo aad u diyaargaroowdo imtixaanka dhalashada.",
          "Marka aad dhamaystirto imtixaanka, waxaad u gudbi kartaa qaybta xigta ee cutubka.",
          "Dhamaadka cutubka oo dhan waxaa kaloo jira imtixaan dhammaystir ah oo weyn oo ka kooban su'aalo ka kala socda dhammaan qaybaha. Imtixaanka dhammaadka wuxuu u shaqeeyaa sidii imtixaan yar oo wuxuu kaa caawinayaa inaad dib u celiso wax kasta oo aad bartay.",
          "Isku day inaad si nabad ah u akhrido oo aad sameyso imtixaanka qayb kasta kadib. Soo celcelinta ayaa kaa caawinaysa inaad si fiican u xasuusato oo aad dareento kalsooni intaadan imtixaanka galin."
        ]
      },
      topics: {
        "landet-sverige": { title: "Dalka Iswiidhan", description: "Juqraafi, dadweynaha iyo xaqiiqooyinka aasaasiga ah ee Iswiidhan.", subtopics: ["Juqraafi, cimilo iyo dabeecad", "Qaybinta Iswiidhan iyo dadweynaha", "Kheyraadka dabiiciga ah", "Isbeddelka cimilada"] },
        "demokratiska-systemet": { title: "Nidaamka dimuqraadiyada Iswiidhan", description: "Aasaaska iyo mabaadiida dimuqraadiyada iyo sida ay u shaqeyso." },
        "sa-styrs-sverige": { title: "Sida Iswiidhan loo maamulo", description: "Baarlamaanka, dawladda, degmooyinka iyo gobollada – qaybinta awoodda." },
        "politiska-val-partier": { title: "Doorashooyinka iyo xisbiyada siyaasadda", description: "Doorashooyinka guud, nidaamka doorashada iyo xisbiyada siyaasadda." },
        "lag-och-ratt": { title: "Sharciga iyo cadaaladda", description: "Nidaamka sharciga Iswiidhan, maxkamadaha, booliska iyo xuquuqdaada." },
        "mediernas-roll": { title: "Doorka warbaahinta", description: "Shaqada warbaahinta dimuqraadiyada, xorriyatul hadalka iyo dhaleeceynta ilaha." },
        "manskliga-rattigheter": { title: "Xuquuqul insaanka", description: "Xuquuqda aasaasiga ah ee aadanaha, sinnaanta iyo ka ilaalinta takoorka." },
        "arbetsmarknad-privatekonomi": { title: "Suuqa shaqada iyo dhaqaalaha shakhsiga", description: "Nolosha shaqada, xuquuqda, canshuuraha iyo dhaqaalaha shakhsiga ee Iswiidhan." },
        "valfardssamhallet": { title: "Bulshada daryeelka", description: "Dawladda daryeelka Iswiidhan, caymiska bulshada iyo adeegyada guud." },
        "moderna-historia": { title: "Taariikhda casriga ah ee Iswiidhan", description: "Dhacdooyinka muhiimka ah iyo horumarka bulshada qarniyada 20-aad iyo 21-aad." },
        "sverige-omvarlden": { title: "Iswiidhan iyo caalamka", description: "Doorka caalamiga ah ee Iswiidhan, EU iyo siyaasadda dibadda." },
        "sekular-mangreligios": { title: "Dawlad cilmaani iyo dal diimo badan", description: "Xorriyatul diinta, cilmaaniyada iyo kala duwanaanta diinta Iswiidhan." },
        "traditioner-hogtider": { title: "Caadooyinka iyo ciidaha", description: "Caadooyinka, ciidaha iyo dabbaaldegyada muhiimka ah ee Iswiidhan." }
      }
    },
    cultureTopicsPage: {
      title: "Dhaqanka iyo caadooyinka",
      subtitle: "Dooro cutub si aad u barato",
      back: "Dib u noqo", locked: "Xidhan", upgradeRequired: "Kor u qaad si aad u furto", parts: "qaybo", free: "Bilaash",
      topics: {
        "kultur-traditioner": { title: "Dhaqanka iyo caadooyinka", description: "Caadooyinka Iswiidhishka, ciidaha iyo qiyamka dhaqanka." },
        "svenska-hogtider": { title: "Ciidaha Iswiidhishka", description: "Kirismaska, Ciidda, Midsommar iyo Maalinta Qaranka." },
        "svenska-traditioner": { title: "Caadooyinka Iswiidhishka", description: "Habeenkii Walpurgis, Lucia iyo caadooyin kale." },
        "svenska-varderingar": { title: "Qiyamka Iswiidhishka", description: "Sinnaanta jinsiga, ixtiraamka iyo xorriyada shakhsiga." },
        "religion-i-sverige": { title: "Diinta Iswiidhan", description: "Xorriyadda diinta iyo diimaha kala duwan." },
        "mat-och-kultur": { title: "Cuntada iyo dhaqanka", description: "Cuntada Iswiidhishka iyo fika." },
        "traditioner-i-vardagen": { title: "Caadooyinka maalinlaha", description: "Fika, daqiiqadnimada iyo dhaqanka safka." },
        "familj-sociala-normer": { title: "Qoyska iyo caadooyinka bulshada", description: "Korinta carruurta iyo sinnaanta qoyska." },
        "hogtider-under-aret": { title: "Ciidaha sannadka", description: "Ciidaha iyo dabaaldigyada xilliyadda kala duwan." },
        "fritid-foreningsliv": { title: "Firaaqada iyo ururo", description: "Ururada, ciyaaraha iyo nolosha bannaanka." }
      }
    },
    about: {
      title: "Ku saabsan imtixaanka muwaadinnimada",
      subtitle: "Wax kasta oo aad u baahan tahay inaad ka ogaato imtixaanka muwaadinnimada Iswiidhishka",
      whatIsTest: "Waa maxay imtixaanka muwaadinnimada?",
      whatIsTestDesc1: "Imtixaanka muwaadinnimada waa imtixaan aqoon ah oo aad u baahan tahay inaad dhammaystirto si aad muwaadin Iswiidhish u noqoto.",
      whatIsTestDesc2: "Imtixaanka waxaa la bilaabay 2024 waxaana waajib ku ah dhammaan codsadayaasha muwaadinnimada Iswiidhishka ee da'doodu u dhaxayso 18-65.",
      testStructure: "Qaab dhismeedka imtixaanka",
      numberOfQuestions: "Tirada su'aalaha",
      questionsDesc: "Imtixaan door ah oo leh 4 xulasho jawaab ah su'aal kasta",
      time: "Wakhti",
      timeDesc: "Ku filan in la ka jawaabo dhammaan su'aalaha",
      passingGrade: "Darajada gudbinta",
      passingGradeDesc: "Waxaad u baahan tahay inaad si sax ah uga jawaabto ugu yaraan 19 ka mid ah 25 su'aalood",
      testCovers: "Waxa imtixaanku daboolayo",
      societyToday: "Bulshada Iswiidhishka maanta",
      societyTopics: ["Dimuqraadiyad iyo nidaamyada siyaasadda", "Xuquuqda aadanaha", "Sinnaanta jinsiga iyo kala duwanaanta", "Nidaamka daryeelka"],
      historyCulture: "Taariikhda iyo dhaqanka Iswiidhishka",
      historyTopics: ["Dhacdooyinka taariikhiga ah ee muhiimka ah", "Dhaqamada dhaqaneed", "Juquraafiyada iyo dabiiciga", "Dhaqanka iyo xuquuqda Sami"],
      practicalInfo: "Macluumaad la taaban karo",
      booking: "Qabashada ballan imtixaan",
      bookingDesc1: "Ka dib markaad soo gudbiso codsigaaga muwaadinnimada, waxaad heli doontaa yeedhis imtixaanka.",
      bookingDesc2: "Imtixaanka waxaa lagu qaadaa Iswiidhish, Carabi, Ingiriisi, Soomaali ama Faarsi.",
      failedTest: "Maxaa dhacaya haddaadan gudbiin?",
      failedTestDesc1: "Haddaadan gaarin darajada gudbinta, waxaad dib u qaadan kartaa imtixaanka.",
      failedTestDesc2: "Waa inaad sugto ugu yaraan 4 toddobaad ka hor inta aanad qaban ballan cusub.",
      startPreparation: "Bilow diyaarsanaantaada maanta",
      startPreparationDesc: "Isticmaal agabkayaga waxbarashada oo tijaabi aqoontaada si aad u diyaar u noqoto imtixaanka.",
      startStudying: "Bilow barashada",
      testKnowledge: "Tijaabi aqoontaada"
    },
    chooseSubject: "Dooro Maaddada aad ku Tababaranayso",
    back: "Dib u noqo",
    whichSubject: "Maaddadee rabtaa inaad ku tababarato?",
    freeUserDesc: "Tijaabi bilaash 3 tababar maaddo kasta. Isdiiwaangeli si aad u hesho su'aalo badan!",
    premiumUserDesc: "Waxaad gal u leedahay dhammaan su'aalaha premium",
    standardUserDesc: "Waxaad gal u leedahay dhammaan su'aalaha caadiga ah",
    questionsAvailable: "su'aalo la heli karo",
    freeExercises: "tababaro bilaash ah",
    premiumAccess: "Gal Premium",
    startPractice: "Bilow tababarka",
    tipsTitle: "Talooyin natiijooyinka ugu wanaagsan",
    tipsDesc: "Ka bilow maadooyinka aad ugu kalsoonaanta yar tahay. Maaddo kasta waxay ka kooban tahay su'aalo ku caawiya diyaarinta imtixaanka muwaadinnimada dhabta ah.",
    subjects: {
      history: { title: "Taariikhda Iswiidhishka", description: "Ka baro taariikhda Iswiidhan laga bilaabo xilligii Vikings ilaa wakhtiga casriga ah" },
      society: { title: "Bulshada iyo Siyaasadda", description: "Nidaamka siyaasadda Iswiidhishka, maamulka iyo qaab dhismeedka bulshada" },
      culture: { title: "Dhaqanka iyo Dhaqamada", description: "Dhaqamada Iswiidhishka, ciidaha iyo qiyamka dhaqaneed" },
      geography: { title: "Juquraafiyada", description: "Juquraafiyada Iswiidhan, muuqaalada, magaalooyinka iyo gobollada" },
      democracy: { title: "Dimuqraadiyada iyo Xuquuqda", description: "Mabaadi'da dimuqraadiga iyo xuquuqda aadanaha ee Iswiidhan" },
      mixed: { title: "Nuxur isku dhafan", description: "Su'aalo aan kala sooc lahayn oo ka yimid dhammaan meelaha maaddada" }
    }
  },
  fa: {
    header: {
      studyMaterial: "مطالب آموزشی",
      about: "درباره آزمون شهروندی",
      legalAdvice: "مشاوره حقوقی",
      forum: "انجمن",
      myPages: "صفحات من",
      login: "ورود / ثبت‌نام",
      logout: "خروج"
    },
    hero: {
      badge: "مسیر شما به سوی قبولی در آزمون شهروندی",
      title: "مسیر شما به سوی",
      titleHighlight: "قبولی در آزمون شهروندی",
      subtitle: "مطالب آموزشی کامل، مشاوره حقوقی و حمایت جامعه برای آزمون شهروندی - به زبان شما",
      startStudying: "شروع مطالعه رایگان",
      learnMore: "بیشتر بدانید",
      multiLanguageSupport: "پشتیبانی چندزبانه",
      multiLanguageDesc: "مطالب به سوئدی، عربی، انگلیسی، سومالیایی و فارسی",
      legalAdviceTitle: "مشاوره حقوقی",
      legalAdviceDesc: "کمک حرفه‌ای برای سوالات مهاجرت شما",
      communityForum: "انجمن جامعه",
      communityForumDesc: "بحث و یادگیری همراه با دیگران",
      stats: {
        languages: "زبان‌های موجود",
        questions: "سوالات آزمون",
        everywhere: "در دسترس همه‌جا",
        legalSupport: "حمایت حقوقی"
      }
    },
    pricing: {
      title: "پلن خود را انتخاب کنید",
      subtitle: "دسترسی به بهترین مطالب آموزشی آزمون شهروندی",
      popular: "محبوب‌ترین",
      plans: {
        free: {
          name: "نسخه رایگان",
          price: "0",
          period: "کرون/ماه",
          description: "شروع با ویژگی‌های پایه",
          features: ["۳ آزمون در هفته", "مطالب آموزشی پایه", "مشارکت محدود در انجمن", "پشتیبانی ایمیل"],
          buttonText: "شروع رایگان"
        },
        premium: {
          name: "پرمیوم",
          price: "149",
          period: "کرون/ماه",
          description: "دسترسی کامل به همه ویژگی‌ها",
          features: ["آزمون‌های نامحدود", "مطالب آموزشی کامل", "مشاوره حقوقی کامل", "مشارکت نامحدود در انجمن", "برنامه مطالعه شخصی", "پشتیبانی اولویت‌دار", "محتوای آفلاین", "گواهینامه پس از اتمام آزمون"],
          buttonText: "انتخاب پرمیوم"
        },
        yearly: {
          name: "بسته ۳ ماهه",
          price: "399",
          period: "کرون/۳ ماه",
          description: "بهترین ارزش - ۱۱٪ صرفه‌جویی",
          monthlyEquivalent: "معادل ۱۳۳ کرون/ماه",
          features: ["تمام ویژگی‌های پرمیوم", "۱۱٪ صرفه‌جویی نسبت به ماهانه", "محتوای انحصاری", "مشاوره مطالعه ۱ به ۱"],
          buttonText: "انتخاب بسته ۳ ماهه"
        }
      }
    },
    legalAdvice: {
      title: "مشاوره حقوقی",
      subtitle: "مشاوره حقوقی حرفه‌ای درباره مهاجرت و شهروندی به زبان شما",
      formTitle: "سوال حقوقی خود را بپرسید",
      formDesc: "وکلای ما ظرف ۲۴ ساعت به زبان انتخابی شما پاسخ می‌دهند",
      questionLabel: "سوال شما",
      questionPlaceholder: "وضعیت خود را شرح دهید یا سوال خود را بپرسید...",
      emailLabel: "ایمیل",
      emailPlaceholder: "email@example.com",
      phoneLabel: "شماره موبایل",
      phonePlaceholder: "+46 70-123 45 67",
      contactMethodLabel: "چگونه می‌خواهید با شما تماس بگیریم؟",
      contactEmail: "ایمیل",
      contactPhone: "تماس تلفنی",
      languageLabel: "زبان ترجیحی برای پاسخ",
      languagePlaceholder: "زبان را انتخاب کنید",
      submitButton: "ارسال سوال",
      submittingButton: "در حال ارسال...",
      successTitle: "سوال ارسال شد!",
      successDesc: "ظرف ۲۴ ساعت با شما تماس خواهیم گرفت.",
      validation: {
        questionRequired: "سوال باید حداقل ۱۰ کاراکتر باشد.",
        emailInvalid: "لطفاً آدرس ایمیل معتبر وارد کنید.",
        phoneRequired: "لطفاً شماره تلفن معتبر وارد کنید.",
        contactMethodRequired: "نحوه تماس را انتخاب کنید.",
        languageRequired: "زبان را انتخاب کنید."
      }
    },
    welcome: {
      title: "خوش آمدید!",
      subtitle: "شما وارد شده‌اید و می‌توانید از تمام ویژگی‌ها استفاده کنید.",
      profile: "پروفایل شما",
      profileDesc: "اطلاعات حساب کاربری شما",
      memberSince: "عضو از:",
      startTest: "شروع آزمون",
      startTestDesc: "آزمون شهروندی را با سوالات ما تمرین کنید",
      startPracticing: "شروع تمرین",
      forumTitle: "انجمن",
      forumDesc: "با دیگرانی که آماده می‌شوند بحث کنید",
      goToForum: "رفتن به انجمن",
      subscription: "اشتراک شما",
      subscriptionDesc: "مدیریت اشتراک و جزئیات صورتحساب",
      currentPlan: "پلن فعلی:",
      nextBilling: "صورتحساب بعدی:",
      includedFeatures: "ویژگی‌های شامل:",
      upgradeButton: "ارتقا به پرمیوم",
      changePlan: "تغییر پلن",
      manageBilling: "مدیریت صورتحساب",
      aboutTest: "درباره آزمون شهروندی",
      aboutTestDesc: "درباره آزمون و نحوه آمادگی بیشتر بخوانید",
      readMore: "بیشتر بخوانید",
      subscriptionTypes: { free: "رایگان", basic: "پایه", premium: "پرمیوم" },
      premiumFeatures: ["دسترسی به تمام سوالات", "آزمون‌های تمرینی نامحدود", "آمار دقیق", "پشتیبانی اولویت‌دار"]
    },
    historyPeriods: {
      title: "تاریخ سوئد",
      subtitle: "یک دوره زمانی برای مطالعه انتخاب کنید",
      back: "بازگشت",
      selectEpoch: "انتخاب این دوره",
      progress: "پیشرفت",
      available: "موجود",
      locked: "قفل شده",
      upgradeRequired: "برای باز کردن این محتوا ارتقا دهید",
      totalParts: "بخش در مجموع",
      parts: "بخش",
      free: "رایگان",
      periods: {
        "prehistoric-early": {
          title: "پیش از تاریخ و دوران اولیه",
          topics: [
            { title: "عصر یخبندان و عصر سنگ", description: "قدیمی‌ترین یافته‌های زندگی بشر در سوئد تا ۱۳۰۰۰ سال قدمت دارد." },
            { title: "عصر برنز و آهن", description: "این دوره‌ها با توسعه فلزکاری و کشاورزی مشخص می‌شوند." },
            { title: "عصر وایکینگ‌ها", description: "سفرها و تجارت وایکینگ‌ها در اروپا ویژگی بارز این دوره است." }
          ]
        },
        "medieval-empire": {
          title: "قرون وسطی تا دوره ابرقدرتی",
          topics: [
            { title: "شکل‌گیری پادشاهی", description: "در قرون وسطی (حدود ۱۰۵۰-۱۳۰۰) مناطق مختلف برای تشکیل سوئد متحد گرد هم آمدند." },
            { title: "دوره ابرقدرتی", description: "سوئد در قرن‌های ۱۶ و ۱۷ به یک ابرقدرت اروپایی تبدیل شد." }
          ]
        },
        "modern-era": {
          title: "دوران جدید تا مدرن",
          topics: [
            { title: "عصر آزادی و دوره گوستاوی", description: "این دوره‌ها با کشمکش قدرت بین شاه و پارلمان مشخص می‌شوند." },
            { title: "قرن نوزدهم", description: "دوره‌ای از تغییرات بزرگ سیاسی و اجتماعی با صنعتی‌شدن." },
            { title: "دوران مدرن", description: "توسعه به سوی جامعه مدرن شامل اصلاحات سیاسی و نقش بین‌المللی فزاینده سوئد." }
          ]
        }
      }
    },
    democracyTopics: {
      title: "دموکراسی و حقوق",
      subtitle: "یک فصل برای مطالعه انتخاب کنید",
      back: "بازگشت",
      locked: "قفل شده",
      upgradeRequired: "برای باز کردن این محتوا ارتقا دهید",
      parts: "بخش",
      free: "رایگان",
      topics: {
        "demokrati": { title: "دموکراسی", description: "دموکراسی چیست، اصول آن و نحوه عملکرد آن در عمل." },
        "sveriges-statsskick": { title: "نظام حکومتی سوئد", description: "نحوه اداره سوئد، نقش رئیس دولت و دموکراسی پارلمانی." },
        "riksdagen": { title: "پارلمان", description: "وظایف پارلمان، نحوه تصویب قوانین و نحوه کار مجلس منتخب." },
        "regeringen": { title: "دولت", description: "نقش دولت، نحوه تشکیل و حوزه‌های مسئولیت آن." },
        "kommuner-regioner": { title: "شهرداری‌ها و مناطق", description: "نحوه اداره شهرداری‌ها و مناطق و خدمات مسئولیت آنها." },
        "val-i-sverige": { title: "انتخابات در سوئد", description: "نحوه عملکرد نظام انتخاباتی، حق رأی و انتخابات مختلف." },
        "grundlagar": { title: "قوانین اساسی", description: "چهار قانون اساسی سوئد و اهمیت آنها برای دموکراسی." },
        "manskliga-rattigheter": { title: "حقوق بشر", description: "حقوق جهانی بشر و اهمیت آنها." },
        "fri-rattigheter": { title: "آزادی‌ها و حقوق در سوئد", description: "آزادی‌ها و حقوق اساسی محافظت‌شده در قانون سوئد." },
        "skyldigheter": { title: "وظایف در سوئد", description: "وظایف و مسئولیت‌های شهروندان و ساکنان." },
        "diskriminering-likabehandling": { title: "تبعیض و رفتار برابر", description: "قانون تبعیض، رفتار برابر و ارزش برابر همه انسان‌ها." },
        "rattssystemet": { title: "نظام حقوقی", description: "نحوه عملکرد نظام حقوقی سوئد با دادگاه‌ها، پلیس و دادستان." },
        "minoriteter-i-sverige": { title: "اقلیت‌ها در سوئد", description: "اقلیت‌های ملی، زبان‌های اقلیت و حقوق آنها در سوئد." }
      }
    },
    geographyTopics: {
      title: "جغرافیا",
      subtitle: "یک فصل برای مطالعه انتخاب کنید",
      back: "بازگشت",
      locked: "قفل شده",
      upgradeRequired: "برای باز کردن این محتوا ارتقا دهید",
      parts: "بخش",
      free: "رایگان",
      topics: {
        "geografi": { title: "جغرافیا", description: "شرایط جغرافیایی سوئد، اقلیم و منابع طبیعی." },
        "sverige-i-varlden": { title: "سوئد در جهان", description: "نقش بین‌المللی سوئد، عضویت در اتحادیه اروپا و همکاری جهانی." },
        "sveriges-landskap": { title: "استان‌های سوئد", description: "۲۵ استان، تاریخ، فرهنگ و ویژگی‌های آنها." },
        "sveriges-lan": { title: "شهرستان‌های سوئد", description: "۲۱ شهرستان، عملکرد و تفاوت آنها با استان‌ها." },
        "natur-i-sverige": { title: "طبیعت در سوئد", description: "انواع طبیعت سوئد، پارک‌های ملی و تنوع زیستی." },
        "sveriges-klimat": { title: "اقلیم سوئد", description: "مناطق اقلیمی، فصول و تغییرات آب و هوایی." },
        "sveriges-naturresurser": { title: "منابع طبیعی سوئد", description: "جنگل، سنگ‌معدن، نیروی آبی و سایر منابع طبیعی." },
        "sveriges-floder": { title: "رودخانه‌های سوئد", description: "رودخانه‌های بزرگ و اهمیت آنها برای کشور." },
        "sveriges-befolkning": { title: "جمعیت سوئد", description: "توزیع جمعیت، شهرنشینی و روندهای جمعیتی." }
      }
    },
    societyTopicsPage: {
      title: "جامعه و سیاست",
      subtitle: "یک فصل برای مطالعه انتخاب کنید",
      back: "بازگشت",
      locked: "قفل شده",
      upgradeRequired: "برای باز کردن ارتقا دهید",
      parts: "بخش",
      free: "رایگان",
      readBefore: {
        badge: "مهم",
        title: "این فصل چگونه کار می‌کند",
        cta: "شروع به خواندن",
        readingTime: "~۵ دقیقه مطالعه",
        intro: "مقدمه",
        paragraphs: [
          "این فصل به چند بخش کوچک‌تر تقسیم شده است تا خواندن، درک و به خاطر سپردن اطلاعات آسان‌تر شود.",
          "شما با خواندن یک بخش از فصل شروع می‌کنید. پس از هر بخش یک آزمون با سؤالاتی درباره آنچه خوانده‌اید وجود دارد. این آزمون به شما کمک می‌کند روی نکات مهم تمرین کنید و برای آزمون شهروندی آماده شوید.",
          "پس از انجام آزمون، می‌توانید به بخش بعدی فصل بروید.",
          "در پایان کل فصل نیز یک آزمون پایانی بزرگ‌تر با سؤالاتی از همه بخش‌ها وجود دارد. آزمون پایانی مانند یک آزمون کوچک عمل می‌کند و به شما کمک می‌کند آنچه را آموخته‌اید مرور کنید.",
          "سعی کنید با آرامش بخوانید و پس از هر بخش آزمون بدهید. تکرار به شما کمک می‌کند بهتر به یاد بسپارید و قبل از آزمون احساس اطمینان بیشتری کنید."
        ]
      },
      topics: {
        "landet-sverige": { title: "کشور سوئد", description: "جغرافیا، جمعیت و حقایق اساسی درباره سوئد.", subtopics: ["جغرافیا، اقلیم و طبیعت", "تقسیمات و جمعیت سوئد", "منابع طبیعی", "تغییرات اقلیمی"] },
        "demokratiska-systemet": { title: "نظام دموکراتیک سوئد", description: "اصول و مبانی دموکراسی و چگونگی عملکرد آن در سوئد." },
        "sa-styrs-sverige": { title: "چگونه سوئد اداره می‌شود", description: "پارلمان، دولت، شهرداری‌ها و مناطق – توزیع قدرت." },
        "politiska-val-partier": { title: "انتخابات و احزاب سیاسی", description: "انتخابات عمومی، نظام انتخاباتی و احزاب سیاسی سوئد." },
        "lag-och-ratt": { title: "قانون و عدالت", description: "نظام حقوقی سوئد، دادگاه‌ها، پلیس و حقوق شما." },
        "mediernas-roll": { title: "نقش رسانه‌ها", description: "عملکرد رسانه‌ها در دموکراسی، آزادی بیان و نقد منابع." },
        "manskliga-rattigheter": { title: "حقوق بشر", description: "حقوق بنیادین بشر، برابری و حمایت در برابر تبعیض." },
        "arbetsmarknad-privatekonomi": { title: "بازار کار و اقتصاد شخصی", description: "زندگی کاری، حقوق، مالیات و اقتصاد شخصی در سوئد." },
        "valfardssamhallet": { title: "جامعه رفاه", description: "دولت رفاه سوئد، بیمه‌های اجتماعی و خدمات عمومی." },
        "moderna-historia": { title: "تاریخ مدرن سوئد", description: "رویدادهای مهم و تحولات اجتماعی در قرن‌های ۲۰ و ۲۱." },
        "sverige-omvarlden": { title: "سوئد و جهان", description: "نقش بین‌المللی سوئد، اتحادیه اروپا و سیاست خارجی." },
        "sekular-mangreligios": { title: "دولت سکولار و کشور چندمذهبی", description: "آزادی مذهبی، سکولاریسم و تنوع دینی در سوئد." },
        "traditioner-hogtider": { title: "سنت‌ها و جشن‌ها", description: "سنت‌ها، اعیاد و جشن‌های مهم در سوئد." }
      }
    },
    cultureTopicsPage: {
      title: "فرهنگ و سنت‌ها",
      subtitle: "یک فصل برای مطالعه انتخاب کنید",
      back: "بازگشت", locked: "قفل شده", upgradeRequired: "برای باز کردن ارتقا دهید", parts: "بخش", free: "رایگان",
      topics: {
        "kultur-traditioner": { title: "فرهنگ و سنت‌ها", description: "سنت‌ها، تعطیلات و ارزش‌های فرهنگی سوئد." },
        "svenska-hogtider": { title: "تعطیلات سوئدی", description: "کریسمس، عید پاک، جشن نیمه تابستان و روز ملی." },
        "svenska-traditioner": { title: "سنت‌های سوئدی", description: "شب والپورگیس، لوسیا و سنت‌های دیگر." },
        "svenska-varderingar": { title: "ارزش‌های سوئدی", description: "برابری جنسیتی، احترام و آزادی فردی." },
        "religion-i-sverige": { title: "مذهب در سوئد", description: "آزادی مذهب و ادیان مختلف." },
        "mat-och-kultur": { title: "غذا و فرهنگ", description: "غذای سوئدی، فیکا و فرهنگ غذایی سنتی." },
        "traditioner-i-vardagen": { title: "سنت‌های روزمره", description: "فیکا، وقت‌شناسی و فرهنگ صف." },
        "familj-sociala-normer": { title: "خانواده و هنجارهای اجتماعی", description: "تربیت فرزند و برابری در خانواده." },
        "hogtider-under-aret": { title: "تعطیلات در طول سال", description: "تعطیلات و جشن‌ها در فصول مختلف." },
        "fritid-foreningsliv": { title: "اوقات فراغت و انجمن‌ها", description: "انجمن‌ها، ورزش و زندگی در طبیعت." }
      }
    },
    about: {
      title: "درباره آزمون شهروندی",
      subtitle: "همه آنچه باید درباره آزمون شهروندی سوئد بدانید",
      whatIsTest: "آزمون شهروندی چیست؟",
      whatIsTestDesc1: "آزمون شهروندی یک آزمون دانش است که باید برای تبدیل شدن به شهروند سوئدی آن را بگذرانید.",
      whatIsTestDesc2: "این آزمون در سال ۲۰۲۴ معرفی شد و برای تمام متقاضیان شهروندی سوئد با سن ۱۸ تا ۶۵ سال اجباری است.",
      testStructure: "ساختار آزمون",
      numberOfQuestions: "تعداد سوالات",
      questionsDesc: "آزمون چندگزینه‌ای با ۴ گزینه برای هر سوال",
      time: "زمان",
      timeDesc: "بیش از حد کافی برای پاسخ به تمام سوالات",
      passingGrade: "نمره قبولی",
      passingGradeDesc: "باید حداقل به ۱۹ سوال از ۲۵ سوال درست پاسخ دهید",
      testCovers: "آزمون چه چیزهایی را پوشش می‌دهد",
      societyToday: "جامعه سوئد امروز",
      societyTopics: ["دموکراسی و نظام‌های سیاسی", "حقوق بشر", "برابری جنسیتی و تنوع", "نظام رفاه"],
      historyCulture: "تاریخ و فرهنگ سوئد",
      historyTopics: ["رویدادهای مهم تاریخی", "سنت‌های فرهنگی", "جغرافیا و طبیعت", "فرهنگ و حقوق سامی"],
      practicalInfo: "اطلاعات عملی",
      booking: "رزرو وقت آزمون",
      bookingDesc1: "پس از ارسال درخواست شهروندی، احضاریه آزمون دریافت خواهید کرد.",
      bookingDesc2: "آزمون به سوئدی، عربی، انگلیسی، سومالیایی یا فارسی برگزار می‌شود.",
      failedTest: "اگر قبول نشوید چه می‌شود؟",
      failedTestDesc1: "می‌توانید آزمون را دوباره بدهید. محدودیتی در تعداد دفعات وجود ندارد.",
      failedTestDesc2: "باید حداقل ۴ هفته صبر کنید قبل از رزرو وقت جدید.",
      startPreparation: "آمادگی خود را امروز شروع کنید",
      startPreparationDesc: "از مطالب آموزشی ما استفاده کنید و دانش خود را آزمایش کنید.",
      startStudying: "شروع مطالعه",
      testKnowledge: "آزمایش دانش"
    },
    chooseSubject: "موضوع تمرین را انتخاب کنید",
    back: "بازگشت",
    whichSubject: "کدام موضوع را می‌خواهید تمرین کنید؟",
    freeUserDesc: "با ۳ تمرین رایگان در هر موضوع امتحان کنید. برای سوالات بیشتر ثبت‌نام کنید!",
    premiumUserDesc: "شما به تمام سوالات پرمیوم دسترسی دارید",
    standardUserDesc: "شما به تمام سوالات استاندارد دسترسی دارید",
    questionsAvailable: "سوال موجود",
    freeExercises: "تمرین رایگان",
    premiumAccess: "دسترسی پرمیوم",
    startPractice: "شروع تمرین",
    tipsTitle: "نکات برای بهترین نتایج",
    tipsDesc: "با موضوعاتی شروع کنید که کمترین اطمینان را دارید. هر موضوع شامل سوالاتی است که به آمادگی شما کمک می‌کند.",
    subjects: {
      history: { title: "تاریخ سوئد", description: "تاریخ سوئد از عصر وایکینگ‌ها تا دوران مدرن" },
      society: { title: "جامعه و سیاست", description: "نظام سیاسی سوئد، مقامات و ساختار اجتماعی" },
      culture: { title: "فرهنگ و سنت‌ها", description: "سنت‌ها، تعطیلات و ارزش‌های فرهنگی سوئد" },
      geography: { title: "جغرافیا", description: "جغرافیای سوئد، مناظر، شهرها و مناطق" },
      democracy: { title: "دموکراسی و حقوق", description: "اصول دموکراتیک و حقوق بشر در سوئد" },
      mixed: { title: "محتوای ترکیبی", description: "سوالات تصادفی از همه حوزه‌ها" }
    }
  },
  tr: {
    header: {
      studyMaterial: "Çalışma Materyali",
      about: "Vatandaşlık Sınavı Hakkında",
      legalAdvice: "Hukuki Danışmanlık",
      forum: "Forum",
      myPages: "Sayfalarım",
      login: "Giriş / Kayıt",
      logout: "Çıkış"
    },
    hero: {
      badge: "Geçerli bir vatandaşlık sınavına giden yolunuz",
      title: "Geçerli bir",
      titleHighlight: "vatandaşlık sınavına giden yolunuz",
      subtitle: "Vatandaşlık sınavı için eksiksiz çalışma materyali, hukuki danışmanlık ve topluluk desteği - kendi dilinizde",
      startStudying: "Ücretsiz çalışmaya başla",
      learnMore: "Daha fazla bilgi",
      multiLanguageSupport: "Çok dilli destek",
      multiLanguageDesc: "İsveççe, Arapça, İngilizce, Somalice ve Farsça materyal",
      legalAdviceTitle: "Hukuki danışmanlık",
      legalAdviceDesc: "Göç sorularınız için profesyonel yardım alın",
      communityForum: "Topluluk Forumu",
      communityForumDesc: "Başkalarıyla tartışın ve birlikte öğrenin",
      stats: {
        languages: "Mevcut diller",
        questions: "Sınav soruları",
        everywhere: "Her yerde erişilebilir",
        legalSupport: "Hukuki destek"
      }
    },
    pricing: {
      title: "Planınızı seçin",
      subtitle: "Vatandaşlık sınavı için en iyi çalışma materyaline erişin",
      popular: "En Popüler",
      plans: {
        free: {
          name: "Ücretsiz Sürüm",
          price: "0",
          period: "kr/ay",
          description: "Temel özelliklerle başlayın",
          features: ["Haftada 3 sınav", "Temel çalışma materyali", "Sınırlı forum katılımı", "E-posta desteği"],
          buttonText: "Ücretsiz başla"
        },
        premium: {
          name: "Premium",
          price: "149",
          period: "kr/ay",
          description: "Tüm özelliklere tam erişim",
          features: ["Sınırsız sınav", "Eksiksiz çalışma materyali", "Tam hukuki danışmanlık", "Sınırsız forum katılımı", "Kişisel çalışma planı", "Öncelikli destek", "Çevrimdışı içerik", "Sınav sonrası sertifika"],
          buttonText: "Premium'u Seç"
        },
        yearly: {
          name: "3 aylık paket",
          price: "399",
          period: "kr/3 ay",
          description: "En iyi değer - %11 tasarruf",
          monthlyEquivalent: "Aylık 133 kr'ye denk gelir",
          features: ["Tüm Premium özellikleri", "Aylık ödemeye göre %11 tasarruf", "Özel içerik", "1'e 1 çalışma danışmanlığı"],
          buttonText: "3 aylık paketi seç"
        }
      }
    },
    legalAdvice: {
      title: "Hukuki Danışmanlık",
      subtitle: "Göç ve vatandaşlık hakkında kendi dilinizde profesyonel hukuki danışmanlık alın",
      formTitle: "Hukuki sorunuzu sorun",
      formDesc: "Avukatlarımız seçtiğiniz dilde 24 saat içinde yanıt verir",
      questionLabel: "Sorunuz",
      questionPlaceholder: "Durumunuzu açıklayın veya sorunuzu sorun...",
      emailLabel: "E-posta",
      emailPlaceholder: "email@ornek.com",
      phoneLabel: "Cep telefonu numarası",
      phonePlaceholder: "+46 70-123 45 67",
      contactMethodLabel: "Yanıt için nasıl iletişime geçilmesini istersiniz?",
      contactEmail: "E-posta",
      contactPhone: "Telefon araması",
      languageLabel: "Yanıt için tercih edilen dil",
      languagePlaceholder: "Dil seçin",
      submitButton: "Soruyu gönder",
      submittingButton: "Gönderiliyor...",
      successTitle: "Soru gönderildi!",
      successDesc: "24 saat içinde size dönüş yapacağız.",
      validation: {
        questionRequired: "Soru en az 10 karakter olmalıdır.",
        emailInvalid: "Lütfen geçerli bir e-posta adresi girin.",
        phoneRequired: "Lütfen geçerli bir telefon numarası girin.",
        contactMethodRequired: "İletişim yöntemini seçin.",
        languageRequired: "Bir dil seçin."
      }
    },
    welcome: {
      title: "Hoş geldiniz!",
      subtitle: "Giriş yaptınız ve tüm özellikleri kullanmaya başlayabilirsiniz.",
      profile: "Profiliniz",
      profileDesc: "Hesap bilgileriniz",
      memberSince: "Üyelik tarihi:",
      startTest: "Sınava başla",
      startTestDesc: "Sorularımızla vatandaşlık sınavına hazırlanın",
      startPracticing: "Pratik yapmaya başla",
      forumTitle: "Forum",
      forumDesc: "Hazırlanan diğer kişilerle tartışın",
      goToForum: "Foruma git",
      subscription: "Aboneliğiniz",
      subscriptionDesc: "Abonelik ve fatura ayrıntılarınızı yönetin",
      currentPlan: "Mevcut plan:",
      nextBilling: "Sonraki fatura:",
      includedFeatures: "Dahil edilen özellikler:",
      upgradeButton: "Premium'a yükselt",
      changePlan: "Plan değiştir",
      manageBilling: "Faturaları yönet",
      aboutTest: "Vatandaşlık sınavı hakkında",
      aboutTestDesc: "Sınav ve nasıl hazırlanacağınız hakkında daha fazla okuyun",
      readMore: "Daha fazla oku",
      subscriptionTypes: { free: "Ücretsiz", basic: "Temel", premium: "Premium" },
      premiumFeatures: ["Tüm sorulara erişim", "Sınırsız pratik sınavları", "Ayrıntılı istatistikler", "Öncelikli destek"]
    },
    historyPeriods: {
      title: "İsveç Tarihi",
      subtitle: "Çalışmak için bir dönem seçin",
      back: "Geri",
      selectEpoch: "Bu dönemi seç",
      progress: "İlerleme",
      available: "mevcut",
      locked: "Kilitli",
      upgradeRequired: "Bu içeriği açmak için yükseltin",
      totalParts: "toplam bölüm",
      parts: "bölüm",
      free: "Ücretsiz",
      periods: {
        "prehistoric-early": {
          title: "Tarih öncesi ve erken dönemler",
          topics: [
            { title: "Buz Devri ve Taş Devri", description: "İsveç'teki en eski insan yaşamı buluntuları 13.000 yıl öncesine dayanır." },
            { title: "Tunç ve Demir Çağı", description: "Bu dönemler metalürji ve tarımın gelişimi ile karakterize edilir." },
            { title: "Viking Çağı", description: "Vikinglerin Avrupa'daki seyahatleri ve ticareti bu dönemin öne çıkan özelliğidir." }
          ]
        },
        "medieval-empire": {
          title: "Orta Çağ'dan büyük güç dönemine",
          topics: [
            { title: "Krallığın oluşumu", description: "Orta Çağ'da (yaklaşık 1050-1300) çeşitli bölgeler birleşik İsveç'i oluşturmak için bir araya geldi." },
            { title: "Büyük Güç Dönemi", description: "İsveç 16. ve 17. yüzyıllarda Avrupa'da büyük bir güç haline geldi." }
          ]
        },
        "modern-era": {
          title: "Yeni dönemden modern zamanlara",
          topics: [
            { title: "Özgürlük Çağı ve Gustav Dönemi", description: "Bu dönemler kral ile parlamento arasındaki güç mücadelesi ile karakterize edilir." },
            { title: "19. Yüzyıl", description: "Sanayileşme ile büyük siyasi ve sosyal değişim dönemi." },
            { title: "Modern Dönem", description: "Modern topluma doğru gelişim siyasi reformları ve İsveç'in artan uluslararası rolünü içerdi." }
          ]
        }
      }
    },
    democracyTopics: {
      title: "Demokrasi ve Haklar",
      subtitle: "Çalışmak için bir bölüm seçin",
      back: "Geri",
      locked: "Kilitli",
      upgradeRequired: "Bu içeriği açmak için yükseltin",
      parts: "bölüm",
      free: "Ücretsiz",
      topics: {
        "demokrati": { title: "Demokrasi", description: "Demokrasi ne anlama gelir, ilkeleri ve pratikte nasıl işler." },
        "sveriges-statsskick": { title: "İsveç'in yönetim biçimi", description: "İsveç nasıl yönetilir, devlet başkanının rolü ve parlamenter demokrasi." },
        "riksdagen": { title: "Riksdag (Parlamento)", description: "Parlamentonun görevleri, yasaların nasıl çıkarıldığı." },
        "regeringen": { title: "Hükümet", description: "Hükümetin rolü, nasıl kurulduğu ve sorumluluk alanları." },
        "kommuner-regioner": { title: "Belediyeler ve bölgeler", description: "Belediyelerin ve bölgelerin nasıl yönetildiği." },
        "val-i-sverige": { title: "İsveç'te seçimler", description: "Seçim sisteminin nasıl işlediği, oy hakkı ve yapılan farklı seçimler." },
        "grundlagar": { title: "Temel yasalar", description: "İsveç'in dört temel yasası ve demokrasi için önemi." },
        "manskliga-rattigheter": { title: "İnsan hakları", description: "Evrensel insan hakları ve önemi." },
        "fri-rattigheter": { title: "İsveç'te özgürlükler ve haklar", description: "İsveç hukukunda korunan temel özgürlükler ve haklar." },
        "skyldigheter": { title: "İsveç'te yükümlülükler", description: "Vatandaşların ve sakinlerin yükümlülükleri ve sorumlulukları." },
        "diskriminering-likabehandling": { title: "Ayrımcılık ve eşit muamele", description: "Ayrımcılık Yasası, eşit muamele ve tüm insanların eşit değeri." },
        "rattssystemet": { title: "Hukuk sistemi", description: "İsveç hukuk sisteminin mahkemeler, polis ve savcılarla nasıl işlediği." },
        "minoriteter-i-sverige": { title: "İsveç'teki azınlıklar", description: "Ulusal azınlıklar, azınlık dilleri ve İsveç'teki hakları." }
      }
    },
    geographyTopics: {
      title: "Coğrafya",
      subtitle: "Çalışmak için bir bölüm seçin",
      back: "Geri",
      locked: "Kilitli",
      upgradeRequired: "Bu içeriği açmak için yükseltin",
      parts: "bölüm",
      free: "Ücretsiz",
      topics: {
        "geografi": { title: "Coğrafya", description: "İsveç'in coğrafi koşulları, iklimi ve doğal kaynakları." },
        "sverige-i-varlden": { title: "Dünyada İsveç", description: "İsveç'in uluslararası rolü, AB üyeliği ve küresel işbirliği." },
        "sveriges-landskap": { title: "İsveç'in bölgeleri", description: "25 bölge, tarihleri, kültürleri ve özellikleri." },
        "sveriges-lan": { title: "İsveç'in illeri", description: "21 il, işlevleri ve bölgelerden nasıl farklı oldukları." },
        "natur-i-sverige": { title: "İsveç'te doğa", description: "İsveç'in doğa türleri, milli parklar ve biyolojik çeşitlilik." },
        "sveriges-klimat": { title: "İsveç'in iklimi", description: "İklim bölgeleri, mevsimler ve iklimin ülke genelinde nasıl değiştiği." },
        "sveriges-naturresurser": { title: "İsveç'in doğal kaynakları", description: "Orman, maden, hidroelektrik ve diğer önemli doğal kaynaklar." },
        "sveriges-floder": { title: "İsveç'in nehirleri", description: "Büyük nehirler ve ülke için önemi." },
        "sveriges-befolkning": { title: "İsveç'in nüfusu", description: "Nüfus dağılımı, kentleşme ve demografik eğilimler." }
      }
    },
    societyTopicsPage: {
      title: "Toplum ve siyaset",
      subtitle: "Çalışmak için bir bölüm seçin",
      back: "Geri",
      locked: "Kilitli",
      upgradeRequired: "Açmak için yükseltin",
      parts: "bölüm",
      free: "Ücretsiz",
      readBefore: {
        badge: "Önemli",
        title: "Bölüm nasıl işler",
        cta: "Okumaya başla",
        readingTime: "~5 dk okuma",
        intro: "Giriş",
        paragraphs: [
          "Bu bölüm, bilgileri okumayı, anlamayı ve hatırlamayı kolaylaştırmak için birkaç küçük parçaya ayrılmıştır.",
          "Bölümün bir kısmını okuyarak başlarsınız. Her parçadan sonra, az önce okuduklarınız hakkında sorular içeren bir quiz vardır. Quiz, önemli bilgileri pekiştirmenize ve vatandaşlık sınavına hazırlanmanıza yardımcı olur.",
          "Quizi tamamladığınızda bölümün bir sonraki parçasına geçebilirsiniz.",
          "Bölümün sonunda ayrıca tüm parçalardan sorular içeren daha büyük bir final quizi bulunur. Final quizi mini bir sınav gibi çalışır ve öğrendiklerinizi tekrar etmenize yardımcı olur.",
          "Sakin bir şekilde okumaya çalışın ve her parçadan sonra quizi yapın. Tekrar, daha iyi hatırlamanıza ve sınav öncesi kendinize daha güvenli hissetmenize yardımcı olur."
        ]
      },
      topics: {
        "landet-sverige": { title: "İsveç ülkesi", description: "İsveç hakkında coğrafya, nüfus ve temel bilgiler.", subtopics: ["Coğrafya, iklim ve doğa", "İsveç'in bölünmesi ve nüfusu", "Doğal kaynaklar", "İklim değişikliği"] },
        "demokratiska-systemet": { title: "İsveç'in demokratik sistemi", description: "Demokrasinin temelleri, ilkeleri ve İsveç'te nasıl işlediği." },
        "sa-styrs-sverige": { title: "İsveç nasıl yönetilir", description: "Parlamento, hükümet, belediyeler ve bölgeler – yetki dağılımı." },
        "politiska-val-partier": { title: "Siyasi seçimler ve partiler", description: "Genel seçimler, seçim sistemi ve İsveç'in siyasi partileri." },
        "lag-och-ratt": { title: "Hukuk ve adalet", description: "İsveç hukuk sistemi, mahkemeler, polis ve haklarınız." },
        "mediernas-roll": { title: "Medyanın rolü", description: "Medyanın demokrasideki işlevi, ifade özgürlüğü ve kaynak eleştirisi." },
        "manskliga-rattigheter": { title: "İnsan hakları", description: "Temel insan hakları, eşitlik ve ayrımcılığa karşı koruma." },
        "arbetsmarknad-privatekonomi": { title: "İş piyasası ve kişisel finans", description: "Çalışma hayatı, haklar, vergiler ve İsveç'te kişisel ekonomi." },
        "valfardssamhallet": { title: "Refah toplumu", description: "İsveç refah devleti, sosyal sigortalar ve ortak hizmetler." },
        "moderna-historia": { title: "İsveç'in modern tarihi", description: "20. ve 21. yüzyıllardaki önemli olaylar ve toplumsal gelişmeler." },
        "sverige-omvarlden": { title: "İsveç ve dünya", description: "İsveç'in uluslararası rolü, AB ve dış politikası." },
        "sekular-mangreligios": { title: "Laik devlet ve çok dinli ülke", description: "Din özgürlüğü, laiklik ve İsveç'teki dini çeşitlilik." },
        "traditioner-hogtider": { title: "Gelenekler ve bayramlar", description: "İsveç'teki önemli gelenekler, bayramlar ve kutlamalar." }
      }
    },
    cultureTopicsPage: {
      title: "Kültür ve gelenekler",
      subtitle: "Çalışmak için bir bölüm seçin",
      back: "Geri", locked: "Kilitli", upgradeRequired: "Açmak için yükseltin", parts: "bölüm", free: "Ücretsiz",
      topics: {
        "kultur-traditioner": { title: "Kültür ve gelenekler", description: "İsveç gelenekleri, bayramlar ve kültürel değerler." },
        "svenska-hogtider": { title: "İsveç bayramları", description: "Noel, Paskalya, Midsommar ve Ulusal Gün." },
        "svenska-traditioner": { title: "İsveç gelenekleri", description: "Walpurgis Gecesi, Lucia ve diğer gelenekler." },
        "svenska-varderingar": { title: "İsveç değerleri", description: "Cinsiyet eşitliği, saygı ve bireysel özgürlük." },
        "religion-i-sverige": { title: "İsveç'te din", description: "Din özgürlüğü ve farklı dinler." },
        "mat-och-kultur": { title: "Yemek ve kültür", description: "İsveç yemekleri, fika ve geleneksel yemek kültürü." },
        "traditioner-i-vardagen": { title: "Günlük gelenekler", description: "Fika, dakiklik ve sıra kültürü." },
        "familj-sociala-normer": { title: "Aile ve sosyal normlar", description: "Çocuk yetiştirme ve ailede eşitlik." },
        "hogtider-under-aret": { title: "Yıl boyunca bayramlar", description: "Mevsimlere göre bayramlar ve kutlamalar." },
        "fritid-foreningsliv": { title: "Boş zaman ve dernekler", description: "Dernekler, spor ve açık hava yaşamı." }
      }
    },
    about: {
      title: "Vatandaşlık sınavı hakkında",
      subtitle: "İsveç vatandaşlık sınavı hakkında bilmeniz gereken her şey",
      whatIsTest: "Vatandaşlık sınavı nedir?",
      whatIsTestDesc1: "Vatandaşlık sınavı, İsveç vatandaşı olmak için geçmeniz gereken bir bilgi testidir.",
      whatIsTestDesc2: "Sınav 2024'te başlatıldı ve İsveç vatandaşlığına başvuran 18-65 yaş arası herkes için zorunludur.",
      testStructure: "Sınav yapısı",
      numberOfQuestions: "Soru sayısı",
      questionsDesc: "Her soru için 4 cevap seçeneği olan çoktan seçmeli test",
      time: "Süre",
      timeDesc: "Tüm soruları yanıtlamak için fazlasıyla yeterli",
      passingGrade: "Geçme notu",
      passingGradeDesc: "25 sorudan en az 19'unu doğru yanıtlamanız gerekir",
      testCovers: "Sınavın kapsadığı konular",
      societyToday: "Bugünkü İsveç toplumu",
      societyTopics: ["Demokrasi ve siyasi sistemler", "İnsan hakları", "Cinsiyet eşitliği ve çeşitlilik", "Refah sistemi"],
      historyCulture: "İsveç tarihi ve kültürü",
      historyTopics: ["Önemli tarihi olaylar", "Kültürel gelenekler", "Coğrafya ve doğa", "Sami kültürü ve hakları"],
      practicalInfo: "Pratik bilgiler",
      booking: "Sınav randevusu alma",
      bookingDesc1: "Vatandaşlık başvurunuzu gönderdikten sonra sınav çağrısı alacaksınız.",
      bookingDesc2: "Sınav İsveççe, Arapça, İngilizce, Somalice veya Farsça yapılır.",
      failedTest: "Geçemezseniz ne olur?",
      failedTestDesc1: "Geçme notunu alamazsanız sınavı tekrar alabilirsiniz. Deneme sayısında sınır yoktur.",
      failedTestDesc2: "Yeni bir randevu almadan önce en az 4 hafta beklemeniz gerekir.",
      startPreparation: "Hazırlığınıza bugün başlayın",
      startPreparationDesc: "Çalışma materyalimizi kullanın ve vatandaşlık sınavına iyi hazırlanmak için bilginizi test edin.",
      startStudying: "Çalışmaya başla",
      testKnowledge: "Bilginizi test edin"
    },
    chooseSubject: "Pratik Yapılacak Konuyu Seçin",
    back: "Geri",
    whichSubject: "Hangi konuda pratik yapmak istiyorsunuz?",
    freeUserDesc: "Her konuda 3 ücretsiz alıştırma ile deneyin. Daha fazla soru için kayıt olun!",
    premiumUserDesc: "Tüm premium sorulara erişiminiz var",
    standardUserDesc: "Tüm standart sorulara erişiminiz var",
    questionsAvailable: "soru mevcut",
    freeExercises: "ücretsiz alıştırma",
    premiumAccess: "Premium erişim",
    startPractice: "Pratik yapmaya başla",
    tipsTitle: "En iyi sonuçlar için ipuçları",
    tipsDesc: "Kendinize en az güvendiğiniz konularla başlayın. Her konu, gerçek vatandaşlık sınavına hazırlanmanıza yardımcı olacak sorular içerir.",
    subjects: {
      history: { title: "İsveç Tarihi", description: "Viking Çağı'ndan modern zamanlara İsveç tarihini öğrenin" },
      society: { title: "Toplum ve Siyaset", description: "İsveç siyasi sistemi, otoriteler ve toplum yapısı" },
      culture: { title: "Kültür ve Gelenekler", description: "İsveç gelenekleri, bayramlar ve kültürel değerler" },
      geography: { title: "Coğrafya", description: "İsveç coğrafyası, manzaraları, şehirleri ve bölgeleri" },
      democracy: { title: "Demokrasi ve Haklar", description: "İsveç'te demokratik ilkeler ve insan hakları" },
      mixed: { title: "Karışık İçerik", description: "Tüm konu alanlarından rastgele sorular" }
    }
  }
};
