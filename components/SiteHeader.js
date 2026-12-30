'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE, NAV_LINKS } from '@/data/siteData';
import Brand from '@/components/Brand';
import SocialLinks from '@/components/SocialLinks';
import { ClockIcon, MapPinIcon, PhoneIcon, MenuIcon, CloseIcon } from '@/components/Icons';

/* Contact bar and menu, the same on every page */
export default function SiteHeader() {
  const path = usePathname();
  const current = (href) => {
    if (path === href) return 'page';
    if (href !== '/' && path.startsWith(`${href}/`)) return 'true';
    if (href === '/leistungen' && path === '/verkehrsmedizin') return 'true';
    if (href === '/team' && path.startsWith('/aerzte/')) return 'true';
    return undefined;
  };
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtnRef = useRef(null);

  /* Escape closes the phone menu and puts the focus back on its button */
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setMenuOpen(false);
      menuBtnRef.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="siteHeader">
      <div className="topBar">
        <div className="wrap">
          <span><ClockIcon size={16} /> {SITE.hoursFull}</span>
          <span className="topBarAddress"><MapPinIcon size={16} /> {SITE.address}</span>
          <SocialLinks />
        </div>
      </div>
      <nav className="navbar" aria-label="Hauptnavigation">
        <div className="wrap navInner">
          <Link href="/" className="navLogo" onClick={closeMenu}><Brand /></Link>
          <div className="navLinks">
            {NAV_LINKS.map((l) => <Link key={l.href} href={l.href} className="navLink" aria-current={current(l.href)}>{l.label}</Link>)}
            <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btnBook">Termin buchen</a>
          </div>
          <button ref={menuBtnRef} type="button" className="menuBtn" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label={menuOpen ? 'Menü schliessen' : 'Menü öffnen'}>
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
        {menuOpen && (
          <div id="mobile-menu" className="mobileMenu">
            {NAV_LINKS.map((l) => <Link key={l.href} href={l.href} className="mobileMenuItem" aria-current={current(l.href)} onClick={closeMenu}>{l.label}</Link>)}
            <p>{SITE.hours}<br />{SITE.closed}<br />{SITE.hoursNote}</p>
            <a href={`tel:${SITE.phoneTel}`} className="mobileMenuPhone"><PhoneIcon size={18} /> {SITE.phone}</a>
            <SocialLinks />
            <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btnBook">Termin buchen</a>
          </div>
        )}
      </nav>
    </header>
  );
}
