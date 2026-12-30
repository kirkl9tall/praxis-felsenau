import Link from 'next/link';
import { SERVICE_GROUPS, serviceHref } from '@/data/services';

/* The other services of the same group */
export default function ServiceNav({ slug }) {
  const group = SERVICE_GROUPS.find((g) => g.services.some((s) => s.slug === slug));
  return (
    <nav className="rail" aria-label={group.title}>
      <ul role="list">
        {group.services.map((s) => (
          <li key={s.slug}><Link href={serviceHref(s)} aria-current={s.slug === slug ? 'page' : undefined}>{s.title}</Link></li>
        ))}
      </ul>
    </nav>
  );
}
