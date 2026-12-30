import Image from 'next/image';
import Link from 'next/link';
import { SITE, NAV_LINKS, MORE_LINKS, FOOTER_PARTNERS } from '@/data/siteData';
import { SERVICE_PAGES } from '@/data/services';
import { TEAM } from '@/data/team';
import SocialLinks from '@/components/SocialLinks';
import FooterGroup from '@/components/FooterGroup';
import WeekFern from '@/components/WeekFern';

const newTab = { target: '_blank', rel: 'noopener noreferrer' };

/* The large fern of the logo lies over the edge between page and footer. Below it: the number to
   call, the week, then the links */
export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footerFern" aria-hidden="true"><Image src="/images/farn.svg" alt="" width={758} height={329} unoptimized loading="lazy" /></div>
      <div className="wrap">
        <div className="footerTop">
          <div>
            <p className="footerLead">{`Ihre Hausarztpraxis an der ${SITE.addressStreet} in Wald ZH. Offen Montag, Mittwoch, Donnerstag und Freitag. Sprechstunde nur mit Termin.`}</p>
            <a href={`tel:${SITE.phoneTel}`} className="footerPhone">{SITE.phone}</a>
            <p className="footerContact">
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              <a href={SITE.mapsLink} {...newTab}>{SITE.address}</a>
            </p>
            <a href={SITE.bookingUrl} {...newTab} className="btn btnBook">Termin buchen</a>
          </div>
          <WeekFern />
        </div>

        <div className="footerLinks">
          <FooterGroup id="footer-leistungen" title="Leistungen">
            {SERVICE_PAGES.map((s) => <Link key={s.slug} href={s.href} className="footerLink">{s.title}</Link>)}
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
