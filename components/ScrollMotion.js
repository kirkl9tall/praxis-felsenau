'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/* Calm movements, once each: lines draw themselves, photos open from top to bottom, tiles and texts
   rise into place. Only the leaves of the week and of the introduction unfold from their stem.
   Everything is visible without this script: it only hides what is still below the screen, and it
   does nothing for visitors who asked for less motion. The Longevity section is moved from here; its
   own files stay untouched. */
const STEM = '.stem, .groupLine';
const LEAF = '.aboutPhoto .leaf, .weekFern i';
const PHOTO = '.tilePhoto, .teamPhoto, .doctorPhoto';
/* The group card opens, then its services are dealt out from it */
const GROUP = '.groupTitle';
const DEALT = '.service';
const TEXT = [
  '.sectionHead', '.aboutText', '.teamText', '.tileText', '.news > ul > li',
  '.faqGrid > details', '.contactText', '.mapWrap', '.partnerCard', '.block > h2', '.prose > section',
  '.linkList > li', '.doctorLinks p', '.groupTeamHead', '.groupTeamList > li', '.rail', '.booking > div:first-child', '.prpSectionHeader', '.prpFilterBar', '.prpCard',
  '.footerCall', '.footerLead', '.footerLinks',
].join(', ');
const EASE = 'cubic-bezier(.2, .9, .25, 1)';

const FRAMES = {
  stem: { from: { clipPath: 'inset(-20px 100% -20px 0)' }, to: { clipPath: 'inset(-20px 0 -20px 0)' }, duration: 1400 },
  leaf: { from: { opacity: 0, transform: 'rotate(-38deg) scale(.25)' }, to: { opacity: 1, transform: 'none' }, duration: 1100 },
  photo: { from: { clipPath: 'inset(0 0 100% 0 round 18px)' }, to: { clipPath: 'inset(0 0 0 0 round 18px)' }, duration: 1000 },
  group: { from: { clipPath: 'inset(0 100% 0 0 round 18px)' }, to: { clipPath: 'inset(0 0 0 0 round 18px)' }, duration: 700 },
  dealt: { from: { opacity: 0, transform: 'translateX(-70px) scale(.94)' }, to: { opacity: 1, transform: 'none' }, duration: 850 },
  text: { from: { opacity: 0, transform: 'translateY(32px)' }, to: { opacity: 1, transform: 'none' }, duration: 800 },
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
      waiting.set(el, kind);
      el.dataset.waiting = '';
      observer.observe(el);
    });
    watch(STEM, 'stem');
    watch(LEAF, 'leaf');
    watch(PHOTO, 'photo');
    watch(GROUP, 'group');
    watch(DEALT, 'dealt');
    watch(TEXT, 'text');

    return () => {
      observer.disconnect();
      waiting.forEach((_, el) => delete el.dataset.waiting);
    };
  }, [path]);

  return null;
}
