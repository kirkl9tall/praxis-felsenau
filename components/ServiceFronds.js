import Image from 'next/image';
import Link from 'next/link';
import { SERVICE_GROUPS } from '@/data/services';
import { noBreak } from '@/utils/noBreak';

/* Every group of services is one branch of the fern: a stem with a leaf for each service, half of them
   above it and half below. On phones the stem stands upright and the leaves grow to the right.
   A service without a page of its own is text without a link; on /leistungen it leads to its text
   further down (details). level: heading level of the groups. */
export default function ServiceFronds({ level = 3, details }) {
  const Group = `h${level}`;
  const Title = `h${level + 1}`;
  return (
    <div className="fronds">
      {SERVICE_GROUPS.map((group) => {
        const cols = Math.ceil(group.services.length / 2);
        return (
          <section key={group.title} className={cols === 1 ? 'frond frondSingle' : 'frond'} style={{ '--cols': cols }}>
            <Group className="frondTitle">{group.title}</Group>
            <i className="stem" aria-hidden="true" />
            <ul role="list">
              {group.services.map((s, i) => {
                const href = s.href || (details && `#${s.slug}`);
                const up = i < cols;
                return (
                  <li key={s.slug} className={`sprig ${up ? 'sprigUp' : 'sprigDown'} ${href ? 'sprigLink' : ''}`} style={{ '--col': (i % cols) + 2 }}>
                    <div className="sprigText">
                      <Title>{href ? <Link href={href}>{s.title}</Link> : s.title}</Title>
                      <p>{noBreak(s.text)}</p>
                    </div>
                    <div className={`leaf ${up ? 'leafUp' : 'leafDown'}`}>
                      <Image src={s.img} alt={s.imgAlt} fill loading="lazy" sizes="(max-width: 900px) 120px, 400px" />
                    </div>
                  </li>
                );
              })}
            </ul>
            {details && group.services.filter((s) => !s.href).map((s) => (
              <div key={s.slug} id={s.slug} className="frondDetails">{details(s)}</div>
            ))}
          </section>
        );
      })}
    </div>
  );
}
