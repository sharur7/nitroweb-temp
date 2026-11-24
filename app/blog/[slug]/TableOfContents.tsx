'use client';

import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { ChevronDown } from 'lucide-react';
import styles from './article.module.css';

type Heading = { id: string; text: string };

/** Longest list that still fits without scrolling. */
const MAX_ITEMS = 10;

function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 80);
}

/**
 * Reads h2/h3 headings from the rendered article body (works for both
 * Portable Text headings and headings inside Markdown blocks), gives
 * them stable ids, and renders a scroll-spy table of contents.
 */
function useArticleHeadings(containerId: string) {
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const container = document.getElementById(containerId);
    if (!container) return;

    // Top-level sections only: h2 when the article has them, otherwise the
    // shallowest level it uses. Sub-headings never appear.
    let nodes: HTMLHeadingElement[] = [];
    for (const tag of ['h2', 'h1', 'h3']) {
      const list = Array.from(container.querySelectorAll<HTMLHeadingElement>(tag)).filter((n) => {
        const t = n.textContent?.trim() || '';
        return t && !/^(table of contents|contents|toc)$/i.test(t);
      });
      if (list.length >= 2) {
        nodes = list;
        break;
      }
    }
    // A list this long would need scrolling, so show none rather than a scrolling one
    if (nodes.length > MAX_ITEMS) nodes = [];
    const used = new Set<string>();
    const found: Heading[] = [];

    nodes.forEach((node) => {
      const text = node.textContent?.trim() || '';
      if (!text) return;
      let id = node.id || slugify(text) || 'section';
      if (!node.id) {
        let unique = id;
        let i = 2;
        while (used.has(unique) || (document.getElementById(unique) && document.getElementById(unique) !== node)) {
          unique = `${id}-${i++}`;
        }
        id = unique;
        node.id = id;
      }
      used.add(id);
      found.push({ id, text: text.replace(/^\s*(?:step\s*)?\d+\s*[.):\-–—]\s*/i, '').trim() || text });
    });

    setHeadings(found);
  }, [containerId]);

  return { headings, activeId, setActiveId };
}

/** Distance from the top of the viewport that counts as "where the reader is". */
const READ_LINE = 150;
/** Centre of an item's first text line, measured from the top of the item. */
const DOT_Y_OFFSET = 16;

/**
 * A rail whose blue path fills as the article scrolls. Ticks stretch toward
 * the active section and the labels fade with distance from it.
 */
function TocList({
  headings,
  onActiveChange,
}: {
  headings: Heading[];
  onActiveChange: (id: string) => void;
}) {
  const olRef = useRef<HTMLOListElement>(null);
  const itemRefs = useRef<Array<HTMLLIElement | null>>([]);
  const [ys, setYs] = useState<number[]>([]);
  const [pos, setPos] = useState(0); // fractional index: 2.4 = 40% of the way from item 2 to item 3
  const [animate, setAnimate] = useState(false);
  const count = headings.length;

  // Measure where each item's dot position sits
  useEffect(() => {
    const ol = olRef.current;
    if (!ol) return;
    const measure = () => {
      const next = headings.map((_, i) => (itemRefs.current[i]?.offsetTop ?? 0) + DOT_Y_OFFSET);
      setYs((prev) => (prev.length === next.length && prev.every((v, i) => v === next[i]) ? prev : next));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(ol);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [headings]);

  // Follow the reader through the article, continuously
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const els = headings.map((h) => document.getElementById(h.id));
      let i = -1;
      for (let k = 0; k < els.length; k++) {
        const el = els[k];
        if (el && el.getBoundingClientRect().top <= READ_LINE) i = k;
        else if (el) break;
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let next = 0;
      if (atBottom && els.length) {
        next = els.length - 1;
      } else if (i >= 0 && i < els.length - 1) {
        const a = els[i]!.getBoundingClientRect().top;
        const b = els[i + 1]?.getBoundingClientRect().top ?? a + 1;
        next = i + Math.min(1, Math.max(0, (READ_LINE - a) / Math.max(1, b - a)));
      } else if (i === els.length - 1) {
        next = i;
      }
      setPos((prev) => (Math.abs(prev - next) < 0.001 ? prev : next));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [headings]);

  const active = Math.max(0, Math.min(count - 1, Math.floor(pos + 0.0001)));

  useEffect(() => {
    const h = headings[active];
    if (h) onActiveChange(h.id);
  }, [active, headings, onActiveChange]);

  const ready = count > 1 && ys.length === count;

  // No transition on the very first paint, so the line doesn't sweep in from the top
  useEffect(() => {
    if (!ready) return;
    const id = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(id);
  }, [ready]);

  const lo = Math.min(count - 1, Math.floor(pos));
  const frac = pos - lo;
  const headY = ready ? ys[lo] + frac * ((ys[lo + 1] ?? ys[lo]) - ys[lo]) : 0;
  const railTop = ready ? ys[0] : 0;
  const railHeight = ready ? Math.max(0, ys[count - 1] - ys[0]) : 0;
  const fill = railHeight > 0 ? Math.min(1, Math.max(0, (headY - railTop) / railHeight)) : 0;
  const move = animate ? styles.tocMove : '';

  return (
    <ol ref={olRef} className="relative pb-1 pt-3">
      {ready && (
        <>
          <span aria-hidden className={styles.tocRail} style={{ top: railTop, height: railHeight }} />
          <span
            aria-hidden
            className={`${styles.tocRail} ${styles.tocFill} ${move}`}
            style={{ top: railTop, height: railHeight, transform: `scaleY(${fill})` }}
          />
        </>
      )}
      {headings.map((h, i) => {
        const d = Math.abs(i - active);
        const isActive = i === active;
        const style = {
          '--s': isActive ? 1 : d === 1 ? 0.6 : d === 2 ? 0.42 : 0.3,
          '--o': isActive ? 1 : d === 1 ? 0.85 : d === 2 ? 0.72 : 0.62,
          '--x': isActive ? '4px' : '0px',
          '--c': isActive
            ? 'var(--signal-blue)'
            : i < active
              ? 'color-mix(in srgb, var(--signal-blue) 55%, transparent)'
              : 'color-mix(in srgb, var(--foreground) 24%, transparent)',
        } as CSSProperties;
        return (
          <li
            key={h.id}
            ref={(el) => {
              itemRefs.current[i] = el;
            }}
          >
            <a
              href={`#${h.id}`}
              data-toc-id={h.id}
              aria-current={isActive ? 'location' : undefined}
              title={h.text}
              className={`${styles.tocLink} ${isActive ? styles.tocActive : ''}`}
              style={style}
            >
              <span aria-hidden className={styles.tocTick} />
              <span className={styles.tocText}>{h.text}</span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}

export function TableOfContents({
  containerId,
  variant = 'sidebar',
}: {
  containerId: string;
  variant?: 'sidebar' | 'mobile';
}) {
  const { headings, activeId, setActiveId } = useArticleHeadings(containerId);
  const listRef = useRef<HTMLDivElement>(null);

  // Keep the active item in view: as the reader scrolls the article, the
  // table of contents scrolls itself (manual scrolling still works).
  useEffect(() => {
    const box = listRef.current;
    if (!box || !activeId || box.scrollHeight <= box.clientHeight) return;
    const item = box.querySelector<HTMLElement>(`[data-toc-id="${CSS.escape(activeId)}"]`);
    if (!item) return;
    const boxRect = box.getBoundingClientRect();
    const itemRect = item.getBoundingClientRect();
    const delta = itemRect.top - boxRect.top - box.clientHeight / 3;
    if (Math.abs(delta) > 4) box.scrollBy({ top: delta, behavior: 'smooth' });
  }, [activeId]);

  if (headings.length < 2) return null;

  if (variant === 'mobile') {
    return (
      <details className={`${styles.glass} group mb-10 rounded-[20px] p-2 lg:hidden`}>
        <summary className="flex cursor-pointer list-none items-center justify-between [&::-webkit-details-marker]:hidden">
          <span className={`${styles.labelInverse} m-2`}>Table of contents</span>
          <ChevronDown className="mr-4 h-4 w-4 text-[var(--foreground-muted)] transition-transform group-open:rotate-180" />
        </summary>
        <div className="px-4 pb-4">
          <TocList headings={headings} onActiveChange={setActiveId} />
        </div>
      </details>
    );
  }

  return (
    <nav aria-label="Table of contents" className="flex min-h-0 flex-col">
      <p className={styles.labelInverse}>Table of contents</p>
      <div ref={listRef} className="min-h-0 overflow-y-auto overscroll-contain [scrollbar-width:thin]">
        <TocList headings={headings} onActiveChange={setActiveId} />
      </div>
    </nav>
  );
}
