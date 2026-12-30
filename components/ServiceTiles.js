import Image from 'next/image';
import Link from 'next/link';
import ArrowRight from 'lucide-react/dist/esm/icons/arrow-right.mjs';
import { SERVICE_GROUPS } from '@/data/services';
import { noBreak } from '@/utils/noBreak';

/* At most four services stand in one row; more are split into two rows */
const rows = (services) => {
  const first = services.length > 4 ? Math.ceil(services.length / 2) : services.length;
  return [services.slice(0, first), services.slice(first)].filter((row) => row.length);
};

/* Every group is a coloured card with its name, and beside it the services. With a mouse, one service
   of a row is open and shows its text; pointing at another one opens that one instead (CSS only).
   level: heading level of the groups. */
export default function ServiceTiles({ level = 3 }) {
  const Group = `h${level}`;
  const Title = `h${level + 1}`;
  return (
    <div className="serviceGroups">
      {SERVICE_GROUPS.map((group, i) => (
        <section key={group.title} className="serviceGroup">
          {i > 0 && <i className="groupLine" aria-hidden="true" />}
          <Group className="groupTitle">{group.title}</Group>
          <div className="serviceRows">
            {rows(group.services).map((row) => (
              <ul key={row[0].slug} role="list" className="serviceRow" style={{ '--n': row.length }}>
                {row.map((s) => (
                  <li key={s.slug} className="service">
                    <div className="servicePic">
                      <Image src={s.img} alt={s.imgAlt} fill loading="lazy" sizes="(max-width: 640px) 50vw, (max-width: 1100px) 33vw, 540px" />
                    </div>
                    <div className="serviceText">
                      <Title><Link href={s.href}>{s.title}</Link></Title>
                      <div className="serviceMore"><p>{noBreak(s.text)}</p></div>
                    </div>
                    <ArrowRight size={18} aria-hidden="true" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
