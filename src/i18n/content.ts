export type Lang = "ro" | "en";

export type ServiceId =
  | "residential"
  | "office"
  | "commercial"
  | "deep"
  | "maintenance"
  | "postConstruction";

export type PropertyId = "apartment" | "house" | "office" | "commercial" | "other";

export const serviceIds: readonly ServiceId[] = [
  "residential",
  "office",
  "commercial",
  "deep",
  "maintenance",
  "postConstruction",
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
    title: "FirstVille Cleaning Services — Servicii de curățenie în București",
    description:
      "Servicii profesionale de curățenie pentru locuințe, birouri și spații comerciale în București și împrejurimi. Soluții ecologice. Solicită o ofertă gratuită.",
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
    title: "Un spațiu curat. O stare de bine.",
    text: "Servicii profesionale de curățenie pentru locuințe și spații comerciale în București și împrejurimi.",
    primary: "Solicită o ofertă gratuită",
    secondary: "Descoperă serviciile",
    facts: ["București și împrejurimi", "Locuințe și spații comerciale", "Ofertă gratuită"],
    imageAlt: "Living luminos și impecabil într-un apartament contemporan",
  },
  services: {
    label: "Servicii",
    title: "Curățenie făcută cu atenție.",
    text: "Fiecare spațiu merită atenție. Descoperă serviciile noastre de curățenie adaptate nevoilor tale.",
    link: "Solicită o ofertă",
    items: [
      {
        id: "residential" as ServiceId,
        title: "Curățenie rezidențială",
        text: "Curățenie profesională pentru case și apartamente, ca să te bucuri de un cămin îngrijit.",
        alt: "Bucătărie modernă, curată, cu blat liber și lumină naturală",
      },
      {
        id: "office" as ServiceId,
        title: "Curățenie birouri",
        text: "Soluții de curățenie pentru birouri și spații comerciale, pentru un mediu de lucru ordonat.",
        alt: "Birou modern, ordonat, cu posturi de lucru curate",
      },
      {
        id: "deep" as ServiceId,
        title: "Curățenie în profunzime",
        text: "Curățenie temeinică pentru spațiile care au nevoie de mai multă atenție.",
        alt: "Mână cu mănușă ștergând o chiuvetă albă cu o lavetă din microfibră",
      },
      {
        id: "postConstruction" as ServiceId,
        title: "Curățenie după construcții",
        text: "Curățenie după lucrări de renovare și construcție, pentru un spațiu gata de folosit.",
        alt: "Cameră proaspăt renovată, cu parchet curat și pereți albi",
      },
    ],
    also: "Oferim și curățenie regulată de întreținere, pentru locuințe și spații comerciale.",
    alsoLink: "Întreabă-ne despre întreținerea regulată",
  },
  about: {
    label: "Despre noi",
    title: "Mai mult decât curățenie. Grijă pentru spațiul tău.",
    paragraphs: [
      "FirstVille Cleaning Services oferă soluții de curățenie rezidențială și comercială în București și în zonele limitrofe — de la apartamente și case, la birouri și spații comerciale.",
      "Ne specializăm în curățenie în profunzime, curățenia birourilor, întreținere regulată și curățenie după construcții. Punem accent pe soluții de curățenie ecologice și adaptăm fiecare serviciu la spațiul și la programul tău.",
    ],
    points: ["Locuințe și spații comerciale", "Soluții de curățenie ecologice", "Ofertă gratuită, la cerere"],
    cta: "Solicită o ofertă gratuită",
    imageAlt: "Sticlă cu pulverizator, lavete împăturite, perie din lemn și o ramură de eucalipt",
  },
  why: {
    label: "De ce FirstVille",
    title: "Ce găsești la noi.",
    items: [
      {
        title: "Servicii rezidențiale și comerciale",
        text: "Aceeași echipă pentru acasă și pentru birou: apartamente, case, birouri și spații comerciale.",
      },
      {
        title: "Soluții de curățenie ecologice",
        text: "Ne orientăm către soluții de curățenie ecologice, cu grijă pentru spațiul în care trăiești și lucrezi.",
      },
      {
        title: "Servicii adaptate nevoilor tale",
        text: "De la o curățenie în profunzime la întreținere regulată — stabilim împreună ce are nevoie spațiul tău.",
      },
      {
        title: "Ofertă gratuită",
        text: "Ne spui ce ai nevoie și primești o ofertă gratuită. Fiabil și accesibil, așa cum ne dorim să fim.",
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
      { alt: "Living proaspăt curățat, cu fotoliu crem și măsuță din lemn", caption: "Living" },
      { alt: "Dormitor liniștit, cu pat făcut și lenjerie albă și verde", caption: "Dormitor" },
      { alt: "Aspirator, mop plat și găleată așezate ordonat într-un hol", caption: "Echipamente" },
      { alt: "Sală de ședințe impecabilă, cu masă lungă din lemn", caption: "Sală de ședințe" },
      { alt: "Chiuvetă albă ștearsă cu o lavetă din microfibră", caption: "Atenție la detalii" },
    ],
  },
  area: {
    label: "Zona deservită",
    title: "Suntem în București și împrejurimi.",
    text: "Deservim Bucureștiul și zonele limitrofe. Dacă nu ești sigur că ajungem și la tine, scrie-ne și îți confirmăm.",
    cta: "Verifică zona ta",
    city: "București",
    surroundings: "Împrejurimi",
    mapAlt: "Reprezentare stilizată a zonei deservite: București și împrejurimi",
    mapTitle: "Hartă FirstVille Cleaning Services",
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
        q: "Folosiți soluții de curățenie ecologice?",
        a: "FirstVille pune accent pe soluții de curățenie ecologice. Pentru detalii despre produsele folosite la lucrarea ta, contactează-ne.",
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
      phone: "Demo: numărul de telefon nu a fost configurat încă. Până atunci, scrie-ne pe WhatsApp.",
      email: "Demo: adresa de e-mail nu a fost configurată încă. Până atunci, scrie-ne pe WhatsApp.",
    },
    availability: "Program anunțat: 24 de ore",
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
      area: "Zona / localitatea",
      areaPlaceholder: "ex. Sector 2, Voluntari",
      propertyType: "Tipul proprietății",
      propertyPlaceholder: "Alege tipul",
      surface: "Suprafața aproximativă",
      surfacePlaceholder: "ex. 80",
      surfaceUnit: "m²",
      optional: "opțional",
      message: "Mesaj suplimentar",
      messagePlaceholder: "Detalii utile: număr de camere, data dorită, cerințe speciale…",
      submit: "Solicită oferta",
      privacy: "Datele rămân pe dispozitivul tău până când trimiți mesajul din WhatsApp.",
      errorSummary: "Verifică, te rugăm, câmpurile marcate.",
    },
    errors: {
      required: "Acest câmp este obligatoriu.",
      tooShort: "Textul este prea scurt.",
      tooLong: "Textul este prea lung.",
      invalidPhone: "Introdu un număr de telefon valid.",
      invalidSurface: "Introdu suprafața în metri pătrați, doar cifre.",
    },
    result: {
      readyTitle: "Mesajul tău este pregătit.",
      readyText:
        "Am deschis WhatsApp cu detaliile completate. Apasă „Trimite” în WhatsApp pentru a ne transmite cererea.",
      demoTitle: "Demo: mesajul nu a fost trimis.",
      demoText:
        "Numărul de WhatsApp al firmei nu a fost configurat încă. Mai jos este mesajul care ar fi fost pregătit.",
      preview: "Mesajul pregătit",
      open: "Deschide WhatsApp",
      copy: "Copiază mesajul",
      copied: "Mesaj copiat",
      again: "Trimite altă cerere",
    },
    message: {
      greeting: "Bună ziua! Aș dori o ofertă pentru servicii de curățenie.",
      name: "Nume",
      phone: "Telefon",
      service: "Serviciu",
      area: "Zona / localitatea",
      propertyType: "Tipul proprietății",
      surface: "Suprafața aproximativă",
      message: "Mesaj",
    },
    directGreeting: "Bună ziua! Aș dori mai multe informații despre serviciile de curățenie FirstVille.",
  },
  serviceNames: {
    residential: "Curățenie rezidențială",
    office: "Curățenie birouri",
    commercial: "Curățenie spații comerciale",
    deep: "Curățenie în profunzime",
    maintenance: "Întreținere regulată",
    postConstruction: "Curățenie după construcții",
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
    title: "FirstVille Cleaning Services — Cleaning services in Bucharest",
    description:
      "Professional cleaning for homes, offices and commercial spaces in Bucharest and surrounding areas. Ecological solutions. Request a free quote.",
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
    title: "A clean space. A sense of well-being.",
    text: "Professional cleaning services for homes and commercial spaces in Bucharest and surrounding areas.",
    primary: "Request a free quote",
    secondary: "Discover our services",
    facts: ["Bucharest and surroundings", "Homes and commercial spaces", "Free quote"],
    imageAlt: "Bright, spotless living room in a contemporary apartment",
  },
  services: {
    label: "Services",
    title: "Cleaning done with care.",
    text: "Every space deserves attention. Discover our cleaning services, adapted to your needs.",
    link: "Request a quote",
    items: [
      {
        id: "residential",
        title: "Residential cleaning",
        text: "Professional cleaning for houses and apartments, so you can enjoy a well-kept home.",
        alt: "Clean modern kitchen with a clear worktop and natural light",
      },
      {
        id: "office",
        title: "Office cleaning",
        text: "Cleaning solutions for offices and commercial spaces, for an orderly place to work.",
        alt: "Tidy modern office with clean workstations",
      },
      {
        id: "deep",
        title: "Deep cleaning",
        text: "Thorough cleaning for spaces that need extra attention.",
        alt: "Gloved hand wiping a white washbasin with a microfibre cloth",
      },
      {
        id: "postConstruction",
        title: "Post-construction cleaning",
        text: "Cleaning after renovation and construction work, for a space that is ready to use.",
        alt: "Freshly renovated room with a clean wooden floor and white walls",
      },
    ],
    also: "We also offer regular maintenance cleaning for homes and commercial spaces.",
    alsoLink: "Ask us about regular maintenance",
  },
  about: {
    label: "About us",
    title: "More than cleaning. Care for your space.",
    paragraphs: [
      "FirstVille Cleaning Services offers residential and commercial cleaning in Bucharest and the surrounding areas — from apartments and houses to offices and commercial spaces.",
      "We specialise in deep cleaning, office cleaning, regular maintenance and post-construction cleaning. We favour ecological cleaning solutions and adapt every service to your space and your schedule.",
    ],
    points: ["Homes and commercial spaces", "Ecological cleaning solutions", "Free quote on request"],
    cta: "Request a free quote",
    imageAlt: "Spray bottle, folded cloths, a wooden brush and a sprig of eucalyptus",
  },
  why: {
    label: "Why FirstVille",
    title: "What you can expect.",
    items: [
      {
        title: "Residential and commercial services",
        text: "One team for home and work: apartments, houses, offices and commercial spaces.",
      },
      {
        title: "Ecological cleaning solutions",
        text: "We favour ecological cleaning solutions, with care for the space you live and work in.",
      },
      {
        title: "Services adapted to your needs",
        text: "From a deep clean to regular maintenance — we agree together on what your space needs.",
      },
      {
        title: "Free quote",
        text: "Tell us what you need and receive a free quote. Reliable and affordable, as we aim to be.",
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
      { alt: "Freshly cleaned living room with a cream armchair and a wooden coffee table", caption: "Living room" },
      { alt: "Calm bedroom with a made bed and white and green linen", caption: "Bedroom" },
      { alt: "Vacuum cleaner, flat mop and bucket arranged neatly in a hallway", caption: "Equipment" },
      { alt: "Immaculate meeting room with a long wooden table", caption: "Meeting room" },
      { alt: "White washbasin wiped with a microfibre cloth", caption: "Attention to detail" },
    ],
  },
  area: {
    label: "Service area",
    title: "We are in Bucharest and surrounding areas.",
    text: "We serve Bucharest and its surrounding areas. If you are not sure we cover your location, message us and we will confirm.",
    cta: "Check your area",
    city: "Bucharest",
    surroundings: "Surrounding areas",
    mapAlt: "Stylised illustration of the service area: Bucharest and its surroundings",
    mapTitle: "FirstVille Cleaning Services map",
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
        q: "Do you use ecological cleaning solutions?",
        a: "FirstVille favours ecological cleaning solutions. For details about the products used for your job, contact us.",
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
      phone: "Demo: the phone number has not been configured yet. Until then, message us on WhatsApp.",
      email: "Demo: the email address has not been configured yet. Until then, message us on WhatsApp.",
    },
    availability: "Advertised hours: 24 hours",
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
      area: "Area / town",
      areaPlaceholder: "e.g. Sector 2, Voluntari",
      propertyType: "Type of property",
      propertyPlaceholder: "Choose a type",
      surface: "Approximate surface",
      surfacePlaceholder: "e.g. 80",
      surfaceUnit: "m²",
      optional: "optional",
      message: "Additional message",
      messagePlaceholder: "Useful details: number of rooms, preferred date, special requests…",
      submit: "Request the quote",
      privacy: "Your details stay on your device until you send the message from WhatsApp.",
      errorSummary: "Please check the highlighted fields.",
    },
    errors: {
      required: "This field is required.",
      tooShort: "This text is too short.",
      tooLong: "This text is too long.",
      invalidPhone: "Enter a valid phone number.",
      invalidSurface: "Enter the surface in square metres, digits only.",
    },
    result: {
      readyTitle: "Your message is ready.",
      readyText:
        "We opened WhatsApp with your details filled in. Press “Send” in WhatsApp to pass your request on to us.",
      demoTitle: "Demo: the message was not sent.",
      demoText:
        "The company's WhatsApp number has not been configured yet. Below is the message that would have been prepared.",
      preview: "Prepared message",
      open: "Open WhatsApp",
      copy: "Copy the message",
      copied: "Message copied",
      again: "Send another request",
    },
    message: {
      greeting: "Hello! I would like a quote for cleaning services.",
      name: "Name",
      phone: "Phone",
      service: "Service",
      area: "Area / town",
      propertyType: "Type of property",
      surface: "Approximate surface",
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
