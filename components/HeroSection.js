import { Gloock } from 'next/font/google';
import Image from 'next/image';
import Link from 'next/link';
import { SITE } from '@/data/siteData';
import ContactActions from '@/components/ContactActions';
import WeekFern from '@/components/WeekFern';

/* Only for the name of the practice; loaded on the homepage only, from our own domain */
const nameFont = Gloock({ weight: '400', subsets: ['latin'], display: 'swap' });

/* The fern of the logo, grown from what the practice has in the house. Every pair on the stem is one
   service: its photo on one side, its name on the other. Positions are in styles/sections.css. */
const PAIRS = [
  { key: 'A', href: '/leistungen/labor', label: 'Praxislabor', img: '/images/services/labor-blutproben.webp', photo: 'leafUp', name: 'leafDown' },
  { key: 'B', href: '/leistungen/herzuntersuchung', label: 'EKG', img: '/images/services/ekg-elektroden.webp', photo: 'leafDown', name: 'leafUp' },
  { key: 'C', href: '/leistungen/hauseigene-apotheke', label: 'Praxisapotheke', img: '/images/services/praxisapotheke-medikamente.webp', photo: 'leafUp', name: 'leafDown' },
];

export default function HeroSection() {
  return (
    <section id="hero" className="hero">
      <div className="wrap heroInner">
        <div className="heroText">
          <h1 className={nameFont.className}>{SITE.name}<span className="srOnly"> – </span><span className="heroSub">Ihre Hausarztpraxis in Wald ZH</span></h1>
          <p>In der {SITE.name} in Wald ZH betreuen wir Patientinnen und Patienten jeden Alters persönlich und langfristig. Praxislabor, EKG und Praxisapotheke sind im Haus. Neue Patientinnen und Patienten sind willkommen. Sprechstunde nur mit Termin.</p>
          <ContactActions />
          <WeekFern note={false} />
        </div>

        <div className="frondHero">
          <svg className="heroStem" viewBox="0 110 800 620" aria-hidden="true">
            <defs><linearGradient id="stem" x1="0" x2="1"><stop stopColor="#ffc723" /><stop offset="1" stopColor="#f5822a" /></linearGradient></defs>
            <path pathLength="1" d="M6 526C130 506 400 440 550 370C650 324 730 286 794 238" fill="none" stroke="url(#stem)" strokeWidth="9" strokeLinecap="round" />
          </svg>
          {PAIRS.map((p) => (
            <div key={p.key} className={`pair pair${p.key}`}>
              <div className={`leaf ${p.photo}`}><Image src={p.img} alt="" fill priority sizes="(max-width: 700px) 28vw, 240px" /></div>
              <Link href={p.href} className={`leaf leafName ${p.name}`}>{p.label}</Link>
            </div>
          ))}
          {[1, 2, 3, 4, 5, 6].map((n) => <i key={n} className={`bud bud${n}`} aria-hidden="true" />)}
        </div>
      </div>
    </section>
  );
}
