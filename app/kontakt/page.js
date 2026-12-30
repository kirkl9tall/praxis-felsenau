import { SITE, AERZTEFON } from '@/data/siteData';
import { CLINIC_FULL, breadcrumb } from '@/data/clinicSchema';
import { homeAnswer } from '@/data/homeFaq';
import { pageMeta } from '@/data/pageMeta';
import { noBreak } from '@/utils/noBreak';
import JsonLd from '@/components/JsonLd';
import PageHead from '@/components/PageHead';
import ContactGrid from '@/components/ContactGrid';
import FaqGrid from '@/components/FaqGrid';

const QUESTIONS = ['Brauche ich für jeden Besuch einen Termin?', 'Was muss ich zum ersten Termin mitbringen?', 'Wie komme ich zur Praxis?'];

export const metadata = pageMeta({
  title: `Kontakt & Öffnungszeiten | ${SITE.name}, Wald ZH`,
  description: `${SITE.name}, ${SITE.address}. Tel. ${SITE.phone}. Offen ${SITE.hours}, Dienstag geschlossen. Nur mit Termin.`,
  path: '/kontakt',
});

export default function KontaktPage() {
  return (
    <main id="main" tabIndex={-1}>
      <JsonLd data={CLINIC_FULL} />
      <JsonLd data={breadcrumb(['Kontakt', '/kontakt'])} />
      <PageHead back={['Startseite', '/']} title="Kontakt und Öffnungszeiten" text={`${SITE.name}, ${SITE.address}. ${SITE.access}.`}>
        <p className="headNote">Praxis geschlossen? <a href={`tel:${AERZTEFON.tel}`}>AERZTEFON {noBreak(AERZTEFON.number)}</a>, gratis und rund um die Uhr. Bei Lebensgefahr: <a href="tel:144">144</a>.</p>
      </PageHead>
      <div className="wrap page">
        <ContactGrid title="So erreichen Sie uns" />
        <section className="block"><h2>Vor dem ersten Besuch</h2><FaqGrid items={QUESTIONS.map((q) => ({ q, a: homeAnswer(q) }))} /></section>
      </div>
    </main>
  );
}
