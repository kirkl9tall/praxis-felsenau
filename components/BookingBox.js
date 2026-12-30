import { SITE } from '@/data/siteData';
import ContactActions from '@/components/ContactActions';
import WeekFern from '@/components/WeekFern';

export default function BookingBox({ title = 'Termin buchen' }) {
  return (
    <section className="booking">
      <div>
        <h2>{title}</h2>
        <p>{SITE.name}, {SITE.address}<br />{SITE.access}</p>
        <ContactActions />
      </div>
      <WeekFern />
    </section>
  );
}
