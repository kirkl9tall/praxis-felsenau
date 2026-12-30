'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/* The page grows like a fern: stems draw themselves from their root, leaves unfold from the point
   where they sit on the stem, and texts follow with a short rise. Everything is visible without this
   script: it only hides what is still below the screen, and it does nothing for visitors who asked
   for less motion. The Longevity section is moved from here; its own files stay untouched. */
const STEM = '.stem';
const LEAF = 'main .leaf, .weekFern i, .headPhoto > i';
const TEXT = [
  '.sectionHead', '.aboutText', '.sprigText', '.frondTitle', '.frondDetails > *', '.teamText', '.tileText', '.news > ul > li',
  '.faqGrid > details', '.contactText', '.contactMap', '.partner .wrap', '.block > h2', '.prose > section',
  '.linkList > li', '.doctorLinks p', '.rail', '.booking > div:first-child', '.prpSectionHeader', '.prpFilterBar', '.prpCard',
  '.footerTop > div:first-child', '.footerLinks',
].join(', ');
const EASE = 'cubic-bezier(.2, .9, .25, 1)';

const FRAMES = {
  stem: { from: { clipPath: 'inset(-20px 100% -20px 0)' }, to: { clipPath: 'inset(-20px 0 -20px 0)' }, duration: 1400 },
  stemUpright: { from: { clipPath: 'inset(0 -20px 100% -20px)' }, to: { clipPath: 'inset(0 -20px 0 -20px)' }, duration: 1600 },
  leaf: { from: { opacity: 0, transform: 'rotate(-38deg) scale(.25)' }, to: { opacity: 1, transform: 'none' }, duration: 1100 },
  leafDown: { from: { opacity: 0, transform: 'rotate(38deg) scale(.25)' }, to: { opacity: 1, transform: 'none' }, duration: 1100 },
  text: { from: { opacity: 0, transform: 'translateY(26px)' }, to: { opacity: 1, transform: 'none' }, duration: 800 },
};

export default function ScrollMotion() {
  const path = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return undefined;

    const waiting = new Map();
    const observer = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach(({ target }, i) => {
        observer.unobserve(target);
        const { from, to, duration } = FRAMES[waiting.get(target)];
        delete target.dataset.waiting;
        target.animate([from, to], { duration, delay: Math.min(i, 7) * 70, easing: EASE, fill: 'backwards' });
        waiting.delete(target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });

    const watch = (selector, kind) => document.querySelectorAll(selector).forEach((el) => {
      const box = el.getBoundingClientRect();
      if (box.top < window.innerHeight || !box.width) return;
      waiting.set(el, kind(el, box));
      el.dataset.waiting = '';
      observer.observe(el);
    });
    watch(STEM, (_, box) => (box.height > box.width ? 'stemUpright' : 'stem'));
    watch(LEAF, (el) => (el.classList.contains('leafDown') ? 'leafDown' : 'leaf'));
    watch(TEXT, () => 'text');

    return () => {
      observer.disconnect();
      waiting.forEach((_, el) => delete el.dataset.waiting);
    };
  }, [path]);

  return null;
}
