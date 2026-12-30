import Link from 'next/link';
import { SITE } from '@/data/siteData';
import { SERVICES_INTRO, SERVICE_GROUPS, serviceHref } from '@/data/services';
import { SERVICE_TEXTS } from '@/data/serviceTexts';
import { CLINIC, breadcrumb } from '@/data/clinicSchema';
import { pageMeta } from '@/data/pageMeta';
import JsonLd from '@/components/JsonLd';
import PageHead from '@/components/PageHead';
import ServiceFronds from '@/components/ServiceFronds';
import BookingBox from '@/components/BookingBox';

export const metadata = pageMeta({
  title: `Leistungen | ${SITE.name}, Wald ZH`,
  description: `Alle Leistungen der ${SITE.name} in Wald ZH: Akutsprechstunde, Labor, EKG, Check-up, Impfungen und Verkehrsmedizin. Sprechstunde nur mit Termin.`,
  path: '/leistungen',
});

const pageSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${SITE.url}/leistungen#page`,
  url: `${SITE.url}/leistungen`,
  name: 'Leistungen in Wald ZH',
  description: SERVICES_INTRO,
  inLanguage: 'de-CH',
  about: CLINIC,
  mainEntity: {
    '@type': 'OfferCatalog',
    name: 'Leistungen',
    itemListElement: SERVICE_GROUPS.map((group) => ({
      '@type': 'OfferCatalog',
      name: group.title,
      itemListElement: group.services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.title, description: s.text, url: `${SITE.url}${serviceHref(s)}` },
      })),
    })),
  },
};

/* Services without a page of their own: the full text is here */
const details = (service) => (
  <>
    <h3>{service.title} in Wald ZH</h3>
    <div>
      {SERVICE_TEXTS[service.slug].sections.map((s) => (
        <div key={s.heading}><h4>{s.heading}</h4><p>{s.text}</p></div>
      ))}
    </div>
  </>
);

export default function LeistungenPage() {
  return (
    <main id="main" tabIndex={-1}>
      <JsonLd data={pageSchema} />
      <JsonLd data={breadcrumb(['Leistungen', '/leistungen'])} />
      <PageHead back={['Startseite', '/']} title="Leistungen in Wald ZH" text={SERVICES_INTRO} />
      <div className="wrap page">
        <ServiceFronds level={2} details={details} />
        <section className="longevityStrip">
          <h2>Regenerative Medizin &amp; Longevity</h2>
          <ul role="list">
            <li><Link href="/leistungen/prp-therapie" className="textLink">PRP-Therapie (Eigenblut)</Link></li>
            <li><Link href="/#naturmedizin" className="textLink">Alle Behandlungen ansehen</Link></li>
          </ul>
        </section>
        <BookingBox />
      </div>
    </main>
  );
}
