import Image from 'next/image';
import Link from 'next/link';
import ArrowLeft from 'lucide-react/dist/esm/icons/arrow-left.mjs';

/* Top of every inner page. photo: { src, alt } */
export default function PageHead({ back, title, text, photo, portrait = false, children }) {
  return (
    <header className={photo ? 'pageHead pageHeadPhoto' : 'pageHead'}>
      <div className="wrap">
        <div className="pageHeadText">
          {back && <Link href={back[1]} className="backLink"><ArrowLeft size={18} aria-hidden="true" /> {back[0]}</Link>}
          <h1>{title}</h1>
          {text && <p>{text}</p>}
          {children}
        </div>
        {photo && (
          <div className={portrait ? 'headPhoto headPortrait' : 'headPhoto'}>
            <i aria-hidden="true" /><i aria-hidden="true" />
            <div className="leaf leafUp"><Image src={photo.src} alt={photo.alt} fill priority sizes={portrait ? '(max-width: 900px) 300px, 460px' : '(max-width: 900px) 92vw, 620px'} /></div>
          </div>
        )}
      </div>
    </header>
  );
}
