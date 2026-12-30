import Link from 'next/link';
import Phone from 'lucide-react/dist/esm/icons/phone.mjs';
import Mail from 'lucide-react/dist/esm/icons/mail.mjs';
import MapPin from 'lucide-react/dist/esm/icons/map-pin.mjs';
import { SITE, NAV_LINKS, MORE_LINKS, FOOTER_PARTNERS } from '@/data/siteData';
import { SERVICES } from '@/data/services';
import { TEAM } from '@/data/team';
import SocialLinks from '@/components/SocialLinks';
import FooterGroup from '@/components/FooterGroup';
import WeekFern from '@/components/WeekFern';

const newTab = { target: '_blank', rel: 'noopener noreferrer' };

/* A slim white bar with the contact details lies over the edge between page and footer. Below it: the
   week, then the links */
export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footerCall">
          <a href={`tel:${SITE.phoneTel}`}><Phone size={18} aria-hidden="true" />{SITE.phone}</a>
          <a href={`mailto:${SITE.email}`}><Mail size={18} aria-hidden="true" />{SITE.email}</a>
          <a href={SITE.mapsLink} {...newTab}><MapPin size={18} aria-hidden="true" />{SITE.address}</a>
          <a href={SITE.bookingUrl} {...newTab} className="btn btnBook">Termin buchen</a>
        </div>

        <div className="footerTop">
          <p className="footerLead">{`Ihre Hausarztpraxis an der ${SITE.addressStreet} in Wald ZH. Offen Montag, Mittwoch, Donnerstag und Freitag. Sprechstunde nur mit Termin.`}</p>
          <WeekFern />
        </div>

        <div className="footerLinks">
          <FooterGroup id="footer-leistungen" title="Leistungen">
            {SERVICES.map((s) => <Link key={s.slug} href={s.href} className="footerLink">{s.title}</Link>)}
          </FooterGroup>
          <FooterGroup id="footer-praxis" title="Praxis">
            {[...NAV_LINKS, ...MORE_LINKS].map((l) => <Link key={l.href} href={l.href} className="footerLink">{l.label}</Link>)}
            {TEAM.map((d) => <Link key={d.slug} href={`/aerzte/${d.slug}`} className="footerLink">{d.name}</Link>)}
          </FooterGroup>
          <FooterGroup id="footer-partner" title="Praxen und Partner">
            {FOOTER_PARTNERS.map((p) => <a key={p.label} href={p.link} {...newTab} className="footerLink">{p.label}</a>)}
          </FooterGroup>
          <SocialLinks />
        </div>

        <div className="footerBottom">
          <p>&copy; {new Date().getFullYear()} {SITE.name}. Alle Rechte vorbehalten.</p>
          <div>
            <Link href="/impressum">Impressum</Link>
            <Link href="/datenschutz">Datenschutz</Link>
            <Link href="/cookies">Cookies</Link>
            <a href="https://jerumed-nexus.ch" {...newTab}>Designed by Jerumed Nexus</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
