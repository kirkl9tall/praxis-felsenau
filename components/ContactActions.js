import { SITE } from '@/data/siteData';
import { CalendarIcon, PhoneIcon } from '@/components/Icons';

/* Booking button and phone number */
export default function ContactActions() {
  return (
    <div className="actions">
      <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btnBook"><CalendarIcon /> Termin buchen</a>
      <a href={`tel:${SITE.phoneTel}`} className="btn btnOutline btnPhone"><PhoneIcon /> {SITE.phone}</a>
    </div>
  );
}
