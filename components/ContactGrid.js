import { SITE } from '@/data/siteData';
import MapEmbed from '@/components/MapEmbed';
import WeekFern from '@/components/WeekFern';

const newTab = { target: '_blank', rel: 'noopener noreferrer' };

/* Contact details, map and week, on the homepage and on /kontakt */
export default function ContactGrid({ title, titleId }) {
  return (
    <div className="contactGrid">
      <div className="contactText">
        <h2 id={titleId}>{title}</h2>
        <dl>
          <div><dt>Telefon</dt><dd><a href={`tel:${SITE.phoneTel}`}>{SITE.phone}</a></dd></div>
          <div><dt>E-Mail</dt><dd><a href={`mailto:${SITE.email}`}>{SITE.email}</a></dd></div>
          <div><dt>Adresse</dt><dd><a href={SITE.mapsLink} {...newTab}>{SITE.address}</a></dd></div>
          <div><dt>Anfahrt</dt><dd>{SITE.access}</dd></div>
          <div><dt>Öffnungszeiten</dt><dd>{SITE.hours}<br />{SITE.closed}<br />{SITE.hoursNote}</dd></div>
        </dl>
        <a href={SITE.bookingUrl} {...newTab} className="btn btnBook">Termin buchen</a>
      </div>
      <div className="contactMap">
        <MapEmbed src={SITE.mapEmbed} link={SITE.mapsLink}><strong>{SITE.name}</strong><br />{SITE.address}</MapEmbed>
        <WeekFern />
      </div>
    </div>
  );
}
