'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/*
 * Site-wide micro-interactions, kept light:
 *  - Scroll reveal: every card on every page fades and rises in as it enters
 *    the viewport (staggered within a row) and dissolves as it leaves.
 *  - Spotlight: a soft blue light follows the pointer across a hovered card.
 *  - Brand cursor: a larger blue arrow on desktop; links keep the hand.
 * Everything is skipped for people who prefer reduced motion.
 */

/*
 * What counts as a "card", in passes from most specific to least. Earlier
 * passes win: a panel whose cards already animate is left alone, and a card
 * inside an animating parent moves with it, so nothing animates in fragments.
 */
const PASSES = [
  // 1. individual cards: shared styles, list/grid items, stat tiles, FAQ rows
  [
    '.ns-card',
    '[data-reveal]',
    'main article',
    'main details',
    'main ul[class*="grid"] > li',
    'main ol[class*="grid"] > li',
    'main ul[class*="flex-wrap"] > li',
    'main [class*="grid-cols"] > [class*="rounded"]',
    'main [class*="grid-cols"] > a',
    'main [class*="grid-cols"] > div[class*="bg-"]',
  ].join(', '),
  // 2. any other rounded box (panels, frames, banners)
  'main [class*="rounded-lg"], main [class*="rounded-xl"], main [class*="rounded-2xl"], main [class*="rounded-["]',
  // 3. columns of two-column layouts that still have nothing animating
  'main [class*="grid-cols"] > *',
];

/** Small inline things (buttons, pills, images, code) never animate on their own. */
const NOT_A_CARD = 'a[class*="rounded-full"], button, input, select, textarea, label, span, code, pre, img, video, iframe, svg, kbd, summary';

function isCard(el: Element): boolean {
  if (el.matches(NOT_A_CARD)) return false;
  if (el.closest('header, footer, nav, form, [data-no-reveal], [role="dialog"]')) return false;
  // a card inside a card animates with its parent; a panel whose cards
  // already animate stays still
  if (el.parentElement?.closest('.ns-reveal') || el.querySelector('.ns-reveal')) return false;
  const cs = getComputedStyle(el);
  if (cs.display === 'inline' || cs.display === 'contents' || cs.position === 'fixed' || cs.position === 'sticky') return false;
  const r = el.getBoundingClientRect();
  return r.width >= 120 && r.height >= 48;
}

function useScrollReveal() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const pending = new Set<Element>();
    const show = (el: Element) => {
      el.classList.add('ns-in');
      el.classList.remove('ns-above');
      pending.delete(el);
    };
    // Cards fade in as they arrive and dissolve as they leave: drifting up when
    // they scroll off the top, down when they drop below the fold.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) show(e.target);
          else if (e.target.classList.contains('ns-in')) {
            e.target.classList.remove('ns-in');
            e.target.classList.toggle('ns-above', e.boundingClientRect.top < 0);
          }
        }
      },
      { rootMargin: '0px 0px -2% 0px', threshold: 0.04 }
    );
    // Fallback for browsers that are not painting frames (background tabs,
    // screenshot tools): reveal whatever is on screen, so nothing stays hidden.
    const fallback = window.setInterval(() => {
      const h = window.innerHeight;
      pending.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < h && r.bottom > 0) show(el);
      });
    }, 300);
    const prepare = (root: ParentNode) => {
      PASSES.forEach((selector) => root.querySelectorAll(selector).forEach((el) => {
        if (el.classList.contains('ns-reveal') || !isCard(el)) return;
        // Stagger cards in the same row: use the card's position in its grid
        // (its <li> when the card sits inside one).
        const cell = el.parentElement?.tagName === 'LI' ? el.parentElement : el;
        const idx = Math.max(0, cell.parentElement ? Array.from(cell.parentElement.children).indexOf(cell) : 0);
        (el as HTMLElement).style.setProperty('--ns-delay', `${(idx % 4) * 50}ms`);
        el.classList.add('ns-reveal');
        pending.add(el);
        io.observe(el);
      }));
    };
    prepare(document);
    // Cards rendered later (templates, events, filters) get the same treatment.
    const mo = new MutationObserver((muts) => {
      for (const m of muts) m.addedNodes.forEach((n) => n instanceof Element && prepare(n.parentElement ?? n));
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      window.clearInterval(fallback);
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);
}

function useSpotlight() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest?.('.ns-card') as HTMLElement | null;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    return () => document.removeEventListener('pointermove', onMove);
  }, []);
}

/** Brand cursor on desktop: turns on the custom arrow defined in globals.css. */
function useBrandCursor() {
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    document.documentElement.classList.add('ns-cursor');
    return () => document.documentElement.classList.remove('ns-cursor');
  }, []);
}

export default function SiteInteractions() {
  useScrollReveal();
  useSpotlight();
  useBrandCursor();
  return null;
}
