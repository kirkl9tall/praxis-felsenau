import Image from 'next/image';
import Link from 'next/link';
import { SITE } from '@/data/siteData';
import { TEAM, TEAM_UNCONFIRMED } from '@/data/team';
import { breadcrumb } from '@/data/clinicSchema';
import { pageMeta } from '@/data/pageMeta';
import JsonLd from '@/components/JsonLd';
import PageHead from '@/components/PageHead';
import BookingBox from '@/components/BookingBox';
import GroupTeam from '@/components/GroupTeam';

export const metadata = pageMeta({
  title: `Team & Ärzte | ${SITE.name}, Wald ZH`,
  description: `Das Team der ${SITE.name} in Wald ZH: Awad Abuawad, Praktischer Arzt, und Dr. med. (RO) Saskia Rodriguez, Praktische Ärztin. Nur mit Termin.`,
  path: '/team',
});

export default function TeamPage() {
  return (
    <main id="main" tabIndex={-1}>
      <JsonLd data={breadcrumb(['Team', '/team'])} />
      <PageHead back={['Startseite', '/']} title="Ihre Ärzte in Wald ZH" text="Hausärztliche Betreuung für Patientinnen und Patienten jeden Alters. Je nach Ärztin oder Arzt sprechen wir Deutsch, Französisch, Arabisch, Englisch, Spanisch und Rumänisch." />
      <div className="wrap page">
        <ul className="teamList" role="list">
          {TEAM.map((d) => (
            <li key={d.slug}>
              <div className="teamPhoto"><Image src={d.photo} alt={d.name} fill priority sizes="(max-width: 760px) 92vw, 400px" /></div>
              <div>
                <h2><Link href={`/aerzte/${d.slug}`}>{d.name}</Link></h2>
                <p className="teamRole">{d.role}</p>
                <p>{d.bio}</p>
              </div>
            </li>
          ))}
        </ul>
        <section className="block">
          <h2>Weitere Mitglieder des Teams</h2>
          <ul className="linkList" role="list">
            {TEAM_UNCONFIRMED.map((d) => <li key={d.slug}><Link href={`/aerzte/${d.slug}`}>{d.name}</Link></li>)}
          </ul>
        </section>
        <GroupTeam />
        <BookingBox />
      </div>
    </main>
  );
}
