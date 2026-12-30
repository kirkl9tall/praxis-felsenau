import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SITE } from '@/data/siteData';
import { ARTICLES, getArticle } from '@/data/articles';
import { serviceHref } from '@/data/services';
import { CLINIC, breadcrumb } from '@/data/clinicSchema';
import { pageMeta } from '@/data/pageMeta';
import { noBreak } from '@/utils/noBreak';
import JsonLd from '@/components/JsonLd';
import PageHead from '@/components/PageHead';
import ArticleTile, { articleImage } from '@/components/ArticleTile';
import BookingBox from '@/components/BookingBox';

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return pageMeta({ title: article.metaTitle, description: article.metaDesc, path: `/ratgeber/${slug}`, type: 'article' });
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const service = articleImage(article);
  const url = `${SITE.url}/ratgeber/${slug}`;
  const i = ARTICLES.indexOf(article);
  const more = [1, 2, 3].map((n) => ARTICLES[(i + n) % ARTICLES.length]);
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: article.title,
    description: article.metaDesc,
    url,
    mainEntityOfPage: url,
    image: `${SITE.url}${service.img}`,
    inLanguage: 'de-CH',
    ...(article.date && { datePublished: article.date }),
    author: CLINIC,
    publisher: CLINIC,
  };

  return (
    <main id="main" tabIndex={-1} className="blog">
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumb(['Ratgeber', '/ratgeber'], [article.title, `/ratgeber/${slug}`])} />
      <article>
        <PageHead back={['Ratgeber', '/ratgeber']} title={article.title} text={article.intro} photo={{ src: service.img, alt: service.imgAlt }} />
        <div className="wrap articleGrid">
          <nav className="toc" aria-labelledby="toc-title">
            <h2 id="toc-title">In diesem Beitrag</h2>
            <ul role="list">
              {article.sections.map((s, n) => <li key={s.heading}><a href={`#frage-${n + 1}`}>{s.heading}</a></li>)}
            </ul>
          </nav>
          <div className="prose proseSingle">
            {article.sections.map((s, n) => (
              <section key={s.heading} id={`frage-${n + 1}`} className={s.urgent ? 'urgent' : undefined}>
                <h2>{s.heading}</h2>
                {s.text && <p>{noBreak(s.text)}</p>}
                {s.items && <ul>{s.items.map((item) => <li key={item}>{noBreak(item)}</li>)}</ul>}
              </section>
            ))}
            <p className="articleNote">
              Dieser Beitrag ersetzt keine ärztliche Untersuchung.{' '}
              <Link href={serviceHref(service)} className="textLink">Zur Leistung: {service.title}</Link>
            </p>
            <BookingBox />
          </div>
        </div>
      </article>
      <section className="wrap blogAll related" aria-labelledby="weiterlesen">
        <h2 id="weiterlesen">Weiterlesen</h2>
        <div className="tiles">{more.map((a) => <ArticleTile key={a.slug} article={a} Heading="h3" />)}</div>
      </section>
    </main>
  );
}
