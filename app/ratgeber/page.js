import { noBreak } from '@/utils/noBreak';
import Link from 'next/link';
import { SITE } from '@/data/siteData';
import { ARTICLES, TOPICS, NEWS } from '@/data/articles';
import { CLINIC, breadcrumb } from '@/data/clinicSchema';
import { pageMeta } from '@/data/pageMeta';
import JsonLd from '@/components/JsonLd';
import PageHead from '@/components/PageHead';
import ArticleTile from '@/components/ArticleTile';
import BookingBox from '@/components/BookingBox';

const INTRO = 'Fragen, die uns in der Sprechstunde oft gestellt werden, und Neues aus der Praxis in Wald ZH.';

export const metadata = pageMeta({
  title: `Ratgeber Gesundheit | ${SITE.name}, Wald ZH`,
  description: `Ratgeber der ${SITE.name} in Wald ZH: Eisenmangel, akute Beschwerden, Laborwerte, Praxisapotheke und Führerausweis ab 75. Nur mit Termin.`,
  path: '/ratgeber',
});

const blogSchema = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  '@id': `${SITE.url}/ratgeber#blog`,
  url: `${SITE.url}/ratgeber`,
  name: 'Ratgeber',
  description: INTRO,
  inLanguage: 'de-CH',
  publisher: CLINIC,
  blogPost: ARTICLES.map((a) => ({
    '@type': 'BlogPosting',
    '@id': `${SITE.url}/ratgeber/${a.slug}#article`,
    headline: a.title,
    url: `${SITE.url}/ratgeber/${a.slug}`,
    ...(a.date && { datePublished: a.date }),
  })),
};

const day = (date) => new Intl.DateTimeFormat('de-CH', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date));

export default function RatgeberPage() {
  const [lead, ...rest] = ARTICLES;
  return (
    <main id="main" tabIndex={-1} className="blog">
      <JsonLd data={blogSchema} />
      <JsonLd data={breadcrumb(['Ratgeber', '/ratgeber'])} />
      <PageHead back={['Startseite', '/']} title="Ratgeber" text={INTRO} />

      <div className="wrap blogTop">
        <ArticleTile article={lead} lead />
        <section className="news" aria-labelledby="aktuelles">
          <h2 id="aktuelles">Aktuelles</h2>
          <ul role="list">
            {NEWS.map((n) => (
              <li key={n.title}>
                <h3>{n.title}</h3>
                {n.date && <p><time dateTime={n.date}>{day(n.date)}</time></p>}
                <p>{noBreak(n.text)}</p>
                {n.href.startsWith('http')
                  ? <a href={n.href} target="_blank" rel="noopener noreferrer" className="textLink">{n.link}</a>
                  : <Link href={n.href} className="textLink">{n.link}</Link>}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="wrap blogAll" aria-labelledby="alle-beitraege">
        <h2 id="alle-beitraege">Weitere Beiträge</h2>
        {/* Works without JavaScript: the CSS reads which button is chosen */}
        <fieldset className="topics">
          <legend className="srOnly">Beiträge nach Thema filtern</legend>
          {[['alle', 'Alle'], ...Object.entries(TOPICS)].map(([key, label]) => (
            <label key={key}>
              <input type="radio" name="thema" value={key} defaultChecked={key === 'alle'} />
              <span>{label}</span>
            </label>
          ))}
        </fieldset>
        <div className="tiles">
          {rest.map((a) => <ArticleTile key={a.slug} article={a} Heading="h3" />)}
        </div>
      </section>
      <div className="wrap page"><BookingBox /></div>
    </main>
  );
}
