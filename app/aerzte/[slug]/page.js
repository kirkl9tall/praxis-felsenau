import { notFound } from 'next/navigation';
import Link from 'next/link';
import { SITE } from '@/data/siteData';
import { TEAM, TEAM_UNCONFIRMED, DOCTOR_MORE } from '@/data/team';
import { getServices, serviceHref } from '@/data/services';
import { CLINIC, breadcrumb, doctorId } from '@/data/clinicSchema';
import { pageMeta } from '@/data/pageMeta';
import { noBreak } from '@/utils/noBreak';
import JsonLd from '@/components/JsonLd';
import PageHead from '@/components/PageHead';
import DoctorLinks from '@/components/DoctorLinks';
import ContactActions from '@/components/ContactActions';
import FaqGrid from '@/components/FaqGrid';
import BookingBox from '@/components/BookingBox';

const ALL = [...TEAM, ...TEAM_UNCONFIRMED];

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const doctor = ALL.find((d) => d.slug === slug);
  if (!doctor) return {};
  const description = doctor.metaDesc
    || `${doctor.name} in der ${SITE.name}, ${SITE.address}. Offen Montag, Mittwoch, Donnerstag und Freitag. Termin online buchen oder anrufen.`;
  return pageMeta({ title: doctor.title, description, path: `/aerzte/${slug}`, type: 'profile' });
}

export default async function DoctorPage({ params }) {
  const { slug } = await params;
  const doctor = ALL.find((d) => d.slug === slug);
  if (!doctor) notFound();
  const path = `/aerzte/${slug}`;
  const crumbs = <JsonLd data={breadcrumb(['Team', '/team'], [doctor.name, path])} />;

  /* Name only, until the practice has confirmed the rest (data/team.js) */
  if (!TEAM.includes(doctor)) {
    return (
      <main id="main" tabIndex={-1}>
        {crumbs}
        <PageHead back={['Unser Team', '/team']} title={doctor.name} text={`${SITE.name}, ${SITE.address}`}><ContactActions /></PageHead>
        <div className="wrap page">
          <section className="block"><h2>Ihre Ärzte in Wald ZH</h2><DoctorLinks doctors={TEAM} /></section>
          <BookingBox />
        </div>
      </main>
    );
  }

  const more = DOCTOR_MORE[slug];
  const doctorSchema = {
    '@context': 'https://schema.org',
    '@type': ['Person', 'Physician'],
    '@id': doctorId(slug),
    name: doctor.name,
    jobTitle: doctor.role,
    description: doctor.bio,
    image: `${SITE.url}${doctor.photo}`,
    url: `${SITE.url}${path}`,
    worksFor: CLINIC,
    address: CLINIC.address,
    telephone: CLINIC.telephone,
    knowsLanguage: doctor.languages.split(', '),
  };

  return (
    <main id="main" tabIndex={-1}>
      <JsonLd data={doctorSchema} />
      {crumbs}
      <PageHead back={['Unser Team', '/team']} title={doctor.name} text={`${doctor.role} in der ${SITE.name} in Wald ZH. Sprachen: ${doctor.languages}.`} photo={{ src: doctor.photo, alt: doctor.name }} portrait>
        <ContactActions />
      </PageHead>
      <div className="wrap page">
        <div className="prose">
          <section><h2>Über {doctor.name}</h2><p>{doctor.bio}</p></section>
          {more.sections.map((s) => <section key={s.heading}><h2>{s.heading}</h2><p>{noBreak(s.text)}</p></section>)}
        </div>
        <section className="block">
          <h2>Leistungen</h2>
          <ul className="linkList" role="list">
            {getServices(more.serviceSlugs).map((s) => <li key={s.slug}><Link href={serviceHref(s)}>{s.title}</Link><span>{noBreak(s.text)}</span></li>)}
          </ul>
        </section>
        <section className="block"><h2>Häufige Fragen</h2><FaqGrid items={more.faqs} /></section>
        <BookingBox />
        <section className="block"><h2>Auch in der Praxis</h2><DoctorLinks doctors={TEAM.filter((d) => d.slug !== slug)} /></section>
      </div>
    </main>
  );
}
