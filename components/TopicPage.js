import Link from 'next/link';
import { SITE } from '@/data/siteData';
import { getServices, serviceHref } from '@/data/services';
import { CLINIC, breadcrumb } from '@/data/clinicSchema';
import { noBreak } from '@/utils/noBreak';
import JsonLd from '@/components/JsonLd';
import PageHead from '@/components/PageHead';
import ContactActions from '@/components/ContactActions';
import FaqGrid from '@/components/FaqGrid';
import BookingBox from '@/components/BookingBox';

const paragraphs = (list = []) => list.map((p) => <p key={p}>{p}</p>);

/* PRP, Naturmedizin and Urologie: pages outside the list of services, with texts of their own shape */
export default function TopicPage({ text: t, path }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE.url}${path}#service`,
    name: t.title,
    description: t.intro,
    url: `${SITE.url}${path}`,
    image: `${SITE.url}${t.image.src}`,
    provider: CLINIC,
    areaServed: { '@type': 'City', name: 'Wald ZH' },
  };
  return (
    <main id="main" tabIndex={-1}>
      <JsonLd data={schema} />
      <JsonLd data={breadcrumb(['Leistungen', '/leistungen'], [t.title, path])} />
      <PageHead back={['Alle Leistungen', '/leistungen']} title={t.h1} photo={t.image}><ContactActions /></PageHead>
      <div className="wrap page">
        <div className="prose">
          <section><h2 className="srOnly">Einleitung</h2><p className="lead">{t.intro}</p></section>
          <section>
            <h2>{t.whenNeededTitle}</h2>
            {paragraphs(t.whenNeededParagraphs)}
            <ul>{t.whenNeededPoints.map((p) => <li key={p}>{p}</li>)}</ul>
          </section>
          <section><h2>{t.procedureTitle}</h2>{paragraphs(t.procedureParagraphs)}</section>
          {t.equipmentTitle && <section><h2>{t.equipmentTitle}</h2>{paragraphs(t.equipmentParagraphs)}</section>}
          <section><h2>{t.costsTitle}</h2>{paragraphs(t.costsParagraphs)}</section>
        </div>
        <section className="block"><h2>Häufige Fragen</h2><FaqGrid items={t.faqs} /></section>
        <BookingBox />
        <section className="block">
          <h2>Weitere Leistungen</h2>
          <ul className="linkList" role="list">
            {getServices(t.relatedSlugs.filter((s) => s !== 'prp-therapie')).map((s) => <li key={s.slug}><Link href={serviceHref(s)}>{s.title}</Link><span>{noBreak(s.text)}</span></li>)}
          </ul>
        </section>
      </div>
    </main>
  );
}
