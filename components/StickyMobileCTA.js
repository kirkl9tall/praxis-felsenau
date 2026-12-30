import { SITE } from '@/data/siteData';
import { CalendarIcon, PhoneIcon } from '@/components/Icons';

/* Phones only: call and book, always in reach */
export default function StickyMobileCTA() {
  return (
    <nav className="stickyCta" aria-label="Termin und Telefon">
      <a href={`tel:${SITE.phoneTel}`}><PhoneIcon size={18} /> Anrufen</a>
      <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="stickyBook"><CalendarIcon size={18} /> Termin buchen</a>
    </nav>
  );
}
