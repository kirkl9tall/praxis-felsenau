import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import FooterClient from '@/components/FooterClient';
import { SITE } from '@/data/siteData';
import {
  CalendarIcon,
  PhoneIcon,
  MapPinIcon,
  ClockIcon,
  ArrowRightIcon,
  MailIcon,
} from '@/components/Icons';

export const metadata = {
  title: 'Verkehrsmedizin Stufe 3 Felsenau & Wald ZH | Strassenverkehrsuntersuchung Zürich',
  description:
    'Amtlich anerkannte Verkehrsmedizin Stufe 3 felsenau & Strassenverkehrsuntersuchung Zürich in Wald ZH. Fahreignungsuntersuchung Zürich für Senioren, Chauffeure & Stufe 3.',
  alternates: {
    canonical: 'https://praxis-felsenau.ch/verkehrsmedizin',
  },
  openGraph: {
    title: 'Verkehrsmedizin Stufe 3 Felsenau & Wald ZH | Strassenverkehrsuntersuchung Zürich',
    description:
      'Amtlich anerkannte verkehrsmedizinische Untersuchung Zürich und Strassenverkehrsuntersuchung der Stufen 1, 2 und 3 für das Strassenverkehrsamt Zürich an der Rosenthalstrasse 7a in Wald ZH.',
    url: 'https://praxis-felsenau.ch/verkehrsmedizin',
    images: [
      {
        url: '/images/services/Fahreignungsabklärung.webp',
        width: 800,
        height: 600,
        alt: 'Verkehrsmedizinische Untersuchung in der Praxis Felsenau Wald ZH',
      },
    ],
    type: 'article',
    locale: 'de_CH',
  },
};

export default function VerkehrsmedizinFelsenauPage() {
  const procedureSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    '@id': 'https://praxis-felsenau.ch/verkehrsmedizin#procedure',
    name: 'Verkehrsmedizinische Kontrolluntersuchung Stufen 1, 2 und 3',
    description:
      'Amtlich anerkannte verkehrsmedizinische Fahreignungsuntersuchung der Stufen 1 bis 3 nach den Richtlinien des Strassenverkehrsamtes für Senioren, Berufschauffeure und bei behördlichen Auflagen.',
    url: 'https://praxis-felsenau.ch/verkehrsmedizin',
    image: 'https://praxis-felsenau.ch/images/services/Fahreignungsabklärung.webp',
    procedureType: 'http://schema.org/NoninvasiveProcedure',
    provider: {
      '@type': ['MedicalClinic', 'MedicalBusiness'],
      '@id': 'https://praxis-felsenau.ch/#clinic',
      name: 'Praxis Felsenau',
      url: 'https://praxis-felsenau.ch',
      telephone: '+41 55 246 18 55',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Rosenthalstrasse 7a',
        addressLocality: 'Wald ZH',
        postalCode: '8636',
        addressCountry: 'CH',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Verkehrsmedizinische Untersuchungen & Fahreignung (Stufen 1–3)',
        itemListElement: [
          {
            '@type': 'Offer',
            name: 'Verkehrsmedizinische Untersuchung Stufe 1',
            description: 'Gesetzlich vorgeschriebene verkehrsmedizinische Kontrolluntersuchung alle 2 Jahre für Senioren ab 75 Jahren (Kat. A, A1, B, B1, F, G, M) gemäss SVG.',
            category: 'Verkehrsmedizin',
            url: 'https://praxis-felsenau.ch/verkehrsmedizin',
            priceCurrency: 'CHF',
          },
          {
            '@type': 'Offer',
            name: 'Verkehrsmedizinische Untersuchung Stufe 2',
            description: 'Periodische verkehrsmedizinische Eignungsprüfung der 2. medizinischen Gruppe für Berufschauffeure (LKW Kat. C/C1, Bus Kat. D/D1, Taxi BPT, Ambulanz) gemäss SVG.',
            category: 'Verkehrsmedizin',
            url: 'https://praxis-felsenau.ch/verkehrsmedizin',
            priceCurrency: 'CHF',
          },
          {
            '@type': 'Offer',
            name: 'Verkehrsmedizinische Untersuchung Stufe 3',
            description: 'Spezialisierte verkehrsmedizinische Abklärung bei Vorerkrankungen (Herz, Diabetes, Schlaganfall, Epilepsie) und behördliche Auflagen nach Führerausweisentzug.',
            category: 'Verkehrsmedizin',
            url: 'https://praxis-felsenau.ch/verkehrsmedizin',
            priceCurrency: 'CHF',
          },
          {
            '@type': 'Offer',
            name: 'Fahreignungsuntersuchung',
            description: 'Amtlich anerkannte Beurteilung der Fahreignung nach den Richtlinien des Strassenverkehrsamtes (StVA) und der Schweizerischen Gesellschaft für Rechtsmedizin (SGRM).',
            category: 'Verkehrsmedizin',
            url: 'https://praxis-felsenau.ch/verkehrsmedizin',
            priceCurrency: 'CHF',
          },
          {
            '@type': 'Offer',
            name: 'Strassenverkehrsuntersuchung',
            description: 'Behördliche Kontrolluntersuchung für das Strassenverkehrsamt (StVA Zürich & Schweiz) mit Sehtest, Hörtest, kognitiver Prüfung und Attestausstellung.',
            category: 'Verkehrsmedizin',
            url: 'https://praxis-felsenau.ch/verkehrsmedizin',
            priceCurrency: 'CHF',
          },
          {
            '@type': 'Offer',
            name: 'Ärztliche Untersuchung für den Führerausweis',
            description: 'Offizielle ärztliche Eignungsuntersuchung zur Erteilung, Verlängerung oder Wiedererteilung des Führerausweises bei anerkannten Vertrauensärzten (Dr. Abuawad & Frau Dr. Rodrigues).',
            category: 'Verkehrsmedizin',
            url: 'https://praxis-felsenau.ch/verkehrsmedizin',
            priceCurrency: 'CHF',
          },
        ],
      },
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': 'https://praxis-felsenau.ch/verkehrsmedizin#breadcrumb',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Startseite',
        item: 'https://praxis-felsenau.ch',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Leistungen',
        item: 'https://praxis-felsenau.ch/#services',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Verkehrsmedizin (Stufen 1–3)',
        item: 'https://praxis-felsenau.ch/verkehrsmedizin',
      },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Bieten Sie die Strassenverkehrsuntersuchung Zürich und Verkehrsmedizin Stufe 3 felsenau an?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Ja, in der Praxis Felsenau an der Rosenthalstrasse 7a führen wir die behördlich anerkannte Strassenverkehrsuntersuchung Zürich für Senioren (Stufe 1), die Strassenverkehrsuntersuchung Stufe 2 Zürich für Berufschauffeure sowie die Verkehrsmedizin Stufe 3 felsenau und Strassenverkehrsuntersuchung Stufe 3 Zürich bei Vorerkrankungen oder StVA-Auflagen durch.',
        },
      },
      {
        '@type': 'Question',
        name: 'Wo finde ich eine verkehrsmedizinische Untersuchung in meiner Nähe im Zürcher Oberland?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Wenn Sie eine verkehrsmedizinische Untersuchung in meiner Nähe oder eine Fahreignungsuntersuchung Zürich suchen, bietet Ihnen die Praxis Felsenau in Wald ZH eine ideale Erreichbarkeit für das gesamte Zürcher Oberland sowie Nachbargemeinden.',
        },
      },
      {
        '@type': 'Question',
        name: 'Welche Untersuchungsstufen führen Sie in der Praxis Felsenau in Wald ZH durch?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'In der Praxis Felsenau führen wir behördlich anerkannte Untersuchungen der Stufen 1, 2 und 3 durch: Stufe 1 für Senioren ab 75 Jahren, Stufe 2 für Berufschauffeure (LKW, Bus, Taxi) sowie Stufe 3 bei besonderen medizinischen Vorerkrankungen oder behördlichen Auflagen des Strassenverkehrsamtes.',
        },
      },
      {
        '@type': 'Question',
        name: 'Welche Ärzte führen die verkehrsmedizinische Untersuchung in Wald ZH durch?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Die Untersuchungen werden von unseren anerkannten Verkehrsmedizinern Dipl. Arzt Awad Abuawad (Stufen 1–3) und Frau Dr. med. (RO) Saskia Rodriguez (Stufen 1–3) an der Rosenthalstrasse 7a durchgeführt.',
        },
      },
      {
        '@type': 'Question',
        name: 'Was muss ich zum Untersuchungstermin mitbringen?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Bitte bringen Sie das offizielle Aufgebotsformular des Strassenverkehrsamtes, einen amtlichen Lichtbildausweis (ID/Pass), Ihren aktuellen Führerausweis, Ihre Sehhilfe (Brille/Kontaktlinsen inklusive aktuellem Brillenpass) sowie Ihre Medikamentenliste mit.',
        },
      },
      {
        '@type': 'Question',
        name: 'Werden die Kosten der Untersuchung von der Krankenkasse bezahlt?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Nein, verkehrsmedizinische Untersuchungen sind administrative Kontrollprüfungen gemäss SVG und keine Pflichtleistung der Krankenkasse (KVG). Die Gebühr ist als Selbstzahlerleistung direkt vor Ort zu begleichen.',
        },
      },
      {
        '@type': 'Question',
        name: 'Können auch Aufgebote ausserkantonaler Strassenverkehrsämter bearbeitet werden?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Ja, als offiziell anerkannte Verkehrsmediziner können unsere Ärzte Formulare aller Schweizer Kantone (z. B. Zürich, St. Gallen, Schwyz, Glarus) prüfen und beglaubigen.',
        },
      },
    ],
  };

  return (
    <div className="felsenauVmWrapper">
      <Navbar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(procedureSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <main role="main" className="serviceDetailMain">
        {/* Hero Section */}
        <section className="serviceHero">
          <div className="serviceHeroContent">
            <nav aria-label="Breadcrumb">
              <Link href="/" className="serviceBack">
                ← Startseite
              </Link>{' '}
              <span style={{ opacity: 0.6 }}>/</span>{' '}
              <Link href="/#services" className="serviceBack" style={{ marginLeft: 6 }}>
                Leistungen
              </Link>
            </nav>

            <div className="vmBadge">Offizielle StVA Untersuchungsstelle Stufen 1–3</div>

            <h1>Verkehrsmedizin Stufe 3 Felsenau &amp; Strassenverkehrsuntersuchung Zürich (Stufen 1–3)</h1>

            <p>
              Behördlich anerkannte verkehrsmedizinische Untersuchung Zürich und Fahreignungsuntersuchung in der
              Praxis Felsenau an der Rosenthalstrasse 7a in Wald ZH – für Senioren ab 75, Berufschauffeure und
              besondere Auflagen der Stufe 3 im Zürcher Oberland.
            </p>

            <div className="heroCtaWrap">
              <a
                href={SITE.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btnHeroPrimary"
              >
                <CalendarIcon size={18} /> Online-Termin buchen
              </a>
              <a href={`tel:${SITE.phoneTel}`} className="btnHeroSecondary">
                <PhoneIcon size={18} /> {SITE.phone}
              </a>
            </div>
          </div>
        </section>

        {/* Content Container */}
        <div className="serviceDetailContainer">
          {/* Vorgeschlagener Webseitentext Banner */}
          <section className="officialAnnouncementSection">
            <div className="officialAnnouncementCard">
              <span className="officialBadge">Offizielle Information der Jerumed-Praxen</span>
              <h2 className="announcementTitle">Verkehrsmedizinische Untersuchungen – Stufe 1, 2 und 3</h2>
              <p className="announcementLead">
                Die Jerumed-Praxen bieten verkehrsmedizinische Fahreignungsuntersuchungen und Strassenverkehrsuntersuchungen der Stufen 1, 2 und 3 an fünf zentralen Praxisstandorten im Kanton Zürich an:
              </p>
              <ul className="announcementList" style={{ margin: '14px 0 18px 20px', lineHeight: '1.9', color: '#1b424a', fontSize: '1.02rem' }}>
                <li><strong>Verkehrsmedizin Stufe 3 felsenau</strong> – Praxis Felsenau (Rosenthalstrasse 7a, 8636 Wald ZH)</li>
                <li><strong>Verkehrsmedizin Stufe 3 Altstetten</strong> – Hausarztpraxis Zürich Altstetten (Badenerstrasse 621, 8048 Zürich)</li>
                <li><strong>Verkehrsmedizin Stufe 3 Seefeld</strong> – Hausarztpraxis am Seefeld (Seefeldstrasse 187, 8008 Zürich)</li>
                <li><strong>Strassenverkehrsuntersuchung Dübendorf</strong> – Hausarztpraxis Dübendorf (Leepüntstrasse 5, 8600 Dübendorf)</li>
                <li><strong>Strassenverkehrsuntersuchung winterthur</strong> – Hausarztpraxis Winterthur (Eichgutstrasse 1, 8400 Winterthur)</li>
              </ul>
              <p className="announcementLead">
                Die Untersuchungen erfolgen durch entsprechend anerkannte Ärzte, darunter <strong>Dipl. Arzt Awad Abuawad</strong> und <strong>Frau Dr. med. (RO) Saskia Rodriguez</strong>.
              </p>
              <p className="announcementLead">
                Patientinnen und Patienten können ihren Termin am gewünschten Standort vereinbaren.
              </p>
              <div style={{ marginTop: 22 }}>
                <a
                  href={SITE.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btnHeroPrimary"
                  style={{ display: 'inline-flex', padding: '14px 26px' }}
                >
                  <CalendarIcon size={18} /> Jetzt Termin für Ihre verkehrsmedizinische Untersuchung buchen
                </a>
              </div>
            </div>
          </section>

          {/* Main Visual Card */}
          <div className="mainVisualCard">
            <Image
              src="/images/services/Fahreignungsabklärung.webp"
              alt="Verkehrsmedizinische Untersuchung und Fahreignungsabklärung in der Praxis Felsenau Wald ZH"
              width={880}
              height={420}
              priority
              style={{ width: '100%', height: 'auto', maxHeight: 420, objectFit: 'cover', display: 'block' }}
            />
          </div>

          {/* Intro Section */}
          <section className="contentSection">
            <h2 className="sectionHeading">
              Ihre verkehrsmedizinische Fahreignungsabklärung im Zürcher Oberland
            </h2>
            <p className="leadParagraph">
              Die Mobilität mit dem Auto oder Motorrad bedeutet Lebensqualität und Unabhängigkeit. Um die
              Verkehrssicherheit auf Schweizer Strassen verlässlich zu gewährleisten, verlangt der
              Gesetzgeber regelmässige ärztliche Kontrolluntersuchungen. In der Praxis Felsenau an der
              Rosenthalstrasse 7a in Wald ZH führen unsere behördlich anerkannten Verkehrsmediziner
              Untersuchungen aller drei gesetzlichen Stufen (1, 2 und 3) sorgfältig, einfühlsam und ohne
              lange Wartezeiten durch.
            </p>
          </section>

          {/* The 3 Examination Levels */}
          <section className="contentSection">
            <h2 className="sectionHeading">Die 3 gesetzlichen Untersuchungsstufen im Überblick</h2>
            <div className="levelsGrid">
              <div className="levelCard">
                <div className="levelBadge">Stufe 1</div>
                <h3>Senioren ab 75 Jahren (Private Kategorien)</h3>
                <p>
                  Gesetzlich vorgeschriebene Kontrolluntersuchung alle 2 Jahre für Seniorinnen und Senioren
                  ab dem 75. Lebensjahr gemäss Strassenverkehrsgesetz (SVG).
                </p>
                <ul className="bulletList">
                  <li>Führerausweis-Kategorien: A, A1, B, B1, F, G, M (PW und Motorräder).</li>
                  <li>Überprüfung von Sehschärfe, Gesichtsfeld, Hörvermögen und Beweglichkeit.</li>
                  <li>Testung von Herz-Kreislauf-Funktion, Reflexen und geistiger Leistungsfähigkeit.</li>
                  <li>Direkte Ausstellung des offiziellen Attests für das Strassenverkehrsamt.</li>
                </ul>
              </div>

              <div className="levelCard">
                <div className="levelBadge">Stufe 2</div>
                <h3>Strassenverkehrsuntersuchung Stufe 2 Zürich – Berufschauffeure</h3>
                <p>
                  Regelmässige verkehrsmedizinische Eignungsprüfungen der 2. medizinischen Gruppe für den
                  professionellen Güter- und Personentransport im Rahmen der Strassenverkehrsuntersuchung Stufe 2 Zürich.
                </p>
                <ul className="bulletList">
                  <li>Lastwagen (Kat. C, C1), Busse (Kat. D, D1) und Anhängerzüge (CE, DE).</li>
                  <li>Gewerbsmässiger Personentransport (BPT / Taxi) und Ambulanz-Einsatzfahrer.</li>
                  <li>Erweiterte medizinische Abklärung nach 5-Jahres- bzw. 3-Jahres-Intervallen.</li>
                  <li>Urin-Schnellanalysen und kardiovaskuläre Risikobeurteilung vor Ort.</li>
                </ul>
              </div>

              <div className="levelCard">
                <div className="levelBadge">Stufe 3</div>
                <h3>Verkehrsmedizin Stufe 3 felsenau &amp; Strassenverkehrsuntersuchung Stufe 3 Zürich</h3>
                <p>
                  Spezialisierte verkehrsmedizinische Begutachtung im Rahmen der Verkehrsmedizin Stufe 3 felsenau sowie der übergeordneten Strassenverkehrsuntersuchung Stufe 3 Zürich bei chronischen Vorerkrankungen oder nach behördlichem Führerausweisentzug.
                </p>
                <ul className="bulletList">
                  <li>Untersuchung nach Herzinfarkt, Bypass-Operation oder Schlaganfall.</li>
                  <li>Beurteilung bei Diabetes mellitus (Hypoglykämie-Risiko) oder Epilepsie.</li>
                  <li>Fahreignung bei neurologischen oder kognitiven Einschränkungen.</li>
                  <li>Behördliche Wiederzulassungsprüfungen nach Führerausweisentzug.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Examining Doctors */}
          <section className="contentSection doctorsSection">
            <h2 className="sectionHeading">Ihre untersuchenden Ärzte in der Praxis Felsenau</h2>
            <p style={{ color: 'var(--text-light, #4a575c)', marginBottom: 24, fontSize: '1.05rem' }}>
              Die verkehrsmedizinischen Untersuchungen an der Rosenthalstrasse 7a in Wald ZH werden durch
              unsere behördlich anerkannten und erfahrenen Ärzte durchgeführt:
            </p>

            <div className="doctorProfilesGrid">
              {/* Doctor 1 */}
              <div className="doctorProfileCard">
                <div className="doctorPhotoWrap">
                  <Image
                    src="/images/team/Dr. Awad.webp"
                    alt="Dipl. Arzt Awad Abuawad – Anerkannter Verkehrsmediziner Stufen 1–3"
                    width={180}
                    height={180}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div className="doctorInfo">
                  <div className="doctorStufenTag">Anerkannter Verkehrsmediziner Stufen 1–3</div>
                  <h3>Dipl. Arzt Awad Abuawad</h3>
                  <p className="doctorTitle">Leitender Arzt & Allgemeinmediziner FMH</p>
                  <p className="doctorDesc">
                    Offiziell anerkannter Vertrauensarzt für verkehrsmedizinische Kontrolluntersuchungen
                    der Stufen 1, 2 und 3 für das Strassenverkehrsamt des Kantons Zürich und angrenzender
                    Kantone (St. Gallen, Schwyz).
                  </p>
                  <Link href="/aerzte/dipl-arzt-awad-abuawad" className="doctorProfileLink">
                    Arztprofil ansehen <ArrowRightIcon size={14} />
                  </Link>
                </div>
              </div>

              {/* Doctor 2 */}
              <div className="doctorProfileCard">
                <div className="doctorPhotoWrap">
                  <Image
                    src="/images/team/Dr. Saskia.webp"
                    alt="Dr. med. (RO) Saskia Rodriguez – Behördlich anerkannte Verkehrsmedizinerin"
                    width={180}
                    height={180}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div className="doctorInfo">
                  <div className="doctorStufenTag">Anerkannte Verkehrsmedizinerin Stufen 1–3</div>
                  <h3>Dr. med. (RO) Saskia Rodriguez</h3>
                  <p className="doctorTitle">Diplomierte Ärztin für Allgemeinmedizin</p>
                  <p className="doctorDesc">
                    Behördlich anerkannte Verkehrsmedizinerin der Stufen 1, 2 und 3. Erfahren in der
                    wertschätzenden Begleitung älterer Patientinnen und Patienten und gründlichen
                    Präventionsanalysen.
                  </p>
                  <Link href="/aerzte/dr-saskia-rodriguez" className="doctorProfileLink">
                    Arztprofil ansehen <ArrowRightIcon size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Location & Contact Info */}
          <section className="contentSection locationSection">
            <h2 className="sectionHeading">Verkehrsmedizinische Untersuchung in meiner Nähe – Standort Praxis Felsenau (Wald ZH)</h2>
            <p style={{ color: '#4b5563', marginBottom: 24, fontSize: '1.05rem', lineHeight: '1.6' }}>
              Sie suchen eine behördlich anerkannte verkehrsmedizinische Untersuchung in meiner Nähe oder eine Fahreignungsuntersuchung Zürich? Unsere barrierefreie Praxis Felsenau an der Rosenthalstrasse 7a in Wald ZH ist für Patientinnen und Patienten aus dem Zürcher Oberland, Wald ZH, Hinwil, Rüti ZH, Dürnten, Bubikon sowie Eschenbach und Rapperswil-Jona schnell und unkompliziert erreichbar.
            </p>
            <div className="locationGrid">
              <div className="locationDetailsCard">
                <div className="infoRow">
                  <MapPinIcon size={22} className="infoIcon" />
                  <div>
                    <strong>Adresse:</strong>
                    <p>Praxis Felsenau</p>
                    <p>{SITE.addressStreet}, {SITE.addressCity}</p>
                    <p style={{ fontSize: '0.9rem', color: '#6b7280', marginTop: 4 }}>
                      (Bequem erreichbar aus Wald ZH, Rüti ZH, Hinwil, Bubikon und Eschenbach SG)
                    </p>
                    <a
                      href={SITE.mapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inlineLink"
                    >
                      In Google Maps öffnen →
                    </a>
                  </div>
                </div>

                <div className="infoRow">
                  <PhoneIcon size={22} className="infoIcon" />
                  <div>
                    <strong>Telefon für Termine:</strong>
                    <p>
                      <a href={`tel:${SITE.phoneTel}`} className="phoneHighlight">
                        {SITE.phone}
                      </a>
                    </p>
                    <p style={{ fontSize: '0.9rem', color: '#6b7280' }}>
                      Direkte telefonische Voranmeldung für das Strassenverkehrsamt
                    </p>
                  </div>
                </div>

                <div className="infoRow">
                  <ClockIcon size={22} className="infoIcon" />
                  <div>
                    <strong>Öffnungszeiten:</strong>
                    <p>{SITE.hours}</p>
                  </div>
                </div>

                <div className="infoRow">
                  <MailIcon size={22} className="infoIcon" />
                  <div>
                    <strong>E-Mail:</strong>
                    <p>
                      <a href={`mailto:${SITE.email}`} className="inlineLink">
                        {SITE.email}
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              {/* Booking CTA Box */}
              <div className="bookingCtaCard">
                <div className="bookingCtaBadge">Online-Terminbuchung</div>
                <h3>Jetzt Termin zur Fahreignungsuntersuchung buchen</h3>
                <p>
                  Sichern Sie sich Ihren Wunschtermin bequem online in wenigen Schritten. Sie erhalten
                  eine sofortige Buchungsbestätigung.
                </p>
                <div className="bookingActionBtns">
                  <a
                    href={SITE.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btnBookLarge"
                  >
                    <CalendarIcon size={20} /> Direkt online buchen
                  </a>
                  <a href={`tel:${SITE.phoneTel}`} className="btnCallLarge">
                    <PhoneIcon size={20} /> Telefonische Anfrage
                  </a>
                </div>
                <div className="guaranteeNote">
                  ✓ Kurze Wartezeiten • Schneller Befundbericht • Alle Kantone anerkannt
                </div>
              </div>
            </div>
          </section>

          {/* Checklist */}
          <section className="contentSection">
            <h2 className="sectionHeading">Checkliste: Was Sie zum Termin mitbringen müssen</h2>
            <div className="checklistCard">
              <ul className="checklist">
                <li>
                  <strong>Offizielles Aufgebotsformular:</strong> Das Ihnen vom Strassenverkehrsamt
                  zugestellte Untersuchungsformular im Original.
                </li>
                <li>
                  <strong>Amtlicher Lichtbildausweis:</strong> Gültige Identitätskarte (ID) oder Reisepass.
                </li>
                <li>
                  <strong>Aktueller Führerausweis:</strong> Im Original zur Vorlage.
                </li>
                <li>
                  <strong>Sehhilfen & Brillenpass:</strong> Ihre Brille oder Kontaktlinsen inklusive des
                  aktuellen Brillenpasses oder augenärztlichen Berichts.
                </li>
                <li>
                  <strong>Medikamentenliste:</strong> Aufstellung aller regelmässig eingenommenen
                  Medikamente mit Dosierung.
                </li>
              </ul>
            </div>
          </section>

          {/* Section: Untersuchungsablauf */}
          <section className="contentSection">
            <h2 className="sectionHeading">Untersuchungsablauf – Schritt für Schritt zu Ihrem Zeugnis</h2>
            <div className="stepsGrid">
              <div className="stepCard">
                <div className="stepNumber">01</div>
                <h3>Empfang & Anamnese</h3>
                <p>
                  Prüfung Ihrer mitgebrachten Dokumente (Aufgebotsformular, ID, Führerausweis) und
                  Erfassung Ihrer gesundheitlichen Vorgeschichte sowie Medikation.
                </p>
              </div>
              <div className="stepCard">
                <div className="stepNumber">02</div>
                <h3>Seh- und Hörtest</h3>
                <p>
                  Standardisierte Prüfung von Sehschärfe (mit/ohne Sehhilfe), Gesichtsfeld,
                  Dämmerungssehen und Gehör gemäss den gesetzlichen Anforderungen der jeweiligen Stufe.
                </p>
              </div>
              <div className="stepCard">
                <div className="stepNumber">03</div>
                <h3>Körperliche & kognitive Prüfung</h3>
                <p>
                  Blutdruckmessung, kardiovaskulärer Check, Prüfung von Reflexen, Motorik, Gleichgewicht
                  und Orientierungs- bzw. Reaktionsfähigkeit.
                </p>
              </div>
              <div className="stepCard">
                <div className="stepNumber">04</div>
                <h3>Attest & StVA-Freigabe</h3>
                <p>
                  Besprechung des Befunds, direktes Ausfüllen und Abstempeln Ihres amtlichen Zeugnisses
                  für das Strassenverkehrsamt ohne Verzögerung.
                </p>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="contentSection">
            <h2 className="sectionHeading">Häufig gestellte Fragen (FAQ)</h2>
            <div className="faqGrid">
              <div className="faqCard">
                <h4>Führen Sie die Strassenverkehrsuntersuchung Stufe 2 Zürich und Verkehrsmedizin Stufe 3 felsenau durch?</h4>
                <p>
                  Ja. In der Praxis Felsenau führen wir die behördlich anerkannte Strassenverkehrsuntersuchung Stufe 2 Zürich für Berufschauffeure (LKW, Bus, Taxi) sowie die spezialisierte Verkehrsmedizin Stufe 3 felsenau und Strassenverkehrsuntersuchung Stufe 3 Zürich bei Vorerkrankungen und Auflagen des Strassenverkehrsamtes durch.
                </p>
              </div>
              <div className="faqCard">
                <h4>Wo finde ich eine verkehrsmedizinische Untersuchung in meiner Nähe im Zürcher Oberland?</h4>
                <p>
                  Wenn Sie eine behördlich anerkannte verkehrsmedizinische Untersuchung in meiner Nähe oder eine Fahreignungsuntersuchung Zürich suchen, bietet die Praxis Felsenau in Wald ZH schnelle Online-Termine für das gesamte Zürcher Oberland mit direkter Attestausstellung.
                </p>
              </div>
              <div className="faqCard">
                <h4>Ab welchem Alter gilt die Senioren-Kontrolluntersuchung?</h4>
                <p>
                  Im Kanton Zürich und in der gesamten Schweiz gilt die Altersgrenze von 75 Jahren. Sie
                  erhalten vom kantonalen Strassenverkehrsamt rechtzeitig eine schriftliche Aufforderung.
                </p>
              </div>
              <div className="faqCard">
                <h4>Werden die Kosten von der Krankenkasse bezahlt?</h4>
                <p>
                  Nein. Verkehrsmedizinische Gutachten sind gemäss Bundesgesetz über die Krankenversicherung
                  (KVG) keine Pflichtleistung. Die Tarife sind als Selbstzahlerleistung vor Ort zu begleichen.
                </p>
              </div>
              <div className="faqCard">
                <h4>Können auch Aufgebote aus Nachbarkantonen (z. B. SG, SZ) untersucht werden?</h4>
                <p>
                  Ja. Als eidgenössisch anerkannte Verkehrsmediziner können unsere Ärzte Formulare aller
                  Kantone (z. B. Zürich, St. Gallen, Schwyz, Glarus) offiziell bearbeiten und abstempeln.
                </p>
              </div>
            </div>
          </section>

          {/* Related Services */}
          <section className="contentSection otherServicesSection">
            <h2 className="sectionHeading">Weitere medizinische Leistungen in der Praxis Felsenau</h2>
            <div className="otherServicesGrid">
              <Link href="/leistungen/check-ups" className="otherServiceCard">
                <h4>Vorsorge-Check-up</h4>
                <p>Umfassende präventive Gesundheitsuntersuchungen und Herz-Kreislauf-Checks.</p>
              </Link>
              <Link href="/leistungen/herzuntersuchung" className="otherServiceCard">
                <h4>Herzuntersuchung (EKG)</h4>
                <p>Ruhe-EKG, Belastungs-EKG und kardiologische Diagnostik vor Ort.</p>
              </Link>
              <Link href="/leistungen/labor" className="otherServiceCard">
                <h4>In-House Praxislabor</h4>
                <p>Qualab-zertifizierte Sofortanalysen von Blut, Urin und Entzündungsmarkern.</p>
              </Link>
              <Link href="/leistungen/akutsprechstunde" className="otherServiceCard">
                <h4>Akutsprechstunde</h4>
                <p>Rasche medizinische Hilfe nach Voranmeldung in Wald ZH.</p>
              </Link>
            </div>
          </section>
        </div>
      </main>

      <FooterClient />

      <style dangerouslySetInnerHTML={{ __html: `
        .felsenauVmWrapper {
          font-family: var(--font-source-sans-3, -apple-system, BlinkMacSystemFont, sans-serif);
          color: #2a3235;
          background: #fafcfc;
          min-height: 100vh;
        }
        .serviceHero {
          background: linear-gradient(135deg, #1b424a, #123035);
          padding: clamp(90px, 10vw, 130px) 24px clamp(50px, 7vw, 80px);
          text-align: center;
          color: white;
          position: relative;
        }
        .serviceHeroContent {
          max-width: 900px;
          margin: 0 auto;
        }
        .serviceBack {
          color: #ffc107;
          font-size: 14.5px;
          font-weight: 600;
          text-decoration: none;
          display: inline-block;
          margin-bottom: 18px;
        }
        .vmBadge {
          display: inline-block;
          background: rgba(255, 193, 7, 0.18);
          border: 1px solid rgba(255, 193, 7, 0.4);
          color: #ffc107;
          font-size: 13.5px;
          font-weight: 700;
          padding: 6px 16px;
          border-radius: 999px;
          margin-bottom: 20px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .serviceHero h1 {
          font-family: var(--font-playfair-display, serif);
          font-size: clamp(28px, 4.2vw, 44px);
          font-weight: 700;
          line-height: 1.25;
          margin-bottom: 18px;
          color: #ffffff;
        }
        .serviceHero p {
          font-size: clamp(16px, 2vw, 19px);
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.9);
          max-width: 760px;
          margin: 0 auto 30px;
        }
        .heroCtaWrap {
          display: flex;
          justify-content: center;
          gap: 16px;
          flex-wrap: wrap;
        }
        .btnHeroPrimary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #ffc107;
          color: #123035;
          font-weight: 700;
          padding: 14px 28px;
          border-radius: 8px;
          text-decoration: none;
          transition: transform 0.2s, background 0.2s;
        }
        .btnHeroPrimary:hover {
          background: #e0a800;
          transform: translateY(-2px);
        }
        .btnHeroSecondary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.12);
          border: 1px solid rgba(255, 255, 255, 0.3);
          color: white;
          font-weight: 600;
          padding: 14px 26px;
          border-radius: 8px;
          text-decoration: none;
        }
        .serviceDetailContainer {
          max-width: 1040px;
          margin: 0 auto;
          padding: clamp(32px, 5vw, 64px) 24px;
        }
        .mainVisualCard {
          border-radius: 16px;
          overflow: hidden;
          margin-bottom: 48px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
          border: 1px solid #dce5e6;
        }
        .contentSection {
          margin-bottom: 56px;
        }
        .sectionHeading {
          font-family: var(--font-playfair-display, serif);
          font-size: clamp(24px, 3.2vw, 32px);
          font-weight: 700;
          color: #1b424a;
          margin-bottom: 20px;
          line-height: 1.3;
        }
        .leadParagraph {
          font-size: 1.15rem;
          line-height: 1.75;
          color: #374151;
        }
        .levelsGrid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
          gap: 24px;
          margin-top: 24px;
        }
        .levelCard {
          background: #ffffff;
          border: 1px solid #dce5e6;
          border-radius: 14px;
          padding: 28px 24px;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.04);
        }
        .levelBadge {
          display: inline-block;
          background: #fff8e1;
          color: #b78103;
          font-weight: 800;
          font-size: 13px;
          padding: 4px 12px;
          border-radius: 6px;
          margin-bottom: 14px;
        }
        .levelCard h3 {
          font-size: 20px;
          color: #1b424a;
          margin-bottom: 12px;
        }
        .levelCard p {
          font-size: 14.5px;
          line-height: 1.6;
          color: #4a575c;
          margin-bottom: 16px;
        }
        .bulletList {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .bulletList li {
          font-size: 14px;
          line-height: 1.5;
          color: #374151;
          margin-bottom: 10px;
          padding-left: 20px;
          position: relative;
        }
        .bulletList li::before {
          content: '✓';
          position: absolute;
          left: 0;
          color: #e0a800;
          font-weight: 700;
        }
        .doctorProfilesGrid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 24px;
        }
        .doctorProfileCard {
          background: #ffffff;
          border: 1px solid #dce5e6;
          border-radius: 14px;
          padding: 24px;
          display: flex;
          gap: 20px;
          align-items: center;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
        }
        .doctorPhotoWrap {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          overflow: hidden;
          flex-shrink: 0;
          border: 3px solid #fff8e1;
        }
        .doctorInfo {
          flex: 1;
        }
        .doctorStufenTag {
          font-size: 12px;
          font-weight: 700;
          color: #b78103;
          text-transform: uppercase;
          margin-bottom: 4px;
        }
        .doctorInfo h3 {
          font-size: 19px;
          color: #1b424a;
          margin-bottom: 4px;
        }
        .doctorTitle {
          font-size: 13.5px;
          color: #8b9199;
          margin-bottom: 8px;
        }
        .doctorDesc {
          font-size: 13.5px;
          line-height: 1.5;
          color: #4a575c;
          margin-bottom: 10px;
        }
        .doctorProfileLink {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 13px;
          font-weight: 600;
          color: #b78103;
          text-decoration: none;
        }
        .locationGrid {
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          gap: 28px;
        }
        @media (max-width: 820px) {
          .locationGrid {
            grid-template-columns: 1fr;
          }
        }
        .locationDetailsCard {
          background: #ffffff;
          border: 1px solid #dce5e6;
          border-radius: 14px;
          padding: 28px;
        }
        .infoRow {
          display: flex;
          gap: 16px;
          margin-bottom: 22px;
        }
        .infoRow:last-child {
          margin-bottom: 0;
        }
        .phoneHighlight {
          color: #1b424a;
          font-size: 1.25rem;
          font-weight: 800;
          text-decoration: none;
        }
        .inlineLink {
          color: #b78103;
          font-weight: 600;
          text-decoration: none;
        }
        .bookingCtaCard {
          background: linear-gradient(135deg, #fffdf5, #fff8e1);
          border: 1px solid #ffe082;
          border-radius: 14px;
          padding: 32px 28px;
          text-align: center;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .bookingCtaBadge {
          align-self: center;
          background: #ffc107;
          color: #123035;
          font-size: 12px;
          font-weight: 800;
          padding: 4px 12px;
          border-radius: 20px;
          text-transform: uppercase;
          margin-bottom: 12px;
        }
        .bookingCtaCard h3 {
          font-size: 22px;
          color: #1b424a;
          margin-bottom: 12px;
        }
        .bookingCtaCard p {
          font-size: 14.5px;
          line-height: 1.6;
          color: #4a575c;
          margin-bottom: 24px;
        }
        .bookingActionBtns {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .btnBookLarge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          background: #ffc107;
          color: #123035;
          font-weight: 700;
          padding: 14px;
          border-radius: 8px;
          text-decoration: none;
          font-size: 16px;
        }
        .btnCallLarge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          background: white;
          border: 1px solid #dce5e6;
          color: #1b424a;
          font-weight: 700;
          padding: 12px;
          border-radius: 8px;
          text-decoration: none;
        }
        .guaranteeNote {
          margin-top: 18px;
          font-size: 12.5px;
          color: #64748b;
        }
        .checklistCard {
          background: #ffffff;
          border: 1px solid #dce5e6;
          border-radius: 14px;
          padding: 28px;
        }
        .checklist {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .checklist li {
          font-size: 15px;
          line-height: 1.6;
          margin-bottom: 14px;
          padding-left: 28px;
          position: relative;
          color: #374151;
        }
        .checklist li::before {
          content: '✓';
          position: absolute;
          left: 0;
          color: #ffc107;
          font-weight: 800;
          font-size: 18px;
        }
        .faqGrid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
        }
        .faqCard {
          background: #ffffff;
          border: 1px solid #dce5e6;
          border-radius: 12px;
          padding: 22px;
        }
        .faqCard h4 {
          font-size: 16.5px;
          color: #1b424a;
          margin-bottom: 10px;
        }
        .faqCard p {
          font-size: 14px;
          line-height: 1.6;
          color: #4a575c;
        }
        .otherServicesGrid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 16px;
        }
        .otherServiceCard {
          background: #ffffff;
          border: 1px solid #dce5e6;
          border-radius: 10px;
          padding: 18px;
          text-decoration: none;
          color: inherit;
          transition: border-color 0.2s, transform 0.2s;
        }
        .otherServiceCard:hover {
          border-color: #ffc107;
          transform: translateY(-2px);
        }
        .otherServiceCard h4 {
          font-size: 16px;
          color: #1b424a;
          margin-bottom: 6px;
        }
        .otherServiceCard p {
          font-size: 13px;
          color: #64748b;
          line-height: 1.4;
        }
        .officialAnnouncementSection {
          margin-bottom: 36px;
        }
        .officialAnnouncementCard {
          background: linear-gradient(135deg, rgba(255, 193, 7, 0.08), rgba(27, 66, 74, 0.04));
          border: 1.5px solid rgba(255, 193, 7, 0.4);
          border-radius: 16px;
          padding: 32px 28px;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.03);
        }
        .officialBadge {
          display: inline-block;
          background: #1b424a;
          color: #ffc107;
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.6px;
          padding: 4px 12px;
          border-radius: 999px;
          margin-bottom: 14px;
        }
        .announcementTitle {
          font-size: clamp(22px, 3vw, 28px);
          font-weight: 800;
          color: #1b424a;
          margin-bottom: 16px;
          line-height: 1.3;
        }
        .announcementLead {
          font-size: 16px;
          line-height: 1.65;
          color: #374151;
          margin-bottom: 12px;
        }
        .stepsGrid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 20px;
          margin-top: 20px;
        }
        .stepCard {
          background: #ffffff;
          border: 1px solid #dce5e6;
          border-radius: 14px;
          padding: 24px 20px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .stepCard:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
        }
        .stepNumber {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          background: rgba(255, 193, 7, 0.25);
          color: #1b424a;
          font-weight: 800;
          font-size: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 12px;
        }
        .stepCard h3 {
          font-size: 17px;
          font-weight: 700;
          color: #1b424a;
          margin-bottom: 8px;
        }
        .stepCard p {
          font-size: 13.5px;
          line-height: 1.55;
          color: #4b5563;
        }
      ` }} />
    </div>
  );
}

