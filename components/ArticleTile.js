import Image from 'next/image';
import Link from 'next/link';
import { TOPICS } from '@/data/articles';
import { getService } from '@/data/services';

/* An article may have its own photo; otherwise it shows the one of its service */
export const articleImage = (article) => {
  const service = getService(article.serviceSlug);
  return article.img ? { ...service, img: article.img, imgAlt: article.imgAlt } : service;
};

export default function ArticleTile({ article, lead = false, Heading = 'h2' }) {
  const { img, imgAlt } = articleImage(article);
  return (
    <article className={lead ? 'tile tileLead' : 'tile'} data-topic={article.topic}>
      <div className="tilePhoto">
        <Image src={img} alt={imgAlt} fill priority={lead} loading={lead ? undefined : 'lazy'} sizes={lead ? '(max-width: 800px) 92vw, 620px' : '(max-width: 640px) 230px, 400px'} />
      </div>
      <div className="tileText">
        <Heading><Link href={`/ratgeber/${article.slug}`}>{article.title}</Link></Heading>
        <p>{article.intro}</p>
        <p className="tileMeta">{TOPICS[article.topic]}</p>
      </div>
    </article>
  );
}
