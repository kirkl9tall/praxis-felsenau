import { notFound } from 'next/navigation';
import { SERVICE_PAGES } from '@/data/services';
import { SERVICE_TEXTS } from '@/data/serviceTexts';
import { UNCHANGED_TEXTS } from '@/data/unchangedTexts';
import { UROLOGIE_TEXT } from '@/data/urologieText';
import { pageMeta } from '@/data/pageMeta';
import ServicePage from '@/components/ServicePage';
import TopicPage from '@/components/TopicPage';

/* Verkehrsmedizin has a file of its own, because its address is /verkehrsmedizin */
const PAGES = SERVICE_PAGES.filter((s) => s.href.startsWith('/leistungen/')).map((s) => s.slug);
const TOPICS = { ...UNCHANGED_TEXTS, urologie: UROLOGIE_TEXT };

export const dynamicParams = false;

export function generateStaticParams() {
  return [...PAGES, ...Object.keys(TOPICS)].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const topic = TOPICS[slug];
  const text = SERVICE_TEXTS[slug];
  if (!topic && !text) return {};
  return pageMeta({
    title: topic ? topic.metaTitle : text.title,
    description: (topic || text).metaDesc,
    path: `/leistungen/${slug}`,
    type: 'article',
  });
}

export default async function Page({ params }) {
  const { slug } = await params;
  if (TOPICS[slug]) return <TopicPage text={TOPICS[slug]} path={`/leistungen/${slug}`} />;
  if (!PAGES.includes(slug)) notFound();
  return <ServicePage slug={slug} />;
}
