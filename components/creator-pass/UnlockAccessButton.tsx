'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Magnetic, SPRING_SOFT } from './motion-primitives';
import { useDeviceMotion } from '@/lib/use-device-motion';

interface UnlockAccessButtonProps {
  onClick: () => void;
  compact?: boolean;
  wide?: boolean;
  className?: string;
}

export function UnlockAccessButton({
  onClick,
  compact = false,
  wide = false,
  className = '',
}: UnlockAccessButtonProps) {
  const { preferLightMotion } = useDeviceMotion();
  const reduce = useReducedMotion();

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={preferLightMotion || reduce ? undefined : { scale: 1.022 }}
      whileTap={{ scale: 0.97 }}
      transition={SPRING_SOFT}
      className={`group relative inline-flex shrink-0 touch-manipulation items-center justify-center gap-2.5 overflow-hidden rounded-full bg-white font-semibold text-black shadow-[0_16px_48px_-10px_rgba(5,163,253,0.55)] active:scale-[0.98] ${
        compact
          ? 'min-h-[44px] px-5 text-[13px]'
          : wide
            ? 'min-h-[52px] w-full max-w-[min(100%,320px)] px-8 pr-3 text-[15px] sm:min-w-[240px] sm:w-auto'
            : 'min-h-[52px] pl-7 pr-3 text-[14px]'
      } ${className}`}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-black/12 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      <span className="relative z-10">Unlock access</span>
      {!compact && (
        <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black text-white transition-transform duration-300 group-hover:translate-x-0.5">
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden>
            <path
              d="M2.5 6.5h8m0 0L8 4m2.5 2.5L8 9"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      )}
    </motion.button>
  );
}

interface PageBottomCTAProps {
  onActivate: () => void;
}

export function PageBottomCTA({ onActivate }: PageBottomCTAProps) {
  const { preferLightMotion } = useDeviceMotion();
  const reduce = useReducedMotion();
  const animateGlow = !preferLightMotion && !reduce;

  return (
    <section className="relative w-full overflow-hidden px-4 py-20 sm:px-10 sm:py-36">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

        {animateGlow ? (
          <motion.div
            className="absolute bottom-[-30%] left-1/2 h-[min(640px,120vw)] w-[min(820px,140vw)] -translate-x-1/2 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(24,124,244,0.45) 0%, rgba(5,163,253,0.18) 30%, transparent 65%)',
              filter: 'blur(80px)',
            }}
            animate={{ scale: [1, 1.06, 1], opacity: [0.55, 0.75, 0.55] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
        ) : (
          <div
            className="absolute bottom-[-20%] left-1/2 h-[min(480px,100vw)] w-[min(640px,120vw)] -translate-x-1/2 rounded-full opacity-60"
            style={{
              background:
                'radial-gradient(circle, rgba(24,124,244,0.4) 0%, rgba(5,163,253,0.15) 35%, transparent 65%)',
              filter: 'blur(48px)',
            }}
          />
        )}

        {animateGlow ? (
          <motion.div
            className="absolute right-[15%] top-[10%] h-[280px] w-[280px] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(42,181,165,0.32) 0%, transparent 65%)',
              filter: 'blur(70px)',
            }}
            animate={{ scale: [1, 1.12, 1], opacity: [0.4, 0.6, 0.4] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
          />
        ) : null}

        {/* Grid backdrop */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px),' +
              'linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
            maskImage:
              'radial-gradient(ellipse 70% 60% at 50% 50%, #000 30%, transparent 80%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 70% 60% at 50% 50%, #000 30%, transparent 80%)',
          }}
        />
      </div>

      <div className="relative mx-auto flex max-w-2xl flex-col items-center text-center">
        <motion.span
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-3.5 py-1.5 text-[11px] font-medium text-white/80 backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2AB5A5] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2AB5A5]" />
          </span>
          Enrollment open · 0 cost
        </motion.span>

        <motion.h2
          initial={{
            opacity: 0,
            y: 18,
            filter: preferLightMotion ? 'none' : 'blur(10px)',
          }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: preferLightMotion ? 0.65 : 1, ease: [0.22, 1, 0.36, 1] }}
          className="font-heading text-[clamp(2rem,9vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-white"
        >
          Activate your pass.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-md text-[15px] leading-relaxed text-white/60"
        >
          Two fields. One identity. Six perks live across every NitroStack surface.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-10"
        >
          {animateGlow ? (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -inset-6 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(5,163,253,0.55) 0%, transparent 70%)',
                filter: 'blur(24px)',
              }}
              animate={{ opacity: [0.55, 0.85, 0.55], scale: [1, 1.05, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
          ) : (
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-4 rounded-full opacity-70"
              style={{
                background:
                  'radial-gradient(circle, rgba(5,163,253,0.45) 0%, transparent 70%)',
                filter: 'blur(16px)',
              }}
            />
          )}
          <Magnetic strength={preferLightMotion ? 0 : 0.28}>
            <UnlockAccessButton onClick={onActivate} wide />
          </Magnetic>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-6 text-[12px] text-white/40"
        >
          Works across Studio · CLI · Cloud
        </motion.p>
      </div>
    </section>
  );
}
