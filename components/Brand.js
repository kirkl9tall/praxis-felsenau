import Image from 'next/image';
import { SITE } from '@/data/siteData';

/* The fern of the logo stands alone. Its alt text gives the link its name. */
export default function Brand() {
  return <Image className="brand" src="/images/farn-klein.webp" alt={`${SITE.name} – Startseite`} width={400} height={174} unoptimized priority />;
}
