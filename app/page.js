import Image from 'next/image';
import Link from 'next/link';
import { SITE } from '@/data/siteData';
import { SERVICES_INTRO } from '@/data/services';
import { ARTICLES } from '@/data/articles';
import { HOME_FAQ, homeAnswer } from '@/data/homeFaq';
import { TEAM } from '@/data/team';
import { CLINIC_FULL, CLINIC_ID } from '@/data/clinicSchema';
import { pageMeta } from '@/data/pageMeta';
import JsonLd from '@/components/JsonLd';
import HeroSection from '@/components/HeroSection';
import ServiceTiles from '@/components/ServiceTiles';
import ArticleTile from '@/components/ArticleTile';
import LongevityIsland from '@/components/LongevityIsland';
import FaqGrid from '@/components/FaqGrid';
import ContactGrid from '@/components/ContactGrid';
import ContactActions from '@/components/ContactActions';
import GroupTeam, { LocalTeam } from '@/components/GroupTeam';

export const metadata = pageMeta({
  title: `${SITE.name} | Ihre Hausarztpraxis in Wald ZH`,
  description: `${SITE.name}, Ihre Hausarztpraxis in Wald ZH: Hausarztmedizin, Praxislabor, EKG und Praxisapotheke. Neue Patienten willkommen, nur mit Termin.`,
  path: '',
});

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  name: SITE.name,
  url: SITE.url,
  inLanguage: 'de-CH',
  publisher: { '@id': CLINIC_ID },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${SITE.url}/#faq`,
  mainEntity: HOME_FAQ.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

export default function HomePage() {
  return (
    <main id="main" tabIndex={-1}>
      <JsonLd data={CLINIC_FULL} />
      <JsonLd data={websiteSchema} />
      <JsonLd data={faqSchema} />

      <HeroSection />

      <section id="about" className="about">
        <div className="wrap">
          <div className="aboutPhoto">
            <div className="leaf leafUp"><Image src="/images/praxis/arzt-im-gespraech-mit-patientin.webp" alt="Arzt hört einer Patientin im Gespräch zu" fill loading="lazy" sizes="(max-width: 1000px) 92vw, 720px" /></div>
            <i className="stem" aria-hidden="true" />
          </div>
          <div className="aboutText">
            <h2>Hausarztmedizin für Wald ZH und das Zürcher Oberland</h2>
            <p>An der {SITE.addressStreet} finden Sie hausärztliche Betreuung, Praxislabor und Praxisapotheke unter einem Dach. Die Praxis liegt etwa 5 Gehminuten vom Bahnhof Wald und hat eigene Parkplätze.</p>
            <dl className="aboutFacts">
              <div><dt>Neue Patientinnen und Patienten</dt><dd>Wir nehmen neue Patientinnen und Patienten auf. Haben Sie ein Hausarzt-, HMO- oder Telmed-Modell, prüfen Sie bitte vor dem ersten Termin, ob unsere Praxis auf der Liste Ihrer Krankenkasse steht.</dd></div>
              <div><dt>Apotheke und Labor</dt><dd>Verordnete Medikamente und viele Laborresultate erhalten Sie direkt in der Praxis.</dd></div>
              <div><dt>Sprachen</dt><dd>{homeAnswer('Welche Sprachen sprechen Sie?')}</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section id="services" className="services" aria-labelledby="services-title">
        <div className="wrap">
          <div className="sectionHead">
            <h2 id="services-title">Unsere Leistungen</h2>
            <p>{SERVICES_INTRO}</p>
          </div>
          <ServiceTiles />
          <Link href="/leistungen" className="btn btnOutline">Alle Leistungen im Detail</Link>
        </div>
      </section>

      <LongevityIsland />

      <section id="team" className="team" aria-labelledby="team-title">
        <div className="wrap">
          <div className="sectionHead">
            <h2 id="team-title">Ihre Ärzte in Wald ZH</h2>
            <Link href="/team" className="textLink">Unser Team kennenlernen</Link>
          </div>
          <ul className="teamPair" role="list">
            {TEAM.map((d) => (
              <li key={d.slug}>
                <div className="teamPhoto"><Image src={d.photo} alt={d.name} fill loading="lazy" sizes="(max-width: 1000px) 50vw, 400px" /></div>
                <div className="teamText">
                  <h3><Link href={`/aerzte/${d.slug}`}>{d.name}</Link></h3>
                  <p>{d.role}</p>
                  <p>{d.languages}</p>
                </div>
              </li>
            ))}
          </ul>
          <LocalTeam Heading="h3" />
          <GroupTeam Heading="h3" />
        </div>
      </section>

      <section className="homeBlog" aria-labelledby="home-blog-title">
        <div className="wrap">
          <div className="sectionHead">
            <h2 id="home-blog-title">Aus unserem Ratgeber</h2>
            <Link href="/ratgeber" className="textLink">Alle Beiträge lesen</Link>
          </div>
          <div className="tiles">
            {ARTICLES.slice(0, 3).map((a) => <ArticleTile key={a.slug} article={a} Heading="h3" />)}
          </div>
        </div>
      </section>

      <section id="faq" className="faq" aria-labelledby="faq-title">
        <div className="wrap">
          <h2 id="faq-title">Häufige Fragen</h2>
          <FaqGrid items={HOME_FAQ} />
          <ContactActions />
        </div>
      </section>

      <section id="contact" className="contact" aria-labelledby="contact-title">
        <div className="wrap"><ContactGrid title="So erreichen Sie uns" titleId="contact-title" /></div>
      </section>

      <section className="partner" aria-labelledby="partner-title">
        <div className="wrap"><div className="partnerCard">
          <Image src="/images/medesthec-logo.webp" alt="Med-Esthec" width={132} height={132} sizes="132px" loading="lazy" />
          <div>
            <h2 id="partner-title">Partnerschaft für Ästhetische Medizin</h2>
            <p>Für ästhetische Behandlungen arbeiten wir mit Med-Esthec zusammen.</p>
          </div>
          <a href="https://www.med-esthec.ch/" target="_blank" rel="noopener noreferrer" className="btn">Zu Med-Esthec</a>
        </div></div>
      </section>
    </main>
  );
}
