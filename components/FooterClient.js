'use client';
import Image from 'next/image';
import Link from 'next/link';
import { SITE, NAV_LINKS, FOOTER_SERVICES, FOOTER_PARTNERS, SERVICES } from '@/data/siteData';
import {
  PhoneIcon, MailIcon, MapPinIcon,
  FacebookIcon, InstagramIcon, StarIcon, TwitterIcon,
} from '@/components/Icons';

export default function FooterClient() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer" role="contentinfo">
      <div className="footerInner">
        <div className="footerGrid">
          {/* Col 1 – Logo & Partner */}
          <div>
            <div className="footerLogo">
              <Image
                src={SITE.logoUrl}
                alt="Praxis Felsenau Wald ZH"
                className="footerLogoImg"
                width={190}
                height={70}
                sizes="(max-width: 768px) 140px, 190px"
                style={{ width: 'auto', height: '60px', objectFit: 'contain' }}
              />
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.75, maxWidth: 300, marginBottom: 24 }}>
              Ihre verlässliche Hausarztpraxis in Wald ZH: Von Grundversorgung mit Vorsorge, Diagnostik und Therapie über Akutbehandlungen bis hin zu In-House Labor und eigener Praxisapotheke.
            </p>
            {/* Partner */}
            <div style={{ marginTop: 8 }}>
              <p style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 10, color: 'rgba(255,255,255,.8)' }}>Partner</p>
              <a href="https://www.laborteam.ch" target="_blank" rel="noopener noreferrer" aria-label="Partner: Labor Team Webseite besuchen" style={{ display: 'inline-block' }}>
                <Image
                  src="/images/labor-team.webp"
                  alt="Labor Team"
                  width={75}
                  height={50}
                  sizes="75px"
                  style={{ height: 50, width: 'auto', borderRadius: 6, opacity: 0.85, transition: 'opacity .3s' }}
                />
              </a>
            </div>
          </div>

          {/* Col 2 – Navigation */}
          <div>
            <h4>Navigation</h4>
            {NAV_LINKS.map((l) => (
              <div key={l.id} className="footerLink" onClick={() => scrollTo(l.id)}>
                {l.label}
              </div>
            ))}
          </div>

          {/* Col 3 – Leistungen */}
          <div>
            <h4>Leistungen</h4>
            {FOOTER_SERVICES.map((s) => {
              if (s.link) {
                return <a key={s.label} href={s.link} target="_blank" rel="noopener noreferrer" className="footerLink">{s.label}</a>;
              }
              const slug = s.slug || (SERVICES[s.index] && SERVICES[s.index].slug);
              if (slug) {
                return <Link key={s.label} href={`/leistungen/${slug}`} className="footerLink">{s.label}</Link>;
              }
              return null;
            })}
          </div>

          {/* Col 4 – Partner-Praxen */}
          <div>
            <h4>Partner-Praxen</h4>
            {FOOTER_PARTNERS.map((p) => (
              <a key={p.label} href={p.link} target="_blank" rel="noopener noreferrer" className="footerLink">{p.label}</a>
            ))}
          </div>

          {/* Col 5 – Kontakt & Anfahrt */}
          <div>
            <h4>Kontakt &amp; Anfahrt</h4>
            <div className="footerContactItem"><MapPinIcon size={18} /><span>{SITE.address}</span></div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', paddingLeft: 26, marginBottom: 16, lineHeight: 1.6 }}>
              <strong>Top erreichbar mit ÖV &amp; Auto:</strong><br/>
              • Eigene Parkplätze direkt vor der Praxis<br/>
              • 5 Min. zu Fuss ab Bahnhof Wald<br/>
              • Schnell ab Laupen, Rüti &amp; Hinwil
            </div>
            <div className="footerContactItem"><PhoneIcon size={18} /><a href={`tel:${SITE.phoneTel}`}>{SITE.phone}</a></div>
            <div className="footerContactItem"><MailIcon size={18} /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></div>
            <div className="footerContactItem"><StarIcon size={18} /><a href={SITE.googleReview} target="_blank" rel="noopener noreferrer">Auf Google bewerten</a></div>
            <div className="footerSocial">
              <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Besuchen Sie uns auf Facebook"><FacebookIcon /></a>
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Besuchen Sie uns auf Instagram"><InstagramIcon /></a>
              {SITE.twitter && (
                <a href={SITE.twitter} target="_blank" rel="noopener noreferrer" aria-label="Besuchen Sie uns auf Twitter"><TwitterIcon /></a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom bar with legal links */}
        <div className="footerBottom">
          <p>&copy; {new Date().getFullYear()} {SITE.name}. Alle Rechte vorbehalten.</p>
          <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'center' }}>
            <Link href="/impressum" className="footerLegal">Impressum</Link>
            <Link href="/datenschutz" className="footerLegal">Datenschutz</Link>
            <Link href="/cookies" className="footerLegal">Cookies</Link>
            <span style={{ color: 'rgba(255,255,255,.3)' }}>|</span>
            <a href="https://jerumed-nexus.ch" target="_blank" rel="noopener noreferrer" style={{ color: '#3ab0e2', textDecoration: 'none' }} title="Jerumed Nexus">Designed by Jerumed Nexus</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
