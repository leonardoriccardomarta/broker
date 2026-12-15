export const BRAND = {
  name: "MutuInzago",
  tagline: "Consulenza Mutui e Credito",
  fullTitle: "MutuInzago – Consulenza Mutui Inzago, Milano e Bergamo",
  description:
    "Prima consulenza gratuita sui mutui con Filippo Carriero e Marco Gorla. Confrontiamo oltre 25 banche a Inzago, Martesana, Milano e Bergamo.",
  founders: "Filippo Carriero e Marco Gorla",
  areaLine: "Inzago, Martesana, province di Milano e Bergamo",
  territories: [
    "Inzago",
    "Cassano d'Adda",
    "Gorgonzola",
    "Melzo",
    "Pozzuolo Martesana",
    "Cernusco sul Naviglio",
    "Vaprio d'Adda",
    "Treviglio",
    "Caravaggio",
    "Monza",
    "Milano",
    "Bergamo",
  ],
  email: "info@mutuinzago.it",
  officeLocation: "Inzago (MI) · Martesana",
} as const;

export const SITE = {
  name: BRAND.name,
  title: BRAND.tagline,
  legalLine:
    "Consulenti Creditizi di Euroansa S.p.A., Società di mediazione creditizia OAM M191.",
  subLegalLine:
    "Filippo Carriero e Marco Gorla · Consulenza Mutui e Credito · Inzago (MI)",
  areaLine: BRAND.areaLine,
} as const;

export const LEGAL_ADVISORS = [
  {
    name: "Filippo Carriero",
    disclosure:
      "Consulente Creditizio di Euroansa S.p.A., Società di mediazione creditizia OAM M191",
    vatNumber: "04795940164",
  },
  {
    name: "Marco Gorla",
    disclosure:
      "Consulente Creditizio di Euroansa S.p.A., Società di mediazione creditizia OAM M191",
    vatNumber: "14397930968",
  },
] as const;

export const EDITORIAL_IMAGES = {
  hero: "/assets/aistudio/tierra-mallorca-rgJ1J8SDEAY-unsplash_0c72bd07.jpg",
  couple: "/assets/aistudio/WhatsApp_Image_2026-12-14_at_14.35.16__5__ba7bcdd8.jpeg",
  advisory: "/assets/aistudio/WhatsApp_Image_2026-12-11_at_12.07.19_119cc30a.jpeg",
  planning: "/assets/aistudio/tu-n-123-69K2AGQc_Yw-unsplash_4348ec0f.jpg",
} as const;

export const CLIENT_GALLERY = [
  {
    id: "rogito-firma",
    src: "/assets/aistudio/WhatsApp_Image_2026-12-14_at_14.35.16_3555c2fa.jpeg",
    alt: "Filippo Carriero con un cliente al tavolo durante la firma del mutuo e del rogito notarile",
    caption: "Assistenza completa fino alla firma",
    location: "Inzago e provincia di Milano",
    tag: "Rogito completato",
    objectPosition: "object-top",
  },
  {
    id: "clienti-ufficio-mappa",
    src: "/assets/aistudio/WhatsApp_Image_2026-12-14_at_14.35.17__2__08a6c0fc.jpeg",
    alt: "Filippo Carriero nel nostro ufficio di Inzago con due clienti soddisfatti dopo la delibera del mutuo",
    caption: "Consulenza diretta nel nostro ufficio",
    location: "Ufficio di Inzago (MI)",
    tag: "Delibera ottenuta",
    objectPosition: "object-top",
  },
  {
    id: "famiglia-ufficio",
    src: "/assets/aistudio/2_22b770ed.jpeg",
    alt: "Filippo Carriero insieme a una famiglia seguita per l'acquisto della prima casa in Martesana",
    caption: "Famiglie seguite passo dopo passo",
    location: "Martesana · Milano e Bergamo",
    tag: "Prima casa",
    objectPosition: "object-[50%_55%]",
  },
] as const;

export const SECTION_IDS = {
  servizi: "servizi",
  metodo: "metodo",
  team: "consulenti",
  recensioni: "recensioni",
  prenota: "prenota",
  faq: "faq",
} as const;

export const BOOKING_HREF = `#${SECTION_IDS.prenota}`;
export const PRIVACY_PATH = "/privacy" as const;

export const NAV_LINKS = [
  { label: "Soluzioni", href: `#${SECTION_IDS.servizi}` },
  { label: "Metodo", href: `#${SECTION_IDS.metodo}` },
  { label: "Consulenti", href: `#${SECTION_IDS.team}` },
  { label: "Esperienze", href: `#${SECTION_IDS.recensioni}` },
  { label: "FAQ", href: `#${SECTION_IDS.faq}` },
] as const;

export const HERO = {
  kicker: "Inzago · Martesana · Milano e Bergamo",
  headline: "Il mutuo giusto per la tua casa, confrontando oltre 25 banche",
  subheadline:
    "Siamo Filippo Carriero e Marco Gorla: analizziamo il tuo profilo reddituale, confrontiamo le offerte dei principali istituti bancari e ti accompagniamo fino al rogito. Prima consulenza gratuita e senza impegno.",
  bookingCta: "Prenota la prima consulenza gratuita",
  whatsappCta: "Scrivici su WhatsApp",
  callCta: "Chiamaci",
} as const;

export const HERO_METRICS = [
  {
    value: "25+",
    label: "Istituti bancari confrontati",
    detail: "Tasso fisso, variabile, misto e mutui green",
  },
  {
    value: "24–48 h",
    label: "Esito di prefattibilità",
    detail: "Verifica della rata sostenibile prima della proposta",
  },
  {
    value: "1ª Gratis",
    label: "Prima consulenza gratuita",
    detail: "Colloquio conoscitivo in ufficio a Inzago o telefonico, senza vincoli",
  },
  {
    value: "Fino al 100%",
    label: "Mutui Giovani e CONSAP",
    detail: "Accesso alle garanzie statali per acquisto prima casa",
  },
] as const;

export const EMPLOYMENT_TYPES = [
  {
    value: "dipendente_indeterminato",
    label: "Dipendente a tempo indeterminato",
  },
  {
    value: "dipendente_determinato",
    label: "Dipendente a tempo determinato",
  },
  {
    value: "autonomo",
    label: "Autonomo / Libero professionista",
  },
  {
    value: "pensionato",
    label: "Pensionato",
  },
] as const;

export type EmploymentType = (typeof EMPLOYMENT_TYPES)[number]["value"];

export function getEmploymentTypeLabel(value: string): string {
  return (
    EMPLOYMENT_TYPES.find((item) => item.value === value)?.label ?? value
  );
}

export const TEAM_MEMBERS = [
  {
    id: "filippo-carriero",
    name: "Filippo Carriero",
    role: "Consulente del Credito e Mutui",
    territory: "Inzago, Martesana e provincia di Milano",
    bio: "Specializzato in mutui acquisto prima casa, garanzie CONSAP Under 36 e analisi di prefattibilità per famiglie e giovani coppie.",
    focus: ["Mutuo Prima Casa", "Garanzia CONSAP Under 36", "Prefattibilità"],
    photo: "/assets/aistudio/1_745fead6.jpeg",
    photoPosition: "object-[50%_68%]",
    desktopPhotoClass: "object-[50%_68%] lg:scale-[1.42] lg:origin-[50%_88%]",
    initials: "FC",
  },
  {
    id: "marco-gorla",
    name: "Marco Gorla",
    role: "Consulente del Credito e Mutui",
    territory: "Inzago, Treviglio e provincia di Bergamo",
    bio: "Affianca clienti privati, lavoratori autonomi e pensionati nella scelta del finanziamento più sostenibile, dalla surroga al consolidamento debiti.",
    focus: ["Surroga e Rinegoziazione", "Autonomi e Partite IVA", "Consolidamento"],
    photo: "/team/marco-gorla-avatar.jpg",
    photoPosition: "object-top",
    desktopPhotoClass: "object-top",
    initials: "MG",
  },
] as const;

export const SERVICES = [
  {
    id: "prima-casa",
    number: "01",
    category: "Acquisto Immobile",
    title: "Mutuo Prima Casa e Giovani Under 36",
    description:
      "Confronto trasparente tra oltre 25 banche per individuare il miglior tasso fisso, variabile o green. Gestiamo l'accesso al Fondo di Garanzia Prima Casa CONSAP fino al 100% del valore dell'immobile.",
    highlights: [
      "Copertura fino al 100% con garanzia CONSAP",
      "Analisi rata/reddito prima della proposta d'acquisto",
      "Confronto diretto TAEG, perizia e polizze accessorie",
    ],
    featured: true,
    image: EDITORIAL_IMAGES.couple,
    imageAlt: "Giovane famiglia nella nuova casa luminosa durante il trasloco",
  },
  {
    id: "surroga",
    number: "02",
    category: "Risparmio sulla Rata",
    title: "Surroga del Mutuo a Costo Zero",
    description:
      "Trasferisci il mutuo in corso verso una banca con condizioni più favorevoli senza spese notarili, di perizia o di istruttoria. Riduci la rata mensile o accorcia la durata residua.",
    highlights: [
      "Zero costi notarili e di trasferimento per legge",
      "Passaggio da tasso variabile a tasso fisso sicuro",
    ],
    featured: false,
    image: null as string | null,
    imageAlt: "",
  },
  {
    id: "consolidamento",
    number: "03",
    category: "Riequilibrio Finanziario",
    title: "Consolidamento Debiti e Liquidità",
    description:
      "Accorpa prestiti, finanziamenti auto e carte revolving in un'unica rata mensile più leggera e sostenibile, migliorando il margine disponibile per la tua famiglia.",
    highlights: [
      "Un'unica scadenza mensile a tasso chiaro",
      "Possibilità di liquidità aggiuntiva per ristrutturazione",
    ],
    featured: false,
    image: null as string | null,
    imageAlt: "",
  },
  {
    id: "cessione",
    number: "04",
    category: "Dipendenti e Pensionati",
    title: "Prestiti Personali e Cessione del Quinto",
    description:
      "Soluzioni a tasso fisso con trattenuta diretta su stipendio o pensione, pensate per dipendenti pubblici, statali, privati e pensionati INPS, con iter snello e assicurazione inclusa.",
    highlights: [
      "Rata fissa fino a un quinto dello stipendio o pensione",
      "Valutabile anche con altri finanziamenti in corso",
    ],
    featured: false,
    image: EDITORIAL_IMAGES.planning,
    imageAlt: "Stretta di mano in consulenza con chiavi e modello di casa sulla scrivania",
  },
] as const;

export const PAIN_POINTS = [
  {
    id: "rifiuto",
    number: "01",
    title: "Hai già ricevuto un rifiuto da una banca",
    description:
      "Ogni istituto applica criteri diversi su rapporto rata/reddito, anzianità lavorativa, contratti a tempo determinato o redditi da autonomo. Analizziamo le cause dello stop e riposizioniamo la pratica sull'istituto adatto.",
  },
  {
    id: "tassi",
    number: "02",
    title: "Fai fatica a confrontare TAEG, spese e vincoli",
    description:
      "Un tasso nominale basso può nascondere costi accessori elevati o polizze rigide. Ti presentiamo un prospetto comparativo leggibile con il costo reale complessivo di ogni proposta.",
  },
  {
    id: "burocrazia",
    number: "03",
    title: "Tempi stretti sul compromesso e burocrazia",
    description:
      "Coordiniamo raccolta documenti, delibera reddituale, perizia tecnica e dialogo con l'agenzia immobiliare e il notaio, rispettando le scadenze del preliminare.",
  },
] as const;

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Prima consulenza gratuita",
    duration: "30 minuti · In ufficio a Inzago",
    description:
      "Ascoltiamo il tuo obiettivo, verifichiamo redditi, tipologia contrattuale, prezzo dell'immobile e importo richiesto.",
  },
  {
    number: "02",
    title: "Analisi di prefattibilità",
    duration: "Entro 24–48 ore",
    description:
      "Calcoliamo la reale capacità di credito e individuiamo le banche coerenti con il tuo profilo prima che tu firmi una proposta.",
  },
  {
    number: "03",
    title: "Confronto tra 25+ banche",
    duration: "Prospetto trasparente",
    description:
      "Valuti fianco a fianco tassi, TAEG, spese di istruttoria, perizia e durata per scegliere la soluzione più vantaggiosa.",
  },
  {
    number: "04",
    title: "Istruttoria, delibera e rogito",
    duration: "Assistenza fino alla firma",
    description:
      "Seguiamo la pratica in ogni passaggio con la banca, il perito e lo studio notarile fino all'erogazione del mutuo.",
  },
] as const;

export type ReviewCategory = "tutti" | "prima-casa" | "surroga" | "autonomi";

export const REVIEWS = [
  {
    id: "inzago-prima-casa",
    category: "prima-casa" as const,
    name: "Marco R.",
    profile: "Dipendente a tempo indeterminato",
    town: "Inzago (MI)",
    service: "Mutuo Prima Casa 95%",
    outcome: "Delibera in 28 giorni",
    metricLabel: "Tempistica",
    advisor: "Filippo Carriero",
    challenge: "Budget da definire con certezza prima della proposta d'acquisto",
    text: "Avevamo bisogno di capire subito quanto poter spendere prima di fare una proposta. Nella prima consulenza gratuita in ufficio Filippo ha chiarito ogni numero e ci ha seguiti fino al rogito senza intoppi.",
  },
  {
    id: "cassano-surroga",
    category: "surroga" as const,
    name: "Andrea B.",
    profile: "Famiglia con mutuo a tasso variabile",
    town: "Cassano d'Adda (MI)",
    service: "Surroga a Tasso Fisso",
    outcome: "-145 €/mese",
    metricLabel: "Risparmio mensile",
    advisor: "Marco Gorla",
    challenge: "Rata cresciuta con il variabile e necessità di bloccare il tasso",
    text: "Con il rialzo dei tassi la nostra rata era diventata pesante. Marco ha confrontato diverse banche e organizzato la surroga a costo zero: oggi risparmiamo 145 euro al mese con tasso bloccato.",
  },
  {
    id: "gorgonzola-under36",
    category: "prima-casa" as const,
    name: "Silvia e Luca T.",
    profile: "Giovane coppia Under 36",
    town: "Gorgonzola (MI)",
    service: "Mutuo Giovani CONSAP",
    outcome: "100% finanziato",
    metricLabel: "Copertura LTV",
    advisor: "Filippo Carriero",
    challenge: "Filiale tradizionale contraria senza il 20% di anticipo",
    text: "La nostra banca ci aveva detto che senza il 20% di anticipo non si poteva procedere. Grazie alla garanzia CONSAP hanno trovato l'istituto giusto e abbiamo comprato casa in Martesana.",
  },
  {
    id: "treviglio-autonomo",
    category: "autonomi" as const,
    name: "Paolo M.",
    profile: "Lavoratore autonomo · Partita IVA",
    town: "Treviglio (BG)",
    service: "Consolidamento + Acquisto",
    outcome: "Approvato al 1° invio",
    metricLabel: "Esito pratica",
    advisor: "Marco Gorla",
    challenge: "Redditi da partita IVA e due finanziamenti già in corso",
    text: "Con partita IVA e due finanziamenti aperti temevo un rifiuto. Hanno analizzato i bilanci prima di presentare la pratica e costruito una soluzione sostenibile approvata al primo invio.",
  },
  {
    id: "melzo-prima-casa",
    category: "prima-casa" as const,
    name: "Chiara e Matteo V.",
    profile: "Giovane coppia prima casa",
    town: "Melzo (MI)",
    service: "Mutuo Prima Casa",
    outcome: "Tasso fisso bloccato",
    metricLabel: "Soluzione",
    advisor: "Filippo Carriero",
    challenge: "Tempi stretti sul compromesso e necessità di un tasso chiaro",
    text: "Ci hanno spiegato ogni spesa reale senza sorprese, gestendo banca, perizia e notaio fino al giorno delle chiavi. Professionalità e disponibilità rare.",
  },
  {
    id: "cernusco-cessione",
    category: "surroga" as const,
    name: "Roberto G.",
    profile: "Dipendente statale",
    town: "Cernusco sul Naviglio (MI)",
    service: "Surroga + Riequilibrio",
    outcome: "-190 €/mese totali",
    metricLabel: "Risparmio mensile",
    advisor: "Marco Gorla",
    challenge: "Mutuo e prestito auto che pesavano sul bilancio familiare",
    text: "In un solo incontro in ufficio a Inzago abbiamo rivisto il mutuo e alleggerito le spese mensili. Chiari fin dal primo minuto, nessuna promessa irrealistica.",
  },
] as const;

export type FaqCategory = "tutte" | "costi" | "requisiti" | "territorio";

export const FAQ_CATEGORIES: { id: FaqCategory; label: string }[] = [
  { id: "tutte", label: "Tutte le domande" },
  { id: "costi", label: "Costi e tempi" },
  { id: "requisiti", label: "Requisiti e CONSAP" },
  { id: "territorio", label: "Metodo e ufficio" },
];

export const FAQS = [
  {
    id: "gratuita",
    category: "costi" as const,
    number: "01",
    question: "La prima consulenza sui mutui è davvero gratuita e senza impegno?",
    answer:
      "Sì. La prima consulenza con Filippo Carriero o Marco Gorla è completamente gratuita e non comporta alcun vincolo. Serve ad analizzare il tuo profilo lavorativo, il costo dell'immobile e l'importo desiderato per darti una valutazione chiara di fattibilità prima di prendere impegni.",
  },
  {
    id: "tempi-fattibilita",
    category: "costi" as const,
    number: "02",
    question: "In quanto tempo ricevo una risposta sulla fattibilità del mutuo?",
    answer:
      "Una volta condivisi i dati essenziali (tipologia di contratto, reddito netto, eventuali finanziamenti in corso e valore dell'immobile), forniamo un primo riscontro di prefattibilità indicativo entro 24–48 ore lavorative.",
  },
  {
    id: "tempo-determinato-autonomi",
    category: "requisiti" as const,
    number: "03",
    question: "Posso ottenere un mutuo con contratto a tempo determinato o da autonomo?",
    answer:
      "Sì, a seconda della continuità lavorativa, del settore, dell'anzianità della partita IVA o della presenza di un co-intestatario/garante. Non tutte le banche valutano allo stesso modo questi profili: il nostro lavoro consiste proprio nell'individuare gli istituti con criteri compatibili con la tua situazione.",
  },
  {
    id: "under-36-consap",
    category: "requisiti" as const,
    number: "04",
    question: "È possibile accedere a un mutuo al 100% con Fondo Garanzia CONSAP?",
    answer:
      "Sì. Per i richiedenti che rientrano nei requisiti del Fondo di Garanzia Prima Casa (CONSAP), come giovani under 36, giovani coppie o famiglie monogenitoriali con ISEE nei limiti previsti, selezioniamo gli istituti aderenti che finanziano oltre l'80% e fino al 100% del prezzo dell'immobile.",
  },
  {
    id: "perche-consulente",
    category: "territorio" as const,
    number: "05",
    question: "Qual è il vantaggio di rivolgersi a MutuInzago rispetto a una singola filiale bancaria?",
    answer:
      "Una singola banca può offrire solo i propri prodotti e applica un'unica politica di delibera. Con MutuInzago confronti oltre 25 banche in un unico incontro, risparmi settimane di appuntamenti in filiale, confronti il TAEG reale e hai un referente dedicato che segue la pratica fino al rogito.",
  },
  {
    id: "quanto-mutuo-chiedere",
    category: "requisiti" as const,
    number: "06",
    question: "Quanto mutuo posso richiedere in base al mio stipendio o reddito?",
    answer:
      "In linea generale le banche considerano sostenibile una rata mensile compresa tra il 30% e il 35% del reddito netto mensile del nucleo familiare, al netto di eventuali altri prestiti in corso e garantendo una quota di sussistenza minima. Durante la prima consulenza gratuita simuliamo l'importo massimo ottenibile in modo preciso.",
  },
  {
    id: "rifiuto-banca",
    category: "costi" as const,
    number: "07",
    question: "Cosa fare se una banca ha già rifiutato la mia richiesta di mutuo?",
    answer:
      "Un rifiuto presso un istituto non significa automaticamente che il mutuo non sia ottenibile altrove. Verifichiamo l'eventuale segnalazione in CRIF/banche dati, analizziamo il motivo della bocciatura e valutiamo come strutturare la richiesta verso una banca con parametri più coerenti.",
  },
  {
    id: "zone-servite",
    category: "territorio" as const,
    number: "08",
    question: "Dove ricevete e in quali zone operate per la consulenza mutui?",
    answer:
      "Riceviamo su appuntamento nel nostro ufficio a Inzago (MI) e seguiamo clienti in tutta la Martesana (Cassano d'Adda, Gorgonzola, Melzo, Cernusco sul Naviglio, Vaprio d'Adda), nella provincia di Milano, nella provincia di Bergamo (Treviglio, Caravaggio e dintorni) e in tutta la Lombardia.",
  },
] as const;

export const FINAL_CTA = {
  kicker: "Prenota il tuo appuntamento",
  headline: "Prenota la tua prima consulenza gratuita",
  subheadline:
    "Scegli giorno e orario disponibili nel calendario, inserisci i dettagli indicativi del tuo immobile e della tua situazione lavorativa: ti ricontattiamo per confermare l'appuntamento in ufficio a Inzago con un'analisi preparata sul tuo caso.",
} as const;
