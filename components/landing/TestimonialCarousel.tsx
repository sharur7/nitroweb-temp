'use client';

import { ScrollFillText } from './ScrollTone';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Container, Eyebrow, Heading, Section } from './primitives';

type Testimonial = { author: { name: string; handle: string; avatar: string }; text: string; href?: string };

/** Testimonials as a horizontal scroller with previous / next arrows. */
export default function TestimonialCarousel({ testimonials }: { testimonials?: Testimonial[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [update]);

  if (!testimonials?.length) return null;

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector('li');
    const step = card ? card.getBoundingClientRect().width + 16 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const arrow = 'flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-[#187CF4] hover:text-[#1366D6] disabled:cursor-default disabled:opacity-35 disabled:hover:border-border disabled:hover:text-foreground';

  return (
    <Section id="testimonials">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <Eyebrow>What teams say</Eyebrow>
            <Heading className="mt-3">
              <ScrollFillText text="See what teams say" />
            </Heading>
          </div>
          <div className="flex gap-2">
            <button type="button" aria-label="Previous" onClick={() => scroll(-1)} disabled={edge.start} className={arrow}>
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button type="button" aria-label="Next" onClick={() => scroll(1)} disabled={edge.end} className={arrow}>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        <ul
          ref={track}
          onScroll={update}
          className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {testimonials.map((t, i) => {
            const body = (
              <>
                <p className="text-[15px] leading-relaxed text-foreground/85">&ldquo;{t.text}&rdquo;</p>
                <span className="mt-auto flex items-center gap-3 pt-8">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.author.avatar} alt="" className="h-9 w-9 rounded-full bg-muted object-cover" />
                  <span>
                    <span className="block text-sm font-medium text-foreground">{t.author.name}</span>
                    <span className="block text-xs text-muted-foreground">{t.author.handle}</span>
                  </span>
                </span>
              </>
            );
            const cls = cn('flex h-full flex-col rounded-lg border border-border bg-card p-6 transition-colors', t.href && 'hover:border-[#187CF4]/50');
            return (
              <li key={i} className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)]">
                {t.href ? (
                  <a href={t.href} target="_blank" rel="noopener noreferrer" className={cls}>
                    {body}
                  </a>
                ) : (
                  <div className={cls}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
