import { SITE } from '@/data/siteData';
import { SERVICE_PAGES } from '@/data/services';
import { TEAM, TEAM_UNCONFIRMED } from '@/data/team';
import { ARTICLES } from '@/data/articles';

/* No lastmod: we have no real change dates, and a build date would be wrong.
   Only final addresses, no redirects. */
export default function sitemap() {
  return [
    '',
    '/leistungen',
    ...SERVICE_PAGES.map((s) => s.href),
    '/leistungen/prp-therapie',
    '/leistungen/naturmedizin',
    '/leistungen/urologie',
    '/team',
    ...[...TEAM, ...TEAM_UNCONFIRMED].map((d) => `/aerzte/${d.slug}`),
    '/kontakt',
    '/ratgeber',
    ...ARTICLES.map((a) => `/ratgeber/${a.slug}`),
    '/impressum',
    '/datenschutz',
    '/cookies',
  ].map((path) => ({ url: `${SITE.url}${path}` }));
}
