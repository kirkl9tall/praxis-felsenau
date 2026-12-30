import Link from 'next/link';
import { SITE, AERZTEFON } from '@/data/siteData';
import { getService, getServices, serviceHref } from '@/data/services';
import { SERVICE_TEXTS } from '@/data/serviceTexts';
import { TEAM } from '@/data/team';
import { articlesFor } from '@/data/articles';
import { CLINIC, breadcrumb } from '@/data/clinicSchema';
import { noBreak } from '@/utils/noBreak';
import JsonLd from '@/components/JsonLd';
import PageHead from '@/components/PageHead';
import DoctorLinks from '@/components/DoctorLinks';
import ContactActions from '@/components/ContactActions';
import FaqGrid from '@/components/FaqGrid';
import ServiceNav from '@/components/ServiceNav';
import BookingBox from '@/components/BookingBox';

/* One layout for every service page, also for /verkehrsmedizin */
export default function ServicePage({ slug }) {
  const service = getService(slug);
  const { h1, sections, faqs, relatedSlugs, metaDesc } = SERVICE_TEXTS[slug];
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE.url}${service.href}#service`,
    name: service.title,
    description: metaDesc,
    url: `${SITE.url}${service.href}`,
    image: `${SITE.url}${service.img}`,
    provider: CLINIC,
    areaServed: { '@type': 'City', name: 'Wald ZH' },
  };

  return (
    <main id="main" tabIndex={-1}>
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumb(['Leistungen', '/leistungen'], [service.title, service.href])} />

      <PageHead back={['Alle Leistungen', '/leistungen']} title={h1} text={noBreak(service.text)} photo={{ src: service.img, alt: service.imgAlt }}>
        <ContactActions />
        {slug === 'akutsprechstunde' && (
          <p className="headNote">Praxis geschlossen? <a href={`tel:${AERZTEFON.tel}`}>AERZTEFON {noBreak(AERZTEFON.number)}</a>, gratis und rund um die Uhr. Bei Lebensgefahr: <a href="tel:144">144</a>.</p>
        )}
      </PageHead>

      <div className="wrap page">
        <div className="prose">
          {sections.map((s) => (
            <section key={s.heading} className={s.heading === 'Dringende Fälle' ? 'urgent' : undefined}>
              <h2>{s.heading}</h2>
              {s.text && <p>{noBreak(s.text)}</p>}
              {s.items && <ul>{s.items.map((item) => <li key={item}>{noBreak(item)}</li>)}</ul>}
            </section>
          ))}
        </div>

        <section className="block"><h2>Häufige Fragen</h2><FaqGrid items={faqs} /></section>

        {/* No doctor on Verkehrsmedizin until the practice has confirmed who is recognised for which level */}
        {slug !== 'verkehrsmedizin' && <section className="block"><h2>Ihre Ärzte</h2><DoctorLinks doctors={TEAM} /></section>}

        <BookingBox />

        <section className="block">
          <h2>Weiterlesen</h2>
          <ul className="linkList" role="list">
            {getServices(relatedSlugs).map((s) => <li key={s.slug}><Link href={serviceHref(s)}>{s.title}</Link><span>{noBreak(s.text)}</span></li>)}
            {articlesFor(slug).map((a) => <li key={a.slug}><Link href={`/ratgeber/${a.slug}`}>{a.title}</Link><span>{a.intro}</span></li>)}
          </ul>
        </section>

        <ServiceNav slug={slug} />
      </div>
    </main>
  );
}
