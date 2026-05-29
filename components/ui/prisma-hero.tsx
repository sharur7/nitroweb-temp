'use client';

import {
  motion,
  useInView,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { CreatorPassCard } from '@/components/ui/creator-pass-card';
import { CREATOR_TIER } from '@/components/creator-pass/types';

/* ---------------- WordsPullUp ---------------- */
interface WordsPullUpProps {
  text: string;
  className?: string;
  showAsterisk?: boolean;
  style?: React.CSSProperties;
}

export const WordsPullUp = ({
  text,
  className = '',
  showAsterisk = false,
  style,
}: WordsPullUpProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const words = text.split(' ');

  return (
    <div ref={ref} className={`inline-flex flex-wrap ${className}`} style={style}>
      {words.map((word, i) => {
        const isLast = i === words.length - 1;
        return (
          <motion.span
            key={i}
            initial={{ y: 20, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative inline-block pb-[0.14em]"
            style={{ marginRight: isLast ? 0 : '0.25em' }}
          >
            {word}
            {showAsterisk && isLast && (
              <span className="absolute top-[0.65em] -right-[0.3em] text-[0.31em]">*</span>
            )}
          </motion.span>
        );
      })}
    </div>
  );
};

interface Segment {
  text: string;
  className?: string;
}

interface WordsPullUpMultiStyleProps {
  segments: Segment[];
  className?: string;
  style?: React.CSSProperties;
}

export const WordsPullUpMultiStyle = ({
  segments,
  className = '',
  style,
}: WordsPullUpMultiStyleProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  const words: { word: string; className?: string }[] = [];
  segments.forEach((seg) => {
    seg.text.split(' ').forEach((w) => {
      if (w) words.push({ word: w, className: seg.className });
    });
  });

  return (
    <div
      ref={ref}
      className={`inline-flex flex-wrap justify-center lg:justify-start ${className}`}
      style={style}
    >
      {words.map((w, i) => (
        <motion.span
          key={i}
          initial={{ y: 20, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          className={`relative inline-block pb-[0.14em] ${w.className ?? ''}`}
          style={{ marginRight: '0.25em' }}
        >
          {w.word}
        </motion.span>
      ))}
    </div>
  );
};

const HERO_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4';

interface PrismaHeroProps {
  onActivate: () => void;
}

const PrismaHero = ({ onActivate }: PrismaHeroProps) => {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const copyOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0.2]);
  const copyY = useTransform(scrollYProgress, [0, 0.5], reduce ? [0, 0] : [0, -32]);

  const cardOpacity = useTransform(scrollYProgress, [0.14, 0.44], [0, 1]);
  const cardY = useTransform(scrollYProgress, [0.14, 0.46], reduce ? [0, 0] : [180, 0]);
  const cardScale = useTransform(scrollYProgress, [0.14, 0.46], [0.86, 1]);
  const cardPointerEvents = useTransform(cardOpacity, (v) =>
    v > 0.35 ? 'auto' : 'none',
  );

  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.14, 0.34], [1, 1, 0]);
  const vignetteOpacity = useTransform(scrollYProgress, [0.32, 0.68], [0, 0.4]);

  const sectionHeight = reduce ? '100svh' : 'min(220vh, 2000px)';

  return (
    <section
      ref={sectionRef}
      className="relative w-full"
      style={{ height: sectionHeight }}
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden md:mx-3 md:mt-3 md:h-[calc(100svh-1.5rem)] md:rounded-[2rem]">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
          src={HERO_VIDEO}
        />

        <div className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.65] mix-blend-overlay" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-black/80" />

        <motion.div
          aria-hidden
          style={{ opacity: vignetteOpacity }}
          className="pointer-events-none absolute inset-0 bg-black"
        />

        {/* Pass card — scroll reveal, viewport-anchored (no overlap on first paint) */}
        <motion.div
          style={{
            opacity: cardOpacity,
            y: cardY,
            scale: cardScale,
            pointerEvents: cardPointerEvents,
          }}
          className="absolute inset-0 z-20 flex items-center justify-center px-4 pb-36 pt-28 sm:pb-40 lg:items-center lg:justify-end lg:pr-10 lg:pb-32 xl:pr-14"
        >
          <CreatorPassCard
            layoutId="creator-pass-card"
            tier={CREATOR_TIER}
            name="Future Builder"
            uniqueId="NS-PASS-PREVIEW"
            avatarId={1}
          />
        </motion.div>

        {/* Foreground copy */}
        <div className="relative z-10 flex h-full flex-col justify-end px-4 pb-6 sm:px-6 md:px-10 md:pb-10">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10">
            <motion.div
              style={{ opacity: copyOpacity, y: copyY }}
              className="lg:col-span-7 xl:col-span-8"
            >
              <h1
                className="overflow-visible pb-2 font-heading font-semibold leading-[0.92] tracking-[-0.06em] text-white"
                style={{ fontSize: 'clamp(36px, 10vw, 112px)' }}
              >
                <span className="block">
                  <WordsPullUp text="Activate." />
                </span>
                <span className="block opacity-50">
                  <WordsPullUp text="Build." />
                </span>
                <span className="block">
                  <WordsPullUp text="Belong." />
                </span>
              </h1>
            </motion.div>

            <motion.div
              style={{ opacity: copyOpacity, y: copyY }}
              className="flex flex-col gap-5 lg:col-span-5 xl:col-span-4"
            >
              <p className="max-w-md text-sm leading-relaxed text-white/65 sm:text-base">
                Your NitroStack Creator Pass unlocks credits, deployments, and builder
                community access. One pass, six perks, no cost.
              </p>

              <motion.button
                type="button"
                onClick={onActivate}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="group relative z-30 inline-flex min-w-[220px] items-center gap-2 self-start rounded-full bg-white py-1.5 pl-6 pr-1.5 text-sm font-semibold text-black shadow-[0_16px_48px_-10px_rgba(5,163,253,0.55)] transition-all hover:gap-3 sm:min-w-[240px] sm:text-base"
              >
                Unlock access
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black transition-transform group-hover:scale-110 sm:h-10 sm:w-10">
                  <ArrowRight className="h-4 w-4 text-white" />
                </span>
              </motion.button>
            </motion.div>
          </div>
        </div>

        {!reduce && (
          <motion.div
            style={{ opacity: scrollHintOpacity }}
            className="pointer-events-none absolute bottom-[18%] left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-2 lg:bottom-8"
          >
            <span className="text-[11px] font-medium text-white/45">
              Scroll to reveal your pass
            </span>
            <motion.div
              className="h-7 w-px bg-gradient-to-b from-white/40 to-transparent"
              animate={{ opacity: [0.35, 1, 0.35], y: [0, 6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
        )}
      </div>
    </section>
  );
};

export { PrismaHero };
