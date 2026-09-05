'use client';

import Image from 'next/image';
import Link from 'next/link';
import { urlFor } from '@/sanity/lib/client';
import { InfiniteSlider } from '@/components/ui/infinite-slider';
import { isExternalHighlightLink, type LandingHighlight } from '@/lib/highlights';

const CARD_SHAPES = [
  { width: 'w-[240px] sm:w-[280px]', tilt: '-rotate-[2.2deg]', image: 'h-40 sm:h-44' },
  { width: 'w-[280px] sm:w-[340px]', tilt: 'rotate-[1.4deg]', image: 'h-48 sm:h-56' },
  { width: 'w-[220px] sm:w-[260px]', tilt: 'rotate-[2.6deg]', image: 'h-36 sm:h-40' },
];

function HighlightCard({
  item,
  index,
}: {
  item: LandingHighlight;
  index: number;
}) {
  const shape = CARD_SHAPES[index % CARD_SHAPES.length];
  const image = item.image?.asset
    ? urlFor(item.image).width(720).height(520).url()
    : null;
  const external = isExternalHighlightLink(item.link);

  return (
    <Link
      href={item.link}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`group relative ${shape.width} shrink-0 ${shape.tilt} transition-transform duration-500 hover:z-10 hover:rotate-0 hover:-translate-y-1`}
    >
      <span
        aria-hidden
        className="absolute -top-2 left-1/2 z-10 h-4 w-16 -translate-x-1/2 rotate-[-6deg] rounded-[1px] bg-[#f3e6b8]/80 shadow-sm dark:bg-[#d4c48a]/70"
      />
      <article className="overflow-hidden rounded-sm border border-foreground/10 bg-[#f7f4ee] shadow-[0_12px_30px_-18px_rgba(15,23,42,0.45)] dark:border-white/10 dark:bg-[#161410] dark:shadow-[0_16px_40px_-20px_rgba(0,0,0,0.7)]">
        <div className={`relative ${shape.image} overflow-hidden bg-foreground/5`}>
          {image ? (
            <Image
              src={image}
              alt={item.image?.alt || item.title}
              fill
              sizes="340px"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : null}
        </div>
        <div className="px-4 pb-4 pt-3">
          <h3 className="font-poppins text-[15px] font-semibold leading-snug tracking-tight text-foreground">
            {item.title}
          </h3>
          <p className="mt-1.5 line-clamp-3 font-poppins text-[12px] leading-relaxed text-foreground/55">
            {item.description}
          </p>
        </div>
      </article>
    </Link>
  );
}

export function LandingHighlights({ items }: { items: LandingHighlight[] }) {
  if (!items.length) return null;

  const cards = items.map((item, index) => (
    <HighlightCard key={item._id} item={item} index={index} />
  ));
  const drifts = items.length >= 3;

  return (
    <section id="highlights" className="relative overflow-hidden py-8 sm:py-10">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-foreground/15 to-transparent"
      />
      <div className="relative flex items-center gap-4 sm:gap-6">
        <p
          className="hidden shrink-0 pl-4 font-poppins text-[10px] font-semibold uppercase tracking-[0.32em] text-foreground/30 sm:block sm:pl-6"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          Highlights
        </p>
        <p className="absolute left-4 top-2 font-poppins text-[10px] font-semibold uppercase tracking-[0.28em] text-foreground/30 sm:hidden">
          Highlights
        </p>

        <div className="min-w-0 flex-1 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          {drifts ? (
            <InfiniteSlider gap={36} speed={55} speedOnHover={110} className="py-8">
              {cards}
            </InfiniteSlider>
          ) : (
            <div className="flex items-end justify-start gap-8 overflow-x-auto px-4 py-8 sm:justify-center sm:px-8">
              {cards}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
