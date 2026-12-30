import ChevronDown from 'lucide-react/dist/esm/icons/chevron-down.mjs';
import { noBreak } from '@/utils/noBreak';

/* Questions that open on a click or with the keyboard. <details> needs no script, and every
   answer is in the HTML, for search engines too. a: text or JSX */
export default function FaqGrid({ items, level = 3 }) {
  const Question = `h${level}`;
  return (
    <div className="faqGrid">
      {items.map((f) => (
        <details key={f.q}>
          <summary>
            <span className="faqArrow"><ChevronDown size={22} aria-hidden="true" /></span>
            <Question>{f.q}</Question>
          </summary>
          <p>{typeof f.a === 'string' ? noBreak(f.a) : f.a}</p>
        </details>
      ))}
    </div>
  );
}
