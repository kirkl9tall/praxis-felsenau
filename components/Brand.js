import Image from 'next/image';
import { SITE } from '@/data/siteData';

/* The fern of the logo with the name as text, so a new name needs no new picture */
export default function Brand() {
  return (
    <span className="brand">
      <Image src="/images/farn-klein.webp" alt="" width={288} height={125} unoptimized priority />
      <span><strong>{SITE.name}</strong>{' '}<span>Hausarzt in Wald ZH</span></span>
    </span>
  );
}
