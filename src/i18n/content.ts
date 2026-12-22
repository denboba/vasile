export type Lang = "ro" | "en";

export type ServiceId =
  "residential" | "office" | "commercial" | "deep" | "maintenance" | "postConstruction" | "eco";

export type PropertyId = "apartment" | "house" | "office" | "commercial" | "other";

export const serviceIds: readonly ServiceId[] = [
  "residential",
  "office",
  "commercial",
  "deep",
  "maintenance",
  "postConstruction",
  "eco",
];

export const propertyIds: readonly PropertyId[] = [
  "apartment",
  "house",
  "office",
  "commercial",
  "other",
];

const ro = {
  meta: {
    title: "Curățenie în București și împrejurimi | FirstVille",
    description:
      "Curățenie profesională pentru locuințe, birouri și spații comerciale în București. Curățenie în profunzime, întreținere și după renovare. Cere o ofertă gratuită.",
  },
  nav: {
    home: "Acasă",
    services: "Servicii",
    about: "Despre noi",
    contact: "Contact",
    cta: "Solicită o ofertă",
    openMenu: "Deschide meniul",
    closeMenu: "Închide meniul",
    menuTitle: "Meniu",
    language: "Limbă",
    skip: "Sari la conținut",
    primary: "Navigare principală",
  },
  hero: {
    label: "Servicii profesionale de curățenie",
    title: "Curățenie profesională. Grijă pentru spațiul tău.",
    text: "Servicii profesionale de curățenie pentru locuințe și spații comerciale în București și împrejurimi.",
    primary: "Solicită o ofertă gratuită",
    secondary: "Descoperă serviciile",
    facts: ["București și împrejurimi", "Locuințe și spații comerciale", "Ofertă gratuită"],
    imageAlt: "O femeie în ținută de lucru ștergând un blat de bucătărie cu o lavetă, într-un apartament",
    imageNote: "Fotografie ilustrativă; nu prezintă personalul FirstVille.",
  },
  services: {
    label: "Servicii",
    title: "Curățenie adaptată spațiului tău.",
    text: "De la întreținerea regulată la curățenia în profunzime, discutăm nevoile locuinței sau spațiului comercial.",
    link: "Solicită o ofertă",
    imageNote:
      "Fotografii ilustrative; nu prezintă personalul FirstVille sau lucrări realizate de companie.",
    items: [
      {
        id: "residential" as ServiceId,
        title: "Curățenie rezidențială",
        text: "Curățenie pentru apartamente și case, cu cerințele discutate în funcție de spațiu.",
        alt: "Persoană aspirând un covor într-o cameră",
      },
      {
        id: "commercial" as ServiceId,
        title: "Curățenie birouri și spații comerciale",
        text: "Curățenie pentru birouri și spații comerciale, cu detaliile discutate în funcție de proprietate.",
        alt: "Bărbat în ținută de lucru spălând pardoseala cu un mop plat într-un birou",
      },
      {
        id: "deep" as ServiceId,
        title: "Curățenie în profunzime",
        text: "Curățenie temeinică pentru spațiile care au nevoie de mai multă atenție.",
        alt: "Mâini în mănuși curățând o suprafață cu un burete și un pulverizator",
      },
      {
        id: "postConstruction" as ServiceId,
        title: "Curățenie după construcții",
        text: "Curățenie după renovare sau construcție, adaptată stării și cerințelor spațiului.",
        alt: "Aspirator industrial într-o cameră aflată în renovare",
      },
      {
        id: "maintenance" as ServiceId,
        title: "Întreținere regulată",
        text: "Curățenie regulată pentru locuințe, birouri și spații comerciale.",
        alt: "Persoană ștergând o masă cu o lavetă",
      },
      {
        id: "eco" as ServiceId,
        title: "Soluții de curățenie ecologice",
        text: "Discută cu noi despre soluțiile ecologice și opțiunile potrivite pentru lucrarea ta.",
        alt: "Femeie cu șorț ștergând o masă de lemn cu o lavetă, lângă un pulverizator din sticlă",
      },
    ],
    also: "Cerințele speciale, frecvența și detaliile proprietății pot fi discutate înainte de ofertă.",
    alsoLink: "Discută cerințele tale",
  },
  about: {
    label: "Despre noi",
    title: "Curățenie atentă, potrivită fiecărui spațiu.",
    paragraphs: [
      "FirstVille Cleaning Services oferă servicii de curățenie rezidențială și comercială în București și împrejurimi — pentru apartamente, case, birouri și spații comerciale.",
      "Poți discuta tipul de curățenie, frecvența și cerințele specifice proprietății. Sunt disponibile curățenie în profunzime, întreținere regulată, curățenie după renovare și soluții de curățenie ecologice.",
    ],
    points: [
      "Locuințe, birouri și spații comerciale",
      "Cerințe discutate pentru spațiul tău",
      "Ofertă gratuită, la cerere",
    ],
    cta: "Solicită o ofertă gratuită",
    imageAlt: "Mână cu mănușă pulverizând o soluție de curățenie pe o suprafață",
  },
  why: {
    label: "De ce FirstVille",
    title: "Servicii clare, detalii discutate.",
    items: [
      {
        title: "Pentru locuințe și spații comerciale",
        text: "Curățenie pentru apartamente, case, birouri și spații comerciale în București și împrejurimi.",
      },
      {
        title: "Atenție la detalii",
        text: "Discutăm zonele importante și cerințele proprietății tale înainte de a pregăti oferta.",
      },
      {
        title: "Servicii adaptate spațiului",
        text: "Poți solicita curățenie în profunzime, întreținere regulată ori curățenie după construcții, în funcție de ce are nevoie spațiul.",
      },
      {
        title: "Ofertă gratuită și soluții ecologice",
        text: "Solicită o ofertă gratuită și discută despre cerințele tale și opțiunile de curățenie ecologice.",
      },
    ],
  },
  process: {
    label: "Cum funcționează",
    title: "Un proces simplu, de la început până la final.",
    steps: [
      {
        title: "Spune-ne ce ai nevoie.",
        text: "Povestește-ne despre proprietate și despre curățenia de care ai nevoie.",
      },
      {
        title: "Primești o ofertă.",
        text: "Discutăm cerințele tale și primești o ofertă gratuită.",
      },
      {
        title: "Stabilim detaliile.",
        text: "Stabilim direct cu tine când și cum are loc curățenia.",
      },
    ],
    cta: "Începe cu o ofertă",
  },
  gallery: {
    label: "Galerie",
    title: "Spații în care e plăcut să intri.",
    note: "Imagini cu caracter ilustrativ.",
    items: [
      { alt: "Living luminos, amenajat în tonuri neutre", caption: "Living" },
      { alt: "Dormitor cu pat făcut și decor în tonuri de verde și neutre", caption: "Dormitor" },
      { alt: "Bucătărie modernă, cu insulă și blat de piatră", caption: "Bucătărie" },
      { alt: "Interior de birou cu mobilier din lemn și posturi de lucru", caption: "Birou" },
      { alt: "Mâini cu mănuși curățând o suprafață cu o lavetă", caption: "Curățenie în lucru" },
    ],
  },
  area: {
    label: "Zona deservită",
    title: "București și zonele din jur.",
    text: "Bucureștiul este zona principală de servicii. Pentru zonele din apropiere, disponibilitatea se confirmă la cerere.",
    cta: "Solicită o ofertă",
    primaryLabel: "Zonă principală",
    city: "București",
    surroundings:
      "Serviciile sunt orientate în principal către București; disponibilitatea în zonele din jur se confirmă individual.",
    availabilityNote: "Verifică zona ta pe WhatsApp înainte de a solicita oferta.",
    whatsappCta: "Verifică zona pe WhatsApp",
    whatsappGreeting:
      "Bună ziua! Aș dori să verific dacă zona mea este acoperită de serviciile FirstVille.",
  },
  faq: {
    label: "Întrebări frecvente",
    title: "Răspunsuri, pe scurt.",
    more: "Nu ai găsit răspunsul?",
    moreLink: "Scrie-ne",
    items: [
      {
        q: "Ce tipuri de servicii de curățenie oferiți?",
        a: "Oferim curățenie rezidențială și comercială: curățenie în profunzime, curățenia birourilor, întreținere regulată și curățenie după construcții.",
      },
      {
        q: "Oferiți servicii pentru locuințe și birouri?",
        a: "Da. Lucrăm atât pentru locuințe — apartamente și case — cât și pentru birouri și spații comerciale.",
      },
      {
        q: "În ce zone activați?",
        a: "Deservim Bucureștiul și zonele limitrofe. Dacă nu ești sigur că zona ta este acoperită, contactează-ne și îți confirmăm.",
      },
      {
        q: "Cum pot solicita o ofertă?",
        a: "Completează formularul de pe această pagină sau scrie-ne pe WhatsApp. Oferta este gratuită.",
      },
      {
        q: "Oferiți servicii de curățenie după renovare?",
        a: "Da, oferim curățenie după construcții și renovări. Pentru detalii despre ce include serviciul în cazul tău, contactează-ne.",
      },
      {
        q: "Pot solicita soluții de curățenie ecologice?",
        a: "Scrie-ne pentru a discuta opțiunile de curățenie ecologice și cerințele lucrării. Produsele folosite se confirmă pentru fiecare lucrare.",
      },
    ],
  },
  contact: {
    label: "Contact",
    title: "Pregătit pentru un spațiu mai curat?",
    text: "Spune-ne de ce ai nevoie și contactează-ne pentru o ofertă gratuită.",
    channelsTitle: "Contact direct",
    whatsapp: "WhatsApp",
    whatsappAction: "Scrie-ne pe WhatsApp",
    phone: "Telefon",
    email: "E-mail",
    notConfigured: "În curs de configurare",
    notConfiguredNotice: {
      whatsapp: "Demo: numărul de WhatsApp nu a fost configurat încă.",
      phone:
        "Demo: numărul de telefon nu a fost configurat încă. Până atunci, scrie-ne pe WhatsApp.",
      email:
        "Demo: adresa de e-mail nu a fost configurată încă. Până atunci, scrie-ne pe WhatsApp.",
    },
    areaLine: "București și împrejurimi",
    form: {
      title: "Solicită o ofertă gratuită",
      hint: "Câmpurile marcate cu * sunt obligatorii.",
      name: "Nume",
      namePlaceholder: "Numele tău",
      phone: "Număr de telefon",
      phonePlaceholder: "07xx xxx xxx",
      service: "Tipul serviciului",
      servicePlaceholder: "Alege serviciul",
      propertyType: "Tipul proprietății",
      propertyPlaceholder: "Alege tipul",
      surface: "Suprafața aproximativă",
      surfacePlaceholder: "ex. 80",
      surfaceUnit: "m²",
      location: "Oraș / zonă",
      locationPlaceholder: "București sau localitatea ta",
      preferredDate: "Data preferată",
      optional: "opțional",
      message: "Mesaj suplimentar",
      messagePlaceholder: "Detalii utile: numărul de camere, cerințe speciale…",
      submit: "Solicită oferta",
      privacy:
        "Acest site nu trimite solicitarea către FirstVille. WhatsApp se deschide cu mesajul pregătit; apasă „Trimite” pentru a-l trimite.",
      errorSummary: "Verifică, te rugăm, câmpurile marcate.",
    },
    errors: {
      required: "Acest câmp este obligatoriu.",
      tooShort: "Textul este prea scurt.",
      tooLong: "Textul este prea lung.",
      invalidPhone: "Introdu un număr de telefon valid.",
      invalidSurface: "Introdu suprafața în metri pătrați, doar cifre.",
      invalidDate: "Introdu o dată validă.",
    },
    result: {
      readyTitle: "Mesajul tău este pregătit.",
      readyText:
        "Solicitarea ta de ofertă este pregătită; aceasta nu confirmă o rezervare. Dacă WhatsApp nu s-a deschis automat, folosește linkul de mai jos, apoi apasă „Trimite” în WhatsApp.",
      open: "Deschide WhatsApp",
    },
    message: {
      greeting: "Bună ziua! Aș dori o ofertă pentru servicii de curățenie.",
      name: "Nume",
      phone: "Telefon",
      service: "Serviciu",
      propertyType: "Tipul proprietății",
      surface: "Suprafața aproximativă",
      location: "Locație",
      preferredDate: "Data preferată",
      message: "Mesaj",
    },
    directGreeting:
      "Bună ziua! Aș dori mai multe informații despre serviciile de curățenie FirstVille.",
  },
  serviceNames: {
    residential: "Curățenie rezidențială",
    office: "Curățenie birouri",
    commercial: "Curățenie spații comerciale",
    deep: "Curățenie în profunzime",
    maintenance: "Întreținere regulată",
    postConstruction: "Curățenie după construcții",
    eco: "Soluții de curățenie ecologice",
  } satisfies Record<ServiceId, string>,
  propertyNames: {
    apartment: "Apartament",
    house: "Casă",
    office: "Birou",
    commercial: "Spațiu comercial",
    other: "Altul",
  } satisfies Record<PropertyId, string>,
  footer: {
    description:
      "Servicii de curățenie rezidențială și comercială în București și zonele limitrofe, cu accent pe soluții ecologice.",
    servicesTitle: "Servicii",
    contactTitle: "Contact",
    areaTitle: "Zona deservită",
    area: "București și împrejurimi",
    quote: "Solicită o ofertă",
    languageTitle: "Limbă",
    rights: "Toate drepturile rezervate.",
    backToTop: "Înapoi sus",
  },
  notFound: {
    title: "Pagina nu a fost găsită",
    text: "Pagina pe care o cauți nu există sau a fost mutată.",
    home: "Înapoi la prima pagină",
  },
};

export type Content = typeof ro;

const en: Content = {
  meta: {
    title: "Cleaning Services in Bucharest and Nearby Areas | FirstVille",
    description:
      "Professional cleaning for homes, offices and commercial spaces in Bucharest. Deep, regular and post-renovation cleaning. Request a free quote.",
  },
  nav: {
    home: "Home",
    services: "Services",
    about: "About us",
    contact: "Contact",
    cta: "Request a quote",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menuTitle: "Menu",
    language: "Language",
    skip: "Skip to content",
    primary: "Main navigation",
  },
  hero: {
    label: "Professional cleaning services",
    title: "Professional cleaning. Care for your space.",
    text: "Professional cleaning services for homes and commercial spaces in Bucharest and surrounding areas.",
    primary: "Request a free quote",
    secondary: "Discover our services",
    facts: ["Bucharest and surroundings", "Homes and commercial spaces", "Free quote"],
    imageAlt: "A woman in workwear wiping a kitchen worktop with a cloth in an apartment",
    imageNote: "Illustrative photo; it does not show FirstVille staff.",
  },
  services: {
    label: "Services",
    title: "Cleaning adapted to your space.",
    text: "From regular maintenance to deep cleaning, we discuss what your home or commercial space needs.",
    link: "Request a quote",
    imageNote:
      "Illustrative photos; they do not show FirstVille staff or work carried out by the company.",
    items: [
      {
        id: "residential",
        title: "Residential cleaning",
        text: "Cleaning for apartments and houses, with requirements discussed for each space.",
        alt: "A person vacuuming a carpet indoors",
      },
      {
        id: "commercial",
        title: "Office and commercial cleaning",
        text: "Cleaning for offices and commercial spaces, with details discussed for the property.",
        alt: "A man in workwear mopping the floor with a flat mop in an office",
      },
      {
        id: "deep",
        title: "Deep cleaning",
        text: "Thorough cleaning for spaces that need extra attention.",
        alt: "Gloved hands cleaning a surface with a sponge and spray bottle",
      },
      {
        id: "postConstruction",
        title: "Post-construction cleaning",
        text: "Cleaning after renovation or construction, adapted to the space and its requirements.",
        alt: "An industrial vacuum cleaner in a room undergoing renovation",
      },
      {
        id: "maintenance",
        title: "Regular maintenance",
        text: "Regular cleaning for homes, offices and commercial spaces.",
        alt: "A person wiping a table with a cloth",
      },
      {
        id: "eco",
        title: "Ecological cleaning solutions",
        text: "Ask us about ecological solutions and the options suited to your cleaning needs.",
        alt: "A woman in an apron wiping a wooden table with a cloth, next to a glass spray bottle",
      },
    ],
    also: "Special requirements, cleaning frequency and property details can be discussed before a quote.",
    alsoLink: "Discuss your requirements",
  },
  about: {
    label: "About us",
    title: "Attentive cleaning for every space.",
    paragraphs: [
      "FirstVille Cleaning Services provides residential and commercial cleaning in Bucharest and surrounding areas — for apartments, houses, offices and commercial spaces.",
      "You can discuss the type and frequency of cleaning and the specific requirements of your property. Services include deep cleaning, regular maintenance, post-renovation cleaning and ecological cleaning solutions.",
    ],
    points: [
      "Homes, offices and commercial spaces",
      "Requirements discussed for your space",
      "Free quote on request",
    ],
    cta: "Request a free quote",
    imageAlt: "Gloved hand spraying a cleaning solution onto a surface",
  },
  why: {
    label: "Why FirstVille",
    title: "Clear services. Details discussed.",
    items: [
      {
        title: "For homes and commercial spaces",
        text: "Cleaning for apartments, houses, offices and commercial spaces in Bucharest and nearby areas.",
      },
      {
        title: "Attention to detail",
        text: "We discuss the areas and requirements that matter for your property before preparing a quote.",
      },
      {
        title: "Services adapted to your space",
        text: "Ask about deep cleaning, regular maintenance or post-construction cleaning based on what your space needs.",
      },
      {
        title: "Free quote and ecological options",
        text: "Request a free quote and discuss your requirements and ecological cleaning options.",
      },
    ],
  },
  process: {
    label: "How it works",
    title: "A simple process, from start to finish.",
    steps: [
      {
        title: "Tell us what you need.",
        text: "Tell us about your property and your cleaning requirements.",
      },
      {
        title: "Receive a quote.",
        text: "We discuss your requirements and you receive a free quote.",
      },
      {
        title: "We settle the details.",
        text: "We arrange directly with you when and how the cleaning takes place.",
      },
    ],
    cta: "Start with a quote",
  },
  gallery: {
    label: "Gallery",
    title: "Spaces that feel good to walk into.",
    note: "Illustrative images.",
    items: [
      {
        alt: "Bright living room furnished in neutral tones",
        caption: "Living room",
      },
      { alt: "Tidy bedroom with a made bed in neutral-toned linen", caption: "Bedroom" },
      {
        alt: "Modern kitchen with a central island and stone worktop",
        caption: "Kitchen",
      },
      { alt: "Office interior with wood accents and workstations", caption: "Office" },
      { alt: "Gloved hands cleaning a surface with a cloth", caption: "Cleaning in action" },
    ],
  },
  area: {
    label: "Service area",
    title: "Bucharest and nearby areas.",
    text: "Bucharest is the primary service area. Availability in surrounding areas is confirmed on request.",
    cta: "Request a quote",
    primaryLabel: "Primary service area",
    city: "Bucharest",
    surroundings:
      "Services focus on Bucharest; availability in nearby areas is confirmed individually.",
    availabilityNote: "Check your area on WhatsApp before requesting a quote.",
    whatsappCta: "Check your area on WhatsApp",
    whatsappGreeting:
      "Hello! I would like to check whether my area is covered by FirstVille services.",
  },
  faq: {
    label: "Frequently asked questions",
    title: "Answers, in brief.",
    more: "Didn't find your answer?",
    moreLink: "Message us",
    items: [
      {
        q: "What types of cleaning services do you offer?",
        a: "We offer residential and commercial cleaning: deep cleaning, office cleaning, regular maintenance and post-construction cleaning.",
      },
      {
        q: "Do you clean both homes and offices?",
        a: "Yes. We work for homes — apartments and houses — as well as offices and commercial spaces.",
      },
      {
        q: "Which areas do you cover?",
        a: "We serve Bucharest and its surrounding areas. If you are not sure your area is covered, contact us and we will confirm.",
      },
      {
        q: "How can I request a quote?",
        a: "Fill in the form on this page or message us on WhatsApp. The quote is free.",
      },
      {
        q: "Do you offer cleaning after renovation?",
        a: "Yes, we offer cleaning after construction and renovation work. For details on what the service includes in your case, contact us.",
      },
      {
        q: "Can I ask about ecological cleaning options?",
        a: "Contact us to discuss ecological cleaning options and your job requirements. Products are confirmed for each job.",
      },
    ],
  },
  contact: {
    label: "Contact",
    title: "Ready for a cleaner space?",
    text: "Tell us what you need and contact us for a free quote.",
    channelsTitle: "Direct contact",
    whatsapp: "WhatsApp",
    whatsappAction: "Message us on WhatsApp",
    phone: "Phone",
    email: "Email",
    notConfigured: "Not configured yet",
    notConfiguredNotice: {
      whatsapp: "Demo: the WhatsApp number has not been configured yet.",
      phone:
        "Demo: the phone number has not been configured yet. Until then, message us on WhatsApp.",
      email:
        "Demo: the email address has not been configured yet. Until then, message us on WhatsApp.",
    },
    areaLine: "Bucharest and surrounding areas",
    form: {
      title: "Request a free quote",
      hint: "Fields marked with * are required.",
      name: "Name",
      namePlaceholder: "Your name",
      phone: "Phone number",
      phonePlaceholder: "07xx xxx xxx",
      service: "Type of service",
      servicePlaceholder: "Choose a service",
      propertyType: "Type of property",
      propertyPlaceholder: "Choose a type",
      surface: "Approximate surface",
      surfacePlaceholder: "e.g. 80",
      surfaceUnit: "m²",
      location: "Town / area",
      locationPlaceholder: "Bucharest or your locality",
      preferredDate: "Preferred date",
      optional: "optional",
      message: "Additional message",
      messagePlaceholder: "Useful details: number of rooms, special requests…",
      submit: "Request the quote",
      privacy:
        "This site does not submit your request to FirstVille. WhatsApp opens with the message prepared; press “Send” to share it.",
      errorSummary: "Please check the highlighted fields.",
    },
    errors: {
      required: "This field is required.",
      tooShort: "This text is too short.",
      tooLong: "This text is too long.",
      invalidPhone: "Enter a valid phone number.",
      invalidSurface: "Enter the surface in square metres, digits only.",
      invalidDate: "Enter a valid date.",
    },
    result: {
      readyTitle: "Your message is ready.",
      readyText:
        "Your quote request is ready; this does not confirm a booking. If WhatsApp did not open automatically, use the link below, then press “Send” in WhatsApp.",
      open: "Open WhatsApp",
    },
    message: {
      greeting: "Hello! I would like a quote for cleaning services.",
      name: "Name",
      phone: "Phone",
      service: "Service",
      propertyType: "Type of property",
      surface: "Approximate surface",
      location: "Location",
      preferredDate: "Preferred date",
      message: "Message",
    },
    directGreeting: "Hello! I would like more information about FirstVille's cleaning services.",
  },
  serviceNames: {
    residential: "Residential cleaning",
    office: "Office cleaning",
    commercial: "Commercial cleaning",
    deep: "Deep cleaning",
    maintenance: "Regular maintenance",
    postConstruction: "Post-construction cleaning",
    eco: "Ecological cleaning solutions",
  },
  propertyNames: {
    apartment: "Apartment",
    house: "House",
    office: "Office",
    commercial: "Commercial space",
    other: "Other",
  },
  footer: {
    description:
      "Residential and commercial cleaning in Bucharest and its surrounding areas, with a focus on ecological solutions.",
    servicesTitle: "Services",
    contactTitle: "Contact",
    areaTitle: "Service area",
    area: "Bucharest and surrounding areas",
    quote: "Request a quote",
    languageTitle: "Language",
    rights: "All rights reserved.",
    backToTop: "Back to top",
  },
  notFound: {
    title: "Page not found",
    text: "The page you are looking for does not exist or has been moved.",
    home: "Back to the home page",
  },
};

export const content: Record<Lang, Content> = { ro, en };
