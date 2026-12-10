// Copy for the redesigned homepage. Only facts confirmed by Gridjac Arts: no invented numbers or testimonials.

type Link = { label: string; href: string };

export interface HomeCopy {
  metaTitle: string;
  hero: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    markets: string;
    automation: { title: string; steps: string[] };
    mariaLabel: string;
    resultLabel: string;
    resultValue: string;
  };
  clientsLabel: string;
  areas: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: { kicker: string; title: string; text: string; bullets: string[]; links: Link[] }[];
  };
  products: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ownBadge: string;
    viewAll: string;
    puli: { tag: string; text: string; features: string[]; cta: string };
    cumparatura: { tag: string; text: string; cta: string };
    ponte: { tag: string; text: string; cta: string };
  };
  results: {
    eyebrow: string;
    title: string;
    lifebody: { tag: string; text: string; metric: string; before: string; after: string };
    moreTitle: string;
    viewAll: string;
  };
  ai: { eyebrow: string; title: string; text: string; points: string[]; cta: string };
  process: { eyebrow: string; title: string; subtitle: string; steps: { title: string; text: string }[] };
  cta: { title: string; text: string; primary: string; whatsapp: string; markets: string };
}

const it: HomeCopy = {
  metaTitle: 'Software su misura, AI e automazioni per aziende',
  hero: {
    eyebrow: 'Software house · AI · Automazioni',
    titleStart: 'Software su misura che',
    titleAccent: 'lavora per te.',
    subtitle:
      'Automazioni, AI privata, gestionali e app iOS per aziende e studi professionali in Italia, Svizzera e Romania. Un solo team, dall’analisi al software in produzione.',
    ctaPrimary: 'Prenota una call gratuita',
    ctaSecondary: 'Vedi i progetti',
    markets: 'Italia · Svizzera · Romania',
    automation: {
      title: 'Automazione attiva',
      steps: ['Nuova richiesta dal sito', 'L’AI la legge e la classifica', 'Inserita nel CRM', 'Risposta inviata su WhatsApp'],
    },
    mariaLabel: 'Maria, l’assistente AI di PuliGestPro',
    resultLabel: 'LifeBody.ch · caricamento',
    resultValue: 'da 7–12 s a < 1 s',
  },
  clientsLabel: 'Hanno scelto Gridjac Arts',
  areas: {
    eyebrow: 'Cosa facciamo',
    title: 'Tre aree. Un solo partner.',
    subtitle: 'Partiamo dal problema, non dalla tecnologia: ti proponiamo la soluzione più semplice che funziona davvero.',
    items: [
      {
        kicker: '01 · AI & Automazione',
        title: 'Processi che girano da soli',
        text: 'Togliamo dalle tue giornate il lavoro ripetitivo: richieste, documenti, preventivi, report. E portiamo l’AI in azienda, anche su server tuoi, senza che i dati escano.',
        bullets: ['Automazioni di processi', 'Chatbot e assistenti AI', 'AI privata in sede'],
        links: [
          { label: 'Automazioni', href: '/services/process-automation' },
          { label: 'Chatbot AI', href: '/services/ai-chatbots' },
          { label: 'AI privata', href: '/services/ai-locale-studi' },
        ],
      },
      {
        kicker: '02 · Gestionali su misura',
        title: 'Il gestionale costruito sul tuo lavoro',
        text: 'CRM, ERP e piattaforme pensati per come lavori tu, non il contrario. Collegati agli strumenti che usi già, da ufficio, telefono e tablet.',
        bullets: ['CRM ed ERP', 'Piattaforme e portali clienti', 'Integrazioni e API'],
        links: [
          { label: 'Software su misura', href: '/services/custom-saas-development' },
          { label: 'Integrazioni', href: '/services/system-integration' },
        ],
      },
      {
        kicker: '03 · Siti, e-commerce e app',
        title: 'Presenza online che porta clienti',
        text: 'Siti veloci e ottimizzati per Google, e-commerce affidabili, app per iPhone, iPad e Mac.',
        bullets: ['Siti web e SEO', 'E-commerce', 'App iOS e macOS'],
        links: [
          { label: 'Siti web', href: '/services/custom-web-development' },
          { label: 'Marketplace ed e-commerce', href: '/services/marketplace-development' },
        ],
      },
    ],
  },
  products: {
    eyebrow: 'I nostri prodotti',
    title: 'Non solo per i clienti. Costruiamo anche prodotti nostri.',
    subtitle: 'Software che progettiamo, sviluppiamo e gestiamo ogni giorno, con lo stesso metodo che usiamo per i progetti dei clienti.',
    ownBadge: 'Prodotto Gridjac Arts',
    viewAll: 'Tutti i prodotti',
    puli: {
      tag: 'Gestionale · iPhone, iPad, Mac, Browser',
      text: 'Il gestionale per le imprese di pulizia. L’ufficio pianifica turni e squadre, gli operatori chiudono gli interventi dal telefono con checklist e foto, e Maria, l’assistente AI, segnala cosa va sistemato e propone le modifiche.',
      features: ['Turni, squadre e condomini', 'Check-in con GPS', 'Checklist dal capitolato e foto', 'Bacheca online con QR per ogni condominio'],
      cta: 'Scopri PuliGestPro',
    },
    cumparatura: {
      tag: 'Piattaforma · Annunci auto',
      text: 'Piattaforma di vendita auto con inserzioni, ricerca avanzata, gestione annunci e pagamenti integrati.',
      cta: 'Visita il sito',
    },
    ponte: {
      tag: 'App · Mac, iPad, iPhone',
      text: 'Il tuo Mac, ovunque tu sia: lo apri dall’iPad, dall’iPhone o da un altro Mac, su qualsiasi rete, con collegamento cifrato da un capo all’altro. E per dare assistenza basta che l’altra persona ti legga un ID e un codice usa e getta.',
      cta: 'Scopri Ponte',
    },
  },
  results: {
    eyebrow: 'Risultati',
    title: 'Numeri veri, non promesse.',
    lifebody: {
      tag: 'LifeBody.ch · E-commerce',
      text: 'Il vecchio e-commerce in WordPress si rompeva spesso e costava tempo e denaro. L’abbiamo ricostruito da zero in Laravel: sito, dashboard e statistiche ora si aprono subito e la manutenzione costa molto meno.',
      metric: 'Tempo di caricamento',
      before: 'Prima',
      after: 'Dopo',
    },
    moreTitle: 'Altri progetti',
    viewAll: 'Tutto il portfolio',
  },
  ai: {
    eyebrow: 'AI privata',
    title: 'La tua AI, dentro il tuo studio.',
    text: 'Per studi legali, commercialisti e professionisti che non possono mandare i dati dei clienti su servizi esterni: installiamo e configuriamo un’AI che gira sui tuoi computer.',
    points: ['I documenti restano in studio', 'Ricerca e riassunti su pratiche e contratti', 'Installazione, formazione e assistenza'],
    cta: 'Scopri l’AI privata',
  },
  process: {
    eyebrow: 'Come lavoriamo',
    title: 'Metodo chiaro, zero sorprese.',
    subtitle: 'Sai sempre a che punto siamo, cosa stai pagando e cosa arriva dopo.',
    steps: [
      { title: 'Analisi', text: 'Studiamo i tuoi processi e troviamo dove l’automazione ha più impatto.' },
      { title: 'Prototipo', text: 'Una prima versione funzionante da provare subito con il tuo team.' },
      { title: 'Sviluppo e integrazione', text: 'Costruiamo il sistema completo, collegato a CRM, ERP e strumenti che usi già.' },
      { title: 'Lancio e crescita', text: 'Andiamo in produzione, monitoriamo e miglioriamo sui dati reali.' },
    ],
  },
  cta: {
    title: 'Hai un processo che ti ruba ore ogni settimana?',
    text: 'Prenota una call gratuita di 30 minuti: analizziamo insieme dove puoi risparmiare tempo e soldi.',
    primary: 'Prenota la call',
    whatsapp: 'Scrivici su WhatsApp',
    markets: 'Lavoriamo con aziende in Italia, Svizzera e Romania',
  },
};

const en: HomeCopy = {
  metaTitle: 'Custom software, AI and automation for businesses',
  hero: {
    eyebrow: 'Software house · AI · Automation',
    titleStart: 'Custom software that',
    titleAccent: 'works for you.',
    subtitle:
      'Automation, private AI, business software and iOS apps for companies and professional firms in Italy, Switzerland and Romania. One team, from analysis to software in production.',
    ctaPrimary: 'Book a free call',
    ctaSecondary: 'See our work',
    markets: 'Italy · Switzerland · Romania',
    automation: {
      title: 'Automation running',
      steps: ['New request from the website', 'AI reads and classifies it', 'Added to the CRM', 'Reply sent on WhatsApp'],
    },
    mariaLabel: 'Maria, the PuliGestPro AI assistant',
    resultLabel: 'LifeBody.ch · load time',
    resultValue: 'from 7–12 s to < 1 s',
  },
  clientsLabel: 'They chose Gridjac Arts',
  areas: {
    eyebrow: 'What we do',
    title: 'Three areas. One partner.',
    subtitle: 'We start from the problem, not the technology, and propose the simplest solution that actually works.',
    items: [
      {
        kicker: '01 · AI & Automation',
        title: 'Processes that run themselves',
        text: 'We take repetitive work off your day: requests, documents, quotes, reports. And we bring AI into your company, even on your own servers, without your data leaving.',
        bullets: ['Process automation', 'Chatbots and AI assistants', 'On-premise private AI'],
        links: [
          { label: 'Automation', href: '/services/process-automation' },
          { label: 'AI chatbots', href: '/services/ai-chatbots' },
          { label: 'Private AI', href: '/services/ai-locale-studi' },
        ],
      },
      {
        kicker: '02 · Custom business software',
        title: 'Software built around how you work',
        text: 'CRM, ERP and platforms designed for the way you work, not the other way round. Connected to the tools you already use, on desktop, phone and tablet.',
        bullets: ['CRM and ERP', 'Platforms and client portals', 'Integrations and APIs'],
        links: [
          { label: 'Custom software', href: '/services/custom-saas-development' },
          { label: 'Integrations', href: '/services/system-integration' },
        ],
      },
      {
        kicker: '03 · Websites, e-commerce and apps',
        title: 'An online presence that brings clients',
        text: 'Fast, search-optimised websites, reliable e-commerce, apps for iPhone, iPad and Mac.',
        bullets: ['Websites and SEO', 'E-commerce', 'iOS and macOS apps'],
        links: [
          { label: 'Websites', href: '/services/custom-web-development' },
          { label: 'Marketplaces and e-commerce', href: '/services/marketplace-development' },
        ],
      },
    ],
  },
  products: {
    eyebrow: 'Our products',
    title: 'Not just for clients. We build our own products too.',
    subtitle: 'Software we design, build and run every day, with the same method we use for client projects.',
    ownBadge: 'Gridjac Arts product',
    viewAll: 'All products',
    puli: {
      tag: 'Management software · iPhone, iPad, Mac, Browser',
      text: 'Management software for cleaning companies. The office plans shifts and teams, staff close jobs from their phone with checklists and photos, and Maria, the AI assistant, flags what needs fixing and proposes the changes.',
      features: ['Shifts, teams and buildings', 'GPS check-in', 'Checklists from the service spec, with photos', 'Online notice board with a QR code per building'],
      cta: 'Discover PuliGestPro',
    },
    cumparatura: {
      tag: 'Platform · Car listings',
      text: 'Car sales platform with listings, advanced search, ad management and integrated payments.',
      cta: 'Visit the site',
    },
    ponte: {
      tag: 'App · Mac, iPad, iPhone',
      text: 'Your Mac, wherever you are: open it from your iPad, iPhone or another Mac, on any network, end-to-end encrypted. To help someone, they just read you an ID and a one-time code.',
      cta: 'Discover Ponte',
    },
  },
  results: {
    eyebrow: 'Results',
    title: 'Real numbers, not promises.',
    lifebody: {
      tag: 'LifeBody.ch · E-commerce',
      text: 'The old WordPress shop broke often and cost time and money. We rebuilt it from scratch in Laravel: site, dashboard and statistics now open instantly and maintenance costs far less.',
      metric: 'Load time',
      before: 'Before',
      after: 'After',
    },
    moreTitle: 'More projects',
    viewAll: 'Full portfolio',
  },
  ai: {
    eyebrow: 'Private AI',
    title: 'Your AI, inside your firm.',
    text: 'For law firms, accountants and professionals who cannot send client data to external services: we install and configure an AI that runs on your own computers.',
    points: ['Documents never leave the office', 'Search and summaries across files and contracts', 'Installation, training and support'],
    cta: 'Discover private AI',
  },
  process: {
    eyebrow: 'How we work',
    title: 'Clear method, no surprises.',
    subtitle: 'You always know where we are, what you are paying for and what comes next.',
    steps: [
      { title: 'Discovery', text: 'We study your processes and find where automation has the biggest impact.' },
      { title: 'Prototype', text: 'A first working version your team can try right away.' },
      { title: 'Build and integrate', text: 'We build the full system, connected to your CRM, ERP and existing tools.' },
      { title: 'Launch and grow', text: 'We go live, monitor and improve based on real data.' },
    ],
  },
  cta: {
    title: 'Is there a process eating hours of your week?',
    text: 'Book a free 30-minute call: together we find where you can save time and money.',
    primary: 'Book the call',
    whatsapp: 'Message us on WhatsApp',
    markets: 'We work with companies in Italy, Switzerland and Romania',
  },
};

const ro: HomeCopy = {
  metaTitle: 'Software la comandă, AI și automatizări pentru companii',
  hero: {
    eyebrow: 'Software house · AI · Automatizări',
    titleStart: 'Software la comandă care',
    titleAccent: 'lucrează pentru tine.',
    subtitle:
      'Automatizări, AI privat, software de gestiune și aplicații iOS pentru companii și cabinete profesionale din Italia, Elveția și România. O singură echipă, de la analiză la software în producție.',
    ctaPrimary: 'Programează un call gratuit',
    ctaSecondary: 'Vezi proiectele',
    markets: 'Italia · Elveția · România',
    automation: {
      title: 'Automatizare activă',
      steps: ['Cerere nouă de pe site', 'AI-ul o citește și o clasifică', 'Adăugată în CRM', 'Răspuns trimis pe WhatsApp'],
    },
    mariaLabel: 'Maria, asistentul AI din PuliGestPro',
    resultLabel: 'LifeBody.ch · încărcare',
    resultValue: 'de la 7–12 s la < 1 s',
  },
  clientsLabel: 'Au ales Gridjac Arts',
  areas: {
    eyebrow: 'Ce facem',
    title: 'Trei direcții. Un singur partener.',
    subtitle: 'Pornim de la problemă, nu de la tehnologie, și îți propunem cea mai simplă soluție care chiar funcționează.',
    items: [
      {
        kicker: '01 · AI & Automatizare',
        title: 'Procese care merg singure',
        text: 'Scoatem munca repetitivă din ziua ta: cereri, documente, oferte, rapoarte. Și aducem AI-ul în firmă, chiar și pe serverele tale, fără ca datele să plece.',
        bullets: ['Automatizarea proceselor', 'Chatboți și asistenți AI', 'AI privat on-premise'],
        links: [
          { label: 'Automatizări', href: '/services/process-automation' },
          { label: 'Chatboți AI', href: '/services/ai-chatbots' },
          { label: 'AI privat', href: '/services/ai-locale-studi' },
        ],
      },
      {
        kicker: '02 · Software de gestiune la comandă',
        title: 'Software construit pe felul în care lucrezi',
        text: 'CRM, ERP și platforme gândite pentru modul tău de lucru, nu invers. Conectate la instrumentele pe care le folosești deja, pe birou, telefon și tabletă.',
        bullets: ['CRM și ERP', 'Platforme și portaluri pentru clienți', 'Integrări și API'],
        links: [
          { label: 'Software la comandă', href: '/services/custom-saas-development' },
          { label: 'Integrări', href: '/services/system-integration' },
        ],
      },
      {
        kicker: '03 · Site-uri, e-commerce și aplicații',
        title: 'Prezență online care aduce clienți',
        text: 'Site-uri rapide și optimizate pentru Google, magazine online de încredere, aplicații pentru iPhone, iPad și Mac.',
        bullets: ['Site-uri web și SEO', 'E-commerce', 'Aplicații iOS și macOS'],
        links: [
          { label: 'Site-uri web', href: '/services/custom-web-development' },
          { label: 'Marketplace și e-commerce', href: '/services/marketplace-development' },
        ],
      },
    ],
  },
  products: {
    eyebrow: 'Produsele noastre',
    title: 'Nu doar pentru clienți. Construim și produse proprii.',
    subtitle: 'Software pe care îl proiectăm, îl dezvoltăm și îl administrăm zilnic, cu aceeași metodă pe care o folosim pentru proiectele clienților.',
    ownBadge: 'Produs Gridjac Arts',
    viewAll: 'Toate produsele',
    puli: {
      tag: 'Software de gestiune · iPhone, iPad, Mac, Browser',
      text: 'Software de gestiune pentru firmele de curățenie. Biroul planifică turele și echipele, angajații închid intervențiile de pe telefon cu checklist și fotografii, iar Maria, asistentul AI, semnalează ce trebuie rezolvat și propune modificările.',
      features: ['Ture, echipe și condominii', 'Check-in cu GPS', 'Checklist din caietul de sarcini și fotografii', 'Avizier online cu cod QR pentru fiecare condominiu'],
      cta: 'Descoperă PuliGestPro',
    },
    cumparatura: {
      tag: 'Platformă · Anunțuri auto',
      text: 'Platformă de vânzări auto cu anunțuri, căutare avansată, gestionarea anunțurilor și plăți integrate.',
      cta: 'Vizitează site-ul',
    },
    ponte: {
      tag: 'Aplicație · Mac, iPad, iPhone',
      text: 'Mac-ul tău, oriunde ai fi: îl deschizi de pe iPad, iPhone sau alt Mac, din orice rețea, cu conexiune criptată end-to-end. Iar pentru asistență, celălalt îți citește doar un ID și un cod de unică folosință.',
      cta: 'Descoperă Ponte',
    },
  },
  results: {
    eyebrow: 'Rezultate',
    title: 'Cifre reale, nu promisiuni.',
    lifebody: {
      tag: 'LifeBody.ch · E-commerce',
      text: 'Vechiul magazin pe WordPress se strica des și costa timp și bani. L-am reconstruit de la zero în Laravel: site-ul, dashboard-ul și statisticile se deschid acum instant, iar mentenanța costă mult mai puțin.',
      metric: 'Timp de încărcare',
      before: 'Înainte',
      after: 'După',
    },
    moreTitle: 'Alte proiecte',
    viewAll: 'Tot portofoliul',
  },
  ai: {
    eyebrow: 'AI privat',
    title: 'AI-ul tău, în cabinetul tău.',
    text: 'Pentru avocați, contabili și profesioniști care nu pot trimite datele clienților către servicii externe: instalăm și configurăm un AI care rulează pe calculatoarele tale.',
    points: ['Documentele rămân în cabinet', 'Căutare și rezumate în dosare și contracte', 'Instalare, training și asistență'],
    cta: 'Descoperă AI-ul privat',
  },
  process: {
    eyebrow: 'Cum lucrăm',
    title: 'Metodă clară, fără surprize.',
    subtitle: 'Știi mereu unde suntem, ce plătești și ce urmează.',
    steps: [
      { title: 'Analiză', text: 'Studiem procesele tale și găsim unde automatizarea are cel mai mare impact.' },
      { title: 'Prototip', text: 'O primă versiune funcțională pe care echipa ta o poate testa imediat.' },
      { title: 'Dezvoltare și integrare', text: 'Construim sistemul complet, conectat la CRM, ERP și instrumentele existente.' },
      { title: 'Lansare și creștere', text: 'Intrăm în producție, monitorizăm și îmbunătățim pe baza datelor reale.' },
    ],
  },
  cta: {
    title: 'Ai un proces care îți fură ore în fiecare săptămână?',
    text: 'Programează un call gratuit de 30 de minute: analizăm împreună unde poți economisi timp și bani.',
    primary: 'Programează call-ul',
    whatsapp: 'Scrie-ne pe WhatsApp',
    markets: 'Lucrăm cu companii din Italia, Elveția și România',
  },
};

export const homeCopy: Record<string, HomeCopy> = { it, en, ro };

export const CLIENT_NAMES = [
  'LifeBody',
  'DMD Dental Clinic',
  'BFMN Serrande Roma',
  'Ionela Nistor Academy',
  'Bema Service Serrande',
  'BranClean Solutions',
  'Soluzione Pratiche Auto',
  'VreauProaspat',
];
