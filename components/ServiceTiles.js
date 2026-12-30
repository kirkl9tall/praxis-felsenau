import Image from 'next/image';
import Link from 'next/link';
import ArrowRight from 'lucide-react/dist/esm/icons/arrow-right.mjs';
import { SERVICE_GROUPS } from '@/data/services';
import { noBreak } from '@/utils/noBreak';

/* Which tiles are wide, by number of services. With the title tile they always fill rows of four. */
const WIDE = { 1: { 0: 3 }, 4: { 0: 2, 2: 2, 3: 2 }, 5: { 0: 2, 4: 2 }, 6: { 0: 2 } };

/* Every group of services is a grid of tiles: the name of the group, then one tile with a photo for
   each service. A service without a page of its own is text without a link; on /leistungen it leads
   to its text further down (details). level: heading level of the groups. */
export default function ServiceTiles({ level = 3, details }) {
  const Group = `h${level}`;
  const Title = `h${level + 1}`;
  return (
    <div className="serviceGroups">
      {SERVICE_GROUPS.map((group) => (
        <section key={group.title} className="serviceGroup">
          <Group className="groupTitle">{group.title}</Group>
          <ul role="list">
            {group.services.map((s, i) => {
              const href = s.href || (details && `#${s.slug}`);
              const width = WIDE[group.services.length]?.[i] || 1;
              return (
                <li key={s.slug} className={`service ${width > 1 ? 'serviceWide' : ''} ${href ? 'serviceLink' : ''}`} style={{ '--w': width }}>
                  <div className="servicePic">
                    <Image src={s.img} alt={s.imgAlt} fill loading="lazy" sizes={width > 1 ? '(max-width: 1100px) 130px, 500px' : '(max-width: 1100px) 130px, 360px'} />
                  </div>
                  <div className="serviceText">
                    <Title>{href ? <Link href={href}>{s.title}</Link> : s.title}</Title>
                    <p>{noBreak(s.text)}</p>
                    {href && <ArrowRight size={20} aria-hidden="true" />}
                  </div>
                </li>
              );
            })}
          </ul>
          {details && group.services.filter((s) => !s.href).map((s) => (
            <div key={s.slug} id={s.slug} className="serviceDetails">{details(s)}</div>
          ))}
        </section>
      ))}
    </div>
  );
}
