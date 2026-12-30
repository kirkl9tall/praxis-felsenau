/* ══════════════════════════════════════════════
   Practice details, menu and partners: the one source for the whole site
   ══════════════════════════════════════════════ */

/* The practice has not yet decided between "Praxis Felsenau" and "Hausarztpraxis Felsenau".
   Change the name here only. Then check the title lengths (60 characters at most). */
const NAME = 'Praxis Felsenau';

const HOURS = 'Mo, Mi, Do, Fr 09:00–17:30';
const CLOSED = 'Di, Sa, So geschlossen';
const HOURS_NOTE = 'Sprechstunde nur mit Termin';

export const SITE = {
  name: NAME,
  url: 'https://praxis-felsenau.ch',
  bookingUrl: 'https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking',
  phone: '055 246 18 55',
  phoneTel: '+41552461855',
  email: 'praxis-felsenau@hin.ch',
  address: 'Rosenthalstrasse 7a, 8636 Wald ZH',
  addressStreet: 'Rosenthalstrasse 7a',
  addressCity: '8636 Wald ZH',
  hours: HOURS,
  closed: CLOSED,
  hoursNote: HOURS_NOTE,
  hoursFull: `${HOURS} · ${CLOSED} · ${HOURS_NOTE}`,
  access: 'Etwa 5 Gehminuten vom Bahnhof Wald, eigene Parkplätze',
  mapEmbed: 'https://maps.google.com/maps?q=Rosenthalstrasse%207a%2C%208636%20Wald&z=16&ie=UTF8&output=embed',
  mapsLink: 'https://www.google.com/maps/search/?api=1&query=Rosenthalstrasse%207a%2C%208636%20Wald',
  /* Facebook and Instagram are the shared accounts of all Praxen Jerumed; the Google profile is Wald's own */
  facebook: 'https://www.facebook.com/people/Praxen-Jerumed/61561645107988/',
  instagram: 'https://www.instagram.com/praxenjerumed/',
  googleBusiness: 'https://www.google.com/maps?cid=447200069590395183',
  logoUrl: '/images/logo.webp',
};

/* Outside opening hours */
export const AERZTEFON = { number: '0800 33 66 55', tel: '+41800336655' };

/* The week. "day" is the English name for JSON-LD and for finding today */
export const OPENING = ['09:00', '17:30'];
export const WEEK = [
  { short: 'Mo', name: 'Montag', day: 'Monday', open: true },
  { short: 'Di', name: 'Dienstag', day: 'Tuesday', open: false },
  { short: 'Mi', name: 'Mittwoch', day: 'Wednesday', open: true },
  { short: 'Do', name: 'Donnerstag', day: 'Thursday', open: true },
  { short: 'Fr', name: 'Freitag', day: 'Friday', open: true },
  { short: 'Sa', name: 'Samstag', day: 'Saturday', open: false },
  { short: 'So', name: 'Sonntag', day: 'Sunday', open: false },
];

export const NAV_LINKS = [
  { label: 'Startseite', href: '/' },
  { label: 'Leistungen', href: '/leistungen' },
  { label: 'Team', href: '/team' },
  { label: 'Ratgeber', href: '/ratgeber' },
  { label: 'Kontakt', href: '/kontakt' },
];

/* More links in the footer */
export const MORE_LINKS = [
  { label: 'Häufige Fragen', href: '/#faq' },
  { label: 'Regenerative Medizin & Longevity', href: '/#naturmedizin' },
  { label: 'PRP-Therapie (Eigenblut)', href: '/leistungen/prp-therapie' },
  { label: 'Naturmedizin', href: '/leistungen/naturmedizin' },
];

export const FOOTER_PARTNERS = [
  { label: 'Praxen Jerumed', link: 'https://praxen-jerumed.ch/' },
  { label: 'Hausarztpraxis Dübendorf', link: 'https://hausarztpraxis-duebendorf.ch/' },
  { label: 'Hausarztpraxis Winterthur', link: 'https://hausarztpraxis-winterthur.ch/' },
  { label: 'Hausarztpraxis Zürich-Altstetten', link: 'https://praxis-altstetten.ch/' },
  { label: 'Hausarztpraxis am Seefeld', link: 'https://www.praxis-seefeld.ch/' },
  { label: 'Spitex Jerumed', link: 'https://spitex-jerumed.ch' },
  { label: 'Ästhetische Medizin', link: 'https://www.med-esthec.ch/' },
  { label: 'Jerumed Shop', link: 'https://jerumed.com/' },
  { label: 'Labor Team', link: 'https://www.laborteam.ch/' },
];
