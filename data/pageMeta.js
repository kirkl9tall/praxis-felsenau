/* Title, description, canonical and share data of a page, from one call */
import { SITE } from './siteData';

export const SHARE_IMAGE = { url: '/og-image.jpg', width: 1200, height: 630, alt: `${SITE.name}: Hausarztpraxis in Wald ZH` };

/* title: the full title, 60 characters at most */
export function pageMeta({ title, description, path, type = 'website' }) {
  const url = `${SITE.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type, siteName: SITE.name, locale: 'de_CH', images: [SHARE_IMAGE] },
  };
}
