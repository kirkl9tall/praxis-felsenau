import { SITE, WEEK, OPENING } from '@/data/siteData';
import Today from '@/components/Today';

/* The week as a fern: a full leaf for every open day, a closed bud for the others.
   The practice is closed on Tuesday, in the middle of the week, so this must be seen at once. */
export default function WeekFern({ note = true }) {
  return (
    <div className="weekFern">
      <ul role="list">
        {WEEK.map((d) => (
          <li key={d.short} className={d.open ? 'dayOpen' : 'dayClosed'}>
            <i aria-hidden="true" />
            <abbr title={d.name}>{d.short}</abbr>
            <span className="srOnly">{d.open ? `${OPENING[0]} bis ${OPENING[1]} Uhr` : 'geschlossen'}</span>
            <Today day={d.day} />
          </li>
        ))}
      </ul>
      <p><strong>{SITE.hours}</strong><br />{SITE.closed}{note && <><br />{SITE.hoursNote}</>}</p>
    </div>
  );
}
