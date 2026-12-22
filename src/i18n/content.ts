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
  demoNotice: "Demo, nu este site-ul oficial FirstVille",
  meta: {
    title: "Firmă de curățenie în București | FirstVille",
    description:
      "Curățenie pentru apartamente, case, birouri și spații comerciale în București și împrejurimi. Spui ce ai de curățat și primești un preț gratuit pe WhatsApp.",
  },
  nav: {
    services: "Servicii",
    how: "Cum lucrăm",
    area: "Unde venim",
    faq: "Întrebări",
    cta: "Cere preț",
    openMenu: "Deschide meniul",
    closeMenu: "Închide meniul",
    menuTitle: "Meniu",
    language: "Limbă",
    skip: "Sari la conținut",
    primary: "Navigare principală",
  },
  hero: {
    title: "Facem curat la tine acasă sau la birou.",
    text: "Apartamente, case, birouri și spații comerciale din București și împrejurimi. Ne spui ce ai de curățat și îți dăm un preț, gratuit.",
    primary: "Cere un preț",
    secondary: "Scrie pe WhatsApp",
    imageAlt: "Mâini cu mănuși curățând o suprafață cu un șervet și un pulverizator",
  },
  services: {
    title: "Ce curățăm",
    text: "Alege ce te interesează și trecem serviciul direct în cerere.",
    link: "Cere preț",
    items: [
      {
        id: "residential" as ServiceId,
        title: "Apartamente și case",
        text: "Curățenie în locuință, după cum ai nevoie.",
        alt: "Persoană aspirând un covor",
      },
      {
        id: "commercial" as ServiceId,
        title: "Birouri și spații comerciale",
        text: "Pentru firme, magazine și alte spații de lucru.",
        alt: "Birou cu mese și scaune, pardoseală curată",
      },
      {
        id: "deep" as ServiceId,
        title: "Curățenie generală",
        text: "În profunzime, când o întreținere obișnuită nu mai ajunge.",
        alt: "Mâini cu mănuși galbene, cu burete și soluție de curățat",
      },
      {
        id: "postConstruction" as ServiceId,
        title: "După constructor",
        text: "Praful și urmele rămase după renovare sau construcție.",
        alt: "Aspirator industrial într-o cameră în renovare",
      },
      {
        id: "maintenance" as ServiceId,
        title: "Întreținere regulată",
        text: "Venim periodic, la intervalul pe care îl stabilim împreună.",
        alt: "Mână ștergând o masă cu o lavetă",
      },
      {
        id: "eco" as ServiceId,
        title: "Curățenie cu soluții ecologice",
        text: "Spune-ne dacă preferi produse ecologice și discutăm opțiunile.",
        alt: "Bucătărie albă cu blat de piatră",
      },
    ],
  },
  how: {
    title: "Cum lucrăm",
    steps: [
      {
        title: "Ne scrii",
        text: "Completezi cererea de mai sus sau ne trimiți un mesaj pe WhatsApp.",
      },
      {
        title: "Primești prețul",
        text: "Ne uităm la suprafață și la ce ai nevoie. Dacă lipsește ceva, te întrebăm.",
      },
      {
        title: "Stabilim ziua",
        text: "Dacă ești de acord cu prețul, alegem împreună data și ora.",
      },
    ],
  },
  area: {
    title: "Unde venim",
    text: "Lucrăm în principal în București. Pentru Ilfov și localitățile apropiate, întreabă-ne și îți confirmăm.",
    places: ["Sector 1", "Sector 2", "Sector 3", "Sector 4", "Sector 5", "Sector 6"],
    cta: "Întreabă dacă ajungem la tine",
    whatsappGreeting: "Bună ziua! Ajungeți și în zona mea? Sunt în ",
    imageAlt: "Living luminos și ordonat",
  },
  faq: {
    title: "Întrebări dese",
    items: [
      {
        q: "Cât costă?",
        a: "Depinde de suprafață, de tipul de curățenie și de starea spațiului. Prețul îl primești gratuit, înainte să stabilim ceva.",
      },
      {
        q: "Lucrați și la firme?",
        a: "Da. Curățăm birouri și spații comerciale, pe lângă apartamente și case.",
      },
      {
        q: "Faceți curățenie după renovare?",
        a: "Da. Spune-ne ce lucrări s-au făcut și cât de mare e spațiul.",
      },
      {
        q: "Trimiterea cererii înseamnă că am făcut o programare?",
        a: "Nu. E doar o cerere de preț. Programarea se face după ce vorbim și ești de acord.",
      },
      {
        q: "Ce se întâmplă cu datele mele?",
        a: "Site-ul nu le salvează. Se pregătește un mesaj în WhatsApp, iar tu hotărăști dacă îl trimiți.",
      },
    ],
  },
  contact: {
    title: "Cere un preț",
    text: "Durează cam un minut. La final se deschide WhatsApp cu mesajul gata scris.",
    whatsappAction: "Scrie pe WhatsApp",
    form: {
      name: "Numele tău",
      phone: "Telefon",
      phonePlaceholder: "07xx xxx xxx",
      service: "Ce fel de curățenie?",
      propertyType: "Ce fel de spațiu?",
      surface: "Suprafața (m²)",
      surfacePlaceholder: "ex. 65",
      focus: "La ce să fim atenți?",
      focusOptions: ["Bucătărie", "Baie", "Geamuri", "Pardoseli", "Electrocasnice"],
      location: "Zona",
      locationPlaceholder: "ex. Sector 3",
      preferredDate: "Ziua preferată",
      optional: "opțional",
      message: "Altceva de știut?",
      messagePlaceholder: "ex. 2 camere, avem o pisică",
      submit: "Deschide în WhatsApp",
      privacy: "Nimic nu pleacă până nu apeși „Trimite” în WhatsApp.",
      preview: "Așa va arăta mesajul tău",
      errorSummary: "Mai sunt câteva câmpuri de completat.",
    },
    errors: {
      required: "Completează acest câmp.",
      tooShort: "Textul este prea scurt.",
      tooLong: "Textul este prea lung.",
      invalidPhone: "Numărul de telefon nu pare corect.",
      invalidSurface: "Scrie doar cifre, de exemplu 65.",
      invalidDate: "Data nu este validă.",
    },
    result: {
      readyTitle: "Mesajul e pregătit.",
      readyText: "Dacă WhatsApp nu s-a deschis singur, apasă mai jos și apoi „Trimite”.",
      open: "Deschide WhatsApp",
    },
    message: {
      greeting: "Bună ziua! Aș dori un preț pentru curățenie.",
      name: "Nume",
      phone: "Telefon",
      service: "Serviciu",
      propertyType: "Spațiu",
      surface: "Suprafață",
      focus: "Atenție la",
      location: "Zona",
      preferredDate: "Ziua preferată",
      message: "Detalii",
    },
    directGreeting: "Bună ziua! Aș dori câteva detalii despre curățenie.",
  },
  serviceNames: {
    residential: "Locuință",
    office: "Birou",
    commercial: "Birouri și comercial",
    deep: "Curățenie generală",
    maintenance: "Întreținere regulată",
    postConstruction: "După constructor",
    eco: "Cu soluții ecologice",
  } satisfies Record<ServiceId, string>,
  propertyNames: {
    apartment: "Apartament",
    house: "Casă",
    office: "Birou",
    commercial: "Spațiu comercial",
    other: "Altceva",
  } satisfies Record<PropertyId, string>,
  footer: {
    description: "Curățenie pentru locuințe și firme în București și împrejurimi.",
    photos: "Fotografiile sunt ilustrative și nu prezintă echipa sau lucrările FirstVille.",
    rights: "Toate drepturile rezervate.",
    backToTop: "Sus",
  },
  notFound: {
    title: "Pagina nu a fost găsită",
    text: "Pagina pe care o cauți nu există sau a fost mutată.",
    home: "Înapoi la prima pagină",
  },
};

export type Content = typeof ro;

const en: Content = {
  demoNotice: "Demo, not the official FirstVille website",
  meta: {
    title: "Cleaning company in Bucharest | FirstVille",
    description:
      "Cleaning for flats, houses, offices and commercial spaces in and around Bucharest. Tell us what needs cleaning and get a free price on WhatsApp.",
  },
  nav: {
    services: "Services",
    how: "How it works",
    area: "Where we go",
    faq: "Questions",
    cta: "Get a price",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menuTitle: "Menu",
    language: "Language",
    skip: "Skip to content",
    primary: "Main navigation",
  },
  hero: {
    title: "We clean your home or your office.",
    text: "Flats, houses, offices and commercial spaces in and around Bucharest. Tell us what needs cleaning and we give you a price, free.",
    primary: "Get a price",
    secondary: "Message on WhatsApp",
    imageAlt: "Gloved hands cleaning a surface with a cloth and spray bottle",
  },
  services: {
    title: "What we clean",
    text: "Pick one and we add it to your request.",
    link: "Get a price",
    items: [
      {
        id: "residential",
        title: "Flats and houses",
        text: "Home cleaning, based on what you need.",
        alt: "A person vacuuming a rug",
      },
      {
        id: "commercial",
        title: "Offices and shops",
        text: "For companies, shops and other workplaces.",
        alt: "Office with desks, chairs and a clean floor",
      },
      {
        id: "deep",
        title: "Deep cleaning",
        text: "When regular upkeep is no longer enough.",
        alt: "Hands in yellow gloves with a sponge and spray",
      },
      {
        id: "postConstruction",
        title: "After building work",
        text: "The dust and marks left by renovation or construction.",
        alt: "Industrial vacuum in a room under renovation",
      },
      {
        id: "maintenance",
        title: "Regular cleaning",
        text: "We come back at the interval we agree on.",
        alt: "A hand wiping a table with a cloth",
      },
      {
        id: "eco",
        title: "Cleaning with eco products",
        text: "Tell us if you prefer eco products and we talk through the options.",
        alt: "White kitchen with a stone worktop",
      },
    ],
  },
  how: {
    title: "How it works",
    steps: [
      { title: "You write to us", text: "Fill in the request above or send a WhatsApp message." },
      {
        title: "You get a price",
        text: "We look at the size and what you need. If something is missing, we ask.",
      },
      {
        title: "We pick a day",
        text: "If the price works for you, we choose the date and time together.",
      },
    ],
  },
  area: {
    title: "Where we go",
    text: "We work mainly in Bucharest. For Ilfov and nearby towns, ask and we will confirm.",
    places: ["Sector 1", "Sector 2", "Sector 3", "Sector 4", "Sector 5", "Sector 6"],
    cta: "Ask if we reach you",
    whatsappGreeting: "Hello! Do you also cover my area? I am in ",
    imageAlt: "Bright, tidy living room",
  },
  faq: {
    title: "Common questions",
    items: [
      {
        q: "How much does it cost?",
        a: "It depends on the size, the type of cleaning and the state of the space. You get the price for free before anything is agreed.",
      },
      {
        q: "Do you work for companies?",
        a: "Yes. We clean offices and commercial spaces as well as flats and houses.",
      },
      {
        q: "Do you clean after renovation?",
        a: "Yes. Tell us what work was done and how big the space is.",
      },
      {
        q: "Does sending a request book a visit?",
        a: "No. It only asks for a price. The visit is booked after we talk and you agree.",
      },
      {
        q: "What happens to my details?",
        a: "The site does not store them. It prepares a WhatsApp message and you decide whether to send it.",
      },
    ],
  },
  contact: {
    title: "Get a price",
    text: "It takes about a minute. At the end WhatsApp opens with your message written.",
    whatsappAction: "Message on WhatsApp",
    form: {
      name: "Your name",
      phone: "Phone",
      phonePlaceholder: "07xx xxx xxx",
      service: "What kind of cleaning?",
      propertyType: "What kind of space?",
      surface: "Size (m²)",
      surfacePlaceholder: "e.g. 65",
      focus: "What should we watch for?",
      focusOptions: ["Kitchen", "Bathroom", "Windows", "Floors", "Appliances"],
      location: "Area",
      locationPlaceholder: "e.g. Sector 3",
      preferredDate: "Preferred day",
      optional: "optional",
      message: "Anything else?",
      messagePlaceholder: "e.g. 2 rooms, we have a cat",
      submit: "Open in WhatsApp",
      privacy: "Nothing is sent until you press “Send” in WhatsApp.",
      preview: "Your message will look like this",
      errorSummary: "A few fields still need filling in.",
    },
    errors: {
      required: "Please fill this in.",
      tooShort: "This text is too short.",
      tooLong: "This text is too long.",
      invalidPhone: "That phone number does not look right.",
      invalidSurface: "Digits only, for example 65.",
      invalidDate: "That date is not valid.",
    },
    result: {
      readyTitle: "Your message is ready.",
      readyText: "If WhatsApp did not open by itself, tap below, then press “Send”.",
      open: "Open WhatsApp",
    },
    message: {
      greeting: "Hello! I would like a price for cleaning.",
      name: "Name",
      phone: "Phone",
      service: "Service",
      propertyType: "Space",
      surface: "Size",
      focus: "Watch for",
      location: "Area",
      preferredDate: "Preferred day",
      message: "Details",
    },
    directGreeting: "Hello! I would like some details about cleaning.",
  },
  serviceNames: {
    residential: "Home",
    office: "Office",
    commercial: "Offices and shops",
    deep: "Deep cleaning",
    maintenance: "Regular cleaning",
    postConstruction: "After building work",
    eco: "With eco products",
  },
  propertyNames: {
    apartment: "Flat",
    house: "House",
    office: "Office",
    commercial: "Commercial space",
    other: "Something else",
  },
  footer: {
    description: "Cleaning for homes and businesses in and around Bucharest.",
    photos: "Photos are illustrative and do not show FirstVille staff or work.",
    rights: "All rights reserved.",
    backToTop: "Top",
  },
  notFound: {
    title: "Page not found",
    text: "The page you are looking for does not exist or has been moved.",
    home: "Back to the home page",
  },
};

export const content: Record<Lang, Content> = { ro, en };
