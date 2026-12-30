import Image from 'next/image';
import Link from 'next/link';
import { GROUP_TEAM } from '@/data/groupTeam';
import { TEAM_UNCONFIRMED } from '@/data/team';

/* For colleagues without a photo */
function PersonIcon() {
  return (
    <span className="groupTeamIcon" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="56" height="56" fill="currentColor"><circle cx="12" cy="8" r="4.2" /><path d="M3.8 21c0-4.6 3.6-7.6 8.2-7.6s8.2 3 8.2 7.6z" /></svg>
    </span>
  );
}

/* The doctors of the other Praxen Jerumed, below the doctors of this practice */
export default function GroupTeam({ Heading = 'h2' }) {
  return (
    <div className="groupTeam">
      <div className="groupTeamHead">
        <Heading>Ärzteteam unserer weiteren Praxen</Heading>
        <p>Auch sie gehören zu den Praxen Jerumed. Ihre Sprechstunde findet an den genannten Standorten statt, nicht in Wald ZH.</p>
      </div>
      <ul className="groupTeamList" role="list">
        {GROUP_TEAM.map((d) => (
          <li key={d.url}>
            <Image src={d.photo} alt="" width={220} height={220} loading="lazy" sizes="110px" />
            <p>
              <a href={d.url} target="_blank" rel="noopener noreferrer">{d.name}</a>
              <span>{d.role}</span>
              <span>Sprachen: {d.languages}</span>
              <span><strong>Sprechstunde in: {d.places}</strong></span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Colleagues in Wald whose title is not confirmed yet: name and icon only */
export function LocalTeam({ Heading = 'h2' }) {
  return (
    <div className="groupTeam">
      <div className="groupTeamHead"><Heading>Auch in unserem Team</Heading></div>
      <ul className="groupTeamList" role="list">
        {TEAM_UNCONFIRMED.map((d) => (
          <li key={d.slug}>
            <PersonIcon />
            <p>
              <Link href={`/aerzte/${d.slug}`}>{d.name}</Link>
              <span><strong>Praxis Felsenau, Wald ZH</strong></span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
