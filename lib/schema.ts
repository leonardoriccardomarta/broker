import {
  BRAND,
  EDITORIAL_IMAGES,
  FAQS,
  LEGAL_ADVISORS,
  PROCESS_STEPS,
  SERVICES,
  TEAM_MEMBERS,
} from "@/lib/constants";
import { getContactLinks } from "@/lib/contact";
import { getSiteUrl } from "@/lib/site-url";

export function getStructuredData() {
  const siteUrl = getSiteUrl();
  const origin = siteUrl.origin;
  const url = siteUrl.toString();
  const contact = getContactLinks();
  const privacyEmail = process.env.PRIVACY_CONTACT_EMAIL?.trim() || BRAND.email;
  const telephone = contact?.telHref.replace("tel:", "");

  const website = {
    "@type": "WebSite",
    "@id": `${origin}/#website`,
    url: origin,
    name: BRAND.name,
    description: BRAND.description,
    inLanguage: "it-IT",
    publisher: { "@id": `${origin}/#business` },
  };

  const webPage = {
    "@type": "WebPage",
    "@id": `${origin}/#webpage`,
    url: origin,
    name: BRAND.fullTitle,
    description: BRAND.description,
    inLanguage: "it-IT",
    isPartOf: { "@id": `${origin}/#website` },
    about: { "@id": `${origin}/#business` },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${origin}${EDITORIAL_IMAGES.hero}`,
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "#servizi h2", "#faq h2"],
    },
  };

  const advisors = TEAM_MEMBERS.map((member) => {
    const person: Record<string, unknown> = {
      "@type": "Person",
      "@id": `${origin}/#${member.id}`,
      name: member.name,
      jobTitle: member.role,
      description: member.bio,
      url: `${origin}/#consulenti`,
      worksFor: { "@id": `${origin}/#business` },
      knowsAbout: [
        "Mutuo Prima Casa",
        "Mutuo Giovani Under 36 CONSAP",
        "Surroga Mutuo a Costo Zero",
        "Consolidamento Debiti",
        "Cessione del Quinto",
        "Prefattibilità Reddituale",
        "Mediazione Creditizia",
      ],
      areaServed: BRAND.territories.map((place) => ({
        "@type": "City",
        name: place,
      })),
    };

    if (member.photo) {
      person.image = `${origin}${member.photo}`;
    }

    if (telephone) {
      person.telephone = telephone;
    }

    return person;
  });

  const business: Record<string, unknown> = {
    "@type": "FinancialService",
    "@id": `${origin}/#business`,
    name: BRAND.name,
    alternateName: `${BRAND.name} – ${BRAND.founders}`,
    description:
      "Consulenza indipendente sui mutui e sul credito per privati e famiglie su appuntamento presso lo studio di Inzago (MI), in Martesana e nelle province di Milano e Bergamo. Prima consulenza gratuita con confronto tra oltre 25 banche.",
    url,
    email: privacyEmail,
    priceRange: "Prima consulenza gratuita",
    image: [
      `${origin}${EDITORIAL_IMAGES.hero}`,
      `${origin}${EDITORIAL_IMAGES.advisory}`,
      `${origin}${EDITORIAL_IMAGES.planning}`,
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Inzago",
      addressRegion: "MI",
      postalCode: "20065",
      addressCountry: "IT",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 45.5419,
      longitude: 9.4833,
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: privacyEmail,
      ...(telephone ? { telephone } : {}),
      areaServed: "IT",
      availableLanguage: ["Italian"],
    },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Lombardia" },
      { "@type": "AdministrativeArea", name: "Città Metropolitana di Milano" },
      { "@type": "AdministrativeArea", name: "Provincia di Bergamo" },
      ...BRAND.territories.map((name) => ({
        "@type": "City",
        name,
      })),
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    founder: advisors.map((a) => ({ "@id": a["@id"] })),
    employee: advisors.map((a) => ({ "@id": a["@id"] })),
    memberOf: {
      "@type": "Organization",
      name: "Euroansa S.p.A.",
      description: `Società di mediazione creditizia iscritta all'Elenco OAM al n. M191. Collaboratori: ${LEGAL_ADVISORS.map((a) => a.name).join(" e ")}.`,
    },
    knowsAbout: [
      "Mutuo prima casa",
      "Mutuo 100% Fondo Garanzia CONSAP",
      "Surroga mutuo a costo zero",
      "Consolidamento debiti",
      "Cessione del quinto stipendio e pensione",
      "Mutuo per dipendenti a tempo determinato",
      "Mutuo per lavoratori autonomi e partite IVA",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servizi di Consulenza Mutui e Credito",
      itemListElement: [
        {
          "@type": "Offer",
          name: "Prima consulenza mutui gratuita",
          description:
            "Primo colloquio di analisi reddituale e prefattibilità mutuo gratuito e senza impegno presso lo studio di Inzago o telefonicamente.",
          price: "0",
          priceCurrency: "EUR",
          availability: "https://schema.org/InStock",
        },
        ...SERVICES.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.description,
            areaServed: "Lombardia",
          },
        })),
      ],
    },
  };

  if (telephone) {
    business.telephone = telephone;
  }

  const howTo = {
    "@type": "HowTo",
    "@id": `${origin}/#howto`,
    name: "Come ottenere un mutuo casa a Inzago, Milano e Bergamo in 4 fasi",
    description:
      "Il percorso operativo di ChiaveMutuo dalla prima consulenza gratuita al confronto tra oltre 25 banche fino al rogito notarile.",
    step: PROCESS_STEPS.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.title,
      text: step.description,
    })),
  };

  const faqPage = {
    "@type": "FAQPage",
    "@id": `${origin}/#faq`,
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": `${origin}/#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: BRAND.name,
        item: origin,
      },
    ],
  };

  return {
    "@context": "https://schema.org",
    "@graph": [website, webPage, business, ...advisors, howTo, faqPage, breadcrumb],
  };
}
