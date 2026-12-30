import { SITE } from '@/data/siteData';
import { FacebookIcon, InstagramIcon, GoogleMapsIcon } from '@/components/Icons';

const LINKS = [
  [SITE.facebook, 'Facebook: Praxen Jerumed', FacebookIcon],
  [SITE.instagram, 'Instagram: Praxen Jerumed', InstagramIcon],
  [SITE.googleBusiness, `Google: ${SITE.name}`, GoogleMapsIcon],
];

export default function SocialLinks() {
  return (
    <div className="social">
      {LINKS.map(([href, label, Icon]) => <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}><Icon size={20} /></a>)}
    </div>
  );
}
