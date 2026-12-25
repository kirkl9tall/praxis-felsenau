/* ══════════════════════════════════════════════════════════════
   JSON-LD Structured Data – Hausarztpraxis Felsenau Wald ZH
   All URLs use the canonical domain (ohne www).
   ══════════════════════════════════════════════════════════════ */

const CANONICAL = 'https://praxis-felsenau.ch';

/* ── MedicalClinic Schema ── */
const medicalBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["MedicalClinic", "MedicalBusiness", "Physician"],
  "@id": `${CANONICAL}/#clinic`,
  "name": "Hausarztpraxis Felsenau",
  "alternateName": [
    "Praxis Felsenau", "Arztpraxis Wald ZH", "Gesundheitszentrum Felsenau",
    "Medizinische Praxis Wald", "Ärztezentrum Wald ZH", "Gemeinschaftspraxis Felsenau",
    "Hausarzt Wald", "Praxis Felsenau Wald ZH"
  ],
  "url": CANONICAL,
  "mainEntityOfPage": CANONICAL,
  "logo": `${CANONICAL}/images/felsenau-logo.webp`,
  "image": `${CANONICAL}/images/og-image.webp`,
  "description": "Ihre moderne Hausarztpraxis an der Rosenthalstrasse 7a in 8636 Wald ZH. Zeitnahe Termine, Allgemeinmedizin, Praxislabor, Ultraschall, EKG und eigene Apotheke.",
  "telephone": "+41 55 246 18 55",
  "email": "praxis-felsenau@hin.ch",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Rosenthalstrasse 7a",
    "addressLocality": "Wald",
    "postalCode": "8636",
    "addressRegion": "ZH",
    "addressCountry": "CH"
  },
  "employee": [
    {
      "@type": "Physician",
      "@id": `${CANONICAL}/aerzte/dipl-arzt-awad-abuawad#physician`,
      "name": "Dipl. Arzt Awad Abuawad",
      "jobTitle": "Praktischer Arzt für Allgemeinmedizin (Leitung Jerumed)",
      "url": `${CANONICAL}/aerzte/dipl-arzt-awad-abuawad`,
      "worksFor": { "@id": `${CANONICAL}/#clinic` }
    },
    {
      "@type": "Physician",
      "@id": `${CANONICAL}/aerzte/dr-saskia-rodriguez#physician`,
      "name": "Dr. med. Saskia Rodriguez",
      "jobTitle": "Praktische Ärztin für Allgemeinmedizin",
      "url": `${CANONICAL}/aerzte/dr-saskia-rodriguez`,
      "worksFor": { "@id": `${CANONICAL}/#clinic` }
    },
    {
      "@type": "Physician",
      "@id": `${CANONICAL}/aerzte/dr-fedi-farah#physician`,
      "name": "Dr. med. Fedi Farah",
      "jobTitle": "Facharzt für Allgemeine Innere Medizin & Notfallmedizin",
      "url": `${CANONICAL}/aerzte/dr-fedi-farah`,
      "worksFor": { "@id": `${CANONICAL}/#clinic` }
    },
    {
      "@type": "Physician",
      "@id": `${CANONICAL}/aerzte/dr-mariem#physician`,
      "name": "Dr. med. Mariem",
      "jobTitle": "Fachärztin für Allgemeinmedizin & Frauengesundheit",
      "url": `${CANONICAL}/aerzte/dr-mariem`,
      "worksFor": { "@id": `${CANONICAL}/#clinic` }
    }
  ],
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 47.2750,
    "longitude": 8.9180
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Wednesday", "Thursday", "Friday"],
      "opens": "09:00",
      "closes": "17:30"
    }
  ],
  "availableLanguage": [
    { "@type": "Language", "name": "German", "alternateName": "de" },
    { "@type": "Language", "name": "English", "alternateName": "en" },
    { "@type": "Language", "name": "Spanish", "alternateName": "es" },
    { "@type": "Language", "name": "French", "alternateName": "fr" },
    { "@type": "Language", "name": "Arabic", "alternateName": "ar" }
  ],
  "medicalSpecialty": [
    "PrimaryCare", "GeneralPractice", "Emergency", "InternalMedicine", "Urology"
  ],
  "areaServed": [
    { "@type": "AdministrativeArea", "name": "Wald ZH" },
    { "@type": "AdministrativeArea", "name": "Rüti ZH" },
    { "@type": "AdministrativeArea", "name": "Laupen ZH" },
    { "@type": "AdministrativeArea", "name": "Hinwil" },
    { "@type": "AdministrativeArea", "name": "Bubikon" },
    { "@type": "AdministrativeArea", "name": "Dürnten" },
    { "@type": "AdministrativeArea", "name": "Eschenbach SG" },
    { "@type": "AdministrativeArea", "name": "Fischenthal" },
    { "@type": "AdministrativeArea", "name": "Zürcher Oberland" }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Medizinische Leistungen",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "MedicalProcedure",
          "name": "Hausärztliche Grundversorgung",
          "description": "Ganzheitliche medizinische Betreuung für Erwachsene und Jugendliche in Wald ZH."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "MedicalProcedure",
          "name": "Dringliche Sprechstunde & Akutversorgung",
          "description": "Rasche Erst- und Akutversorgung nach Voranmeldung bei Schmerzen, Schnittwunden und Infekten."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "MedicalProcedure",
          "name": "Urologische Sprechstunde & Vorsorge",
          "description": "Fachärztliche Abklärung von Blasen-, Nieren- und Prostatabeschwerden."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "MedicalProcedure",
          "name": "Praxislabor & Sofortanalysen",
          "description": "Blutbild, Entzündungswerte, Blutzucker, D-Dimer und Urinanalysen in wenigen Minuten."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "MedicalProcedure",
          "name": "Funktionsdiagnostik & EKG",
          "description": "Ruhe- und Langzeit-EKG, Spirometrie sowie 24h-Blutdruckmessung."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "MedicalProcedure",
          "name": "Infusionstherapien & NAD+",
          "description": "Gezielte Eiseninfusionen, NAD+, hochdosiertes Vitamin C und Vitalstoffinfusionen."
        }
      },
      {
        "@type": "Offer",
        "name": "Verkehrsmedizinische Untersuchung Stufe 1",
        "description": "Gesetzlich vorgeschriebene verkehrsmedizinische Kontrolluntersuchung alle 2 Jahre für Senioren ab 75 Jahren (Kat. A, A1, B, B1, F, G, M) gemäss SVG.",
        "category": "Verkehrsmedizin",
        "url": `${CANONICAL}/verkehrsmedizin`,
        "priceCurrency": "CHF"
      },
      {
        "@type": "Offer",
        "name": "Verkehrsmedizinische Untersuchung Stufe 2",
        "description": "Periodische verkehrsmedizinische Eignungsprüfung der 2. medizinischen Gruppe für Berufschauffeure (LKW Kat. C/C1, Bus Kat. D/D1, Taxi BPT, Ambulanz) gemäss SVG.",
        "category": "Verkehrsmedizin",
        "url": `${CANONICAL}/verkehrsmedizin`,
        "priceCurrency": "CHF"
      },
      {
        "@type": "Offer",
        "name": "Verkehrsmedizinische Untersuchung Stufe 3",
        "description": "Spezialisierte verkehrsmedizinische Abklärung bei Vorerkrankungen (Herz, Diabetes, Schlaganfall, Epilepsie) und behördliche Auflagen nach Führerausweisentzug.",
        "category": "Verkehrsmedizin",
        "url": `${CANONICAL}/verkehrsmedizin`,
        "priceCurrency": "CHF"
      },
      {
        "@type": "Offer",
        "name": "Fahreignungsuntersuchung",
        "description": "Amtlich anerkannte Beurteilung der Fahreignung nach den Richtlinien des Strassenverkehrsamtes (StVA) und der Schweizerischen Gesellschaft für Rechtsmedizin (SGRM).",
        "category": "Verkehrsmedizin",
        "url": `${CANONICAL}/verkehrsmedizin`,
        "priceCurrency": "CHF"
      },
      {
        "@type": "Offer",
        "name": "Strassenverkehrsuntersuchung",
        "description": "Behördliche Kontrolluntersuchung für das Strassenverkehrsamt (StVA Zürich & Schweiz) mit Sehtest, Hörtest, kognitiver Prüfung und Attestausstellung.",
        "category": "Verkehrsmedizin",
        "url": `${CANONICAL}/verkehrsmedizin`,
        "priceCurrency": "CHF"
      },
      {
        "@type": "Offer",
        "name": "Ärztliche Untersuchung für den Führerausweis",
        "description": "Offizielle ärztliche Eignungsuntersuchung zur Erteilung, Verlängerung oder Wiedererteilung des Führerausweises bei anerkannten Vertrauensärzten (Dr. Abuawad & Frau Dr. Rodrigues).",
        "category": "Verkehrsmedizin",
        "url": `${CANONICAL}/verkehrsmedizin`,
        "priceCurrency": "CHF"
      }
    ]
  },
  "isAcceptingNewPatients": true,
  "paymentAccepted": ["Cash", "Credit Card", "Debit Card", "Invoice", "Krankenkasse (KVG)"],
  "currenciesAccepted": "CHF",
  "priceRange": "$$",
  "sameAs": [
    "https://www.facebook.com/people/Praxen-Jerumed/61561645107988/",
    "https://www.instagram.com/praxenjerumed/"
  ]
};

/* ── WebSite Schema ── */
const webSiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${CANONICAL}/#website`,
  "url": CANONICAL,
  "name": "Praxis Felsenau",
  "description": "Hausarzt & Familienpraxis in Wald ZH. Moderne medizinische Versorgung, eigene Apotheke und In-House Labor.",
  "publisher": { "@id": `${CANONICAL}/#clinic` },
  "inLanguage": "de-CH",
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": `${CANONICAL}/#services`
    },
    "query-input": "required name=search_term_string"
  }
};

/* ── Breadcrumb Schema ── */
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": CANONICAL
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Leistungen",
      "item": `${CANONICAL}/#services`
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Über uns",
      "item": `${CANONICAL}/#about`
    },
    {
      "@type": "ListItem",
      "position": 4,
      "name": "Team",
      "item": `${CANONICAL}/#team`
    },
    {
      "@type": "ListItem",
      "position": 5,
      "name": "Kontakt",
      "item": `${CANONICAL}/#contact`
    }
  ]
};

/* ── FAQPage Schema ── */
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Nimmt die Hausarztpraxis Felsenau neue Patientinnen und Patienten auf?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ja, wir nehmen jederzeit gerne neue Patientinnen und Patienten aller Altersgruppen für die hausärztliche Grundversorgung auf. Wir arbeiten mit allen Schweizer Krankenkassen (Grundversicherung KVG, Hausarzt- und HMO-Modelle) zusammen. Termine können bequem online gebucht oder telefonisch unter 055 246 18 55 vereinbart werden."
      }
    },
    {
      "@type": "Question",
      "name": "Bieten Sie kurzfristige Akuttermine bei plötzlichen Beschwerden an?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Bei akuten Beschwerden, fieberhaften Infekten oder Schmerzen vergeben wir während unserer Öffnungszeiten gerne zeitnahe Termine am selben Tag. Bitte melden Sie sich vorab kurz telefonisch unter 055 246 18 55 an oder nutzen Sie unsere Online-Terminbuchung, damit wir Sie optimal einplanen können."
      }
    },
    {
      "@type": "Question",
      "name": "Welche diagnostischen Abklärungen stehen direkt in der Praxis Felsenau zur Verfügung?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "In unserer Praxis an der Rosenthalstrasse 7a bieten wir moderne In-House-Diagnostik: Unser praxiseigenes Labor liefert wichtige Entzündungs- und Blutwerte (wie CRP, Blutbild, Blutzucker) sowie Urinanalysen meist innerhalb von 10 bis 15 Minuten. Zudem führen wir Ruhe- und Langzeit-EKG sowie Lungenfunktionsprüfungen (Spirometrie) direkt vor Ort durch."
      }
    },
    {
      "@type": "Question",
      "name": "Wo befindet sich die Hausarztpraxis Felsenau und wie ist die Erreichbarkeit?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Die Praxis befindet sich an der Rosenthalstrasse 7a in 8636 Wald ZH, nur wenige Gehminuten vom Bahnhof Wald entfernt. Wir sind verkehrsgünstig erreichbar aus Wald, Laupen, Rüti ZH, Hinwil, Eschenbach und dem gesamten Zürcher Oberland. Kostenlose Parkplätze stehen direkt vor dem Praxisgebäude zur Verfügung."
      }
    }
  ]
};

/* ══════════ Exportierte Komponente ══════════ */
export default function JsonLd() {
  return (
    <>
      {/* MedicalBusiness / Praxis */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(medicalBusinessSchema),
        }}
      />
      {/* WebSite */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webSiteSchema),
        }}
      />
      {/* Breadcrumbs */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      {/* FAQPage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
    </>
  );
}
