'use client';

import * as React from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { cn } from '@/lib/utils';
import NitroLogo from '@/components/creator-pass/NitroLogo';
import { getAvatarById } from '@/components/creator-pass/avatars';
import { useDeviceMotion } from '@/lib/use-device-motion';
import type { Tier } from '@/components/creator-pass/types';

export interface CreatorPassCardProps {
  name?: string;
  uniqueId?: string;
  avatarId?: number | null;
  photoDataUrl?: string | null;
  tier: Tier;
  className?: string;
  layoutId?: string;
  interactive?: boolean;
  sizePx?: number;
}

/* ─── Premium-only sparkles (brand blue + white) ─── */
const SPARKLES = [
  { x: '8%', y: '12%', d: 0 },
  { x: '88%', y: '18%', d: 0.4 },
  { x: '12%', y: '78%', d: 0.8 },
  { x: '78%', y: '72%', d: 1.2 },
  { x: '50%', y: '8%', d: 1.6 },
  { x: '92%', y: '50%', d: 0.6 },
  { x: '6%', y: '46%', d: 1.4 },
  { x: '60%', y: '88%', d: 1.0 },
  { x: '30%', y: '24%', d: 0.2 },
  { x: '70%', y: '36%', d: 1.8 },
];

function Sparkle({ x, y, delay }: { x: string; y: string; delay: number }) {
  return (
    <motion.svg
      aria-hidden
      viewBox="0 0 24 24"
      className="absolute h-2.5 w-2.5 text-white drop-shadow-[0_0_6px_rgba(155,208,255,0.9)]"
      style={{ left: x, top: y, translateX: '-50%', translateY: '-50%' }}
      initial={{ opacity: 0, scale: 0, rotate: 0 }}
      animate={{ opacity: [0, 1, 0], scale: [0.4, 1.05, 0.4], rotate: [0, 90, 180] }}
      transition={{
        duration: 2.4,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
        repeatDelay: 0.6,
      }}
    >
      <path
        fill="currentColor"
        d="M12 1.5l1.6 6.4 6.4 1.6-6.4 1.6L12 17.5l-1.6-6.4L4 9.5l6.4-1.6L12 1.5z"
      />
    </motion.svg>
  );
}

export function CreatorPassCard({
  name = 'Future Builder',
  uniqueId = 'NS-PASS-PREVIEW',
  avatarId = 1,
  photoDataUrl = null,
  tier,
  className,
  layoutId,
  interactive = true,
  sizePx,
}: CreatorPassCardProps) {
  const avatar = getAvatarById(avatarId);
  const reduce = useReducedMotion();
  const { preferLightMotion, passCardWidth, ready } = useDeviceMotion();
  const cardRef = React.useRef<HTMLDivElement>(null);

  const width = sizePx ?? (ready ? passCardWidth : 300);
  const enableTilt = interactive && !reduce && !preferLightMotion;
  const isPremium = tier.id === 'premium';

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const tiltMax = preferLightMotion ? 4 : 9;
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [tiltMax, -tiltMax]), {
    stiffness: preferLightMotion ? 320 : 240,
    damping: preferLightMotion ? 32 : 28,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-tiltMax, tiltMax]), {
    stiffness: preferLightMotion ? 320 : 240,
    damping: preferLightMotion ? 32 : 28,
  });

  const holoAngle = useTransform(mouseX, [-0.5, 0.5], [120, 240]);
  const holoBg = useMotionTemplate`linear-gradient(${holoAngle}deg, transparent 0%, rgba(5,163,253,0.14) 45%, rgba(155,208,255,0.20) 55%, transparent 100%)`;

  const sheenBg = useTransform([mouseX, mouseY], ([vx, vy]: number[]) => {
    const cx = 50 + vx * 50;
    const cy = 50 + vy * 50;
    return `radial-gradient(60% 55% at ${cx}% ${cy}%, rgba(255,255,255,0.22) 0%, transparent 70%)`;
  });

  const setPointer = (clientX: number, clientY: number) => {
    if (!cardRef.current || !enableTilt) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((clientX - rect.left) / rect.width - 0.5);
    mouseY.set((clientY - rect.top) / rect.height - 0.5);
  };

  const reset = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const card = (
    <motion.div
      ref={cardRef}
      onPointerMove={(e) => setPointer(e.clientX, e.clientY)}
      onPointerLeave={reset}
      onPointerCancel={reset}
      onPointerDown={(e) => setPointer(e.clientX, e.clientY)}
      style={{
        rotateX: enableTilt ? rotateX : 0,
        rotateY: enableTilt ? rotateY : 0,
        transformStyle: enableTilt ? 'preserve-3d' : undefined,
        width: '100%',
        maxWidth: width,
        aspectRatio: '9 / 12',
        touchAction: 'pan-y',
      }}
      whileTap={enableTilt ? { scale: 0.99 } : undefined}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      className={cn(
        'relative mx-auto overflow-hidden rounded-[24px] border sm:rounded-[28px]',
        isPremium
          ? 'border-white/30 shadow-[0_28px_72px_-12px_rgba(5,163,253,0.6),0_0_0_1px_rgba(255,255,255,0.12)_inset]'
          : 'border-white/15 shadow-[0_24px_56px_-16px_rgba(0,0,0,0.85)]',
        className,
      )}
    >
      {/* Base gradient */}
      <div aria-hidden className="absolute inset-0" style={{ background: tier.gradient }} />

      {/* Brand glow layers */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background: isPremium
            ? 'radial-gradient(120% 90% at 25% -10%, rgba(155,208,255,0.45) 0%, transparent 55%),' +
              'radial-gradient(80% 70% at 100% 100%, rgba(24,124,244,0.30) 0%, transparent 60%)'
            : 'radial-gradient(110% 80% at 20% -10%, rgba(24,124,244,0.32) 0%, transparent 55%),' +
              'radial-gradient(80% 60% at 100% 100%, rgba(5,163,253,0.18) 0%, transparent 60%)',
        }}
      />

      {/* Tilt-driven shimmer */}
      {enableTilt && (
        <>
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 mix-blend-screen"
            style={{ background: holoBg }}
          />
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 mix-blend-overlay"
            style={{ background: sheenBg }}
          />
        </>
      )}

      {/* Diagonal shine sweep */}
      {!reduce && !preferLightMotion && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -inset-y-2 -left-1/3 w-1/4 rotate-[14deg] mix-blend-screen"
          style={{
            background: isPremium
              ? 'linear-gradient(90deg, transparent, rgba(255,255,255,0.32) 50%, transparent)'
              : 'linear-gradient(90deg, transparent, rgba(255,255,255,0.14) 50%, transparent)',
          }}
          animate={{ x: ['-25%', '520%'] }}
          transition={{
            duration: isPremium ? 4 : 6,
            repeat: Infinity,
            ease: 'easeInOut',
            repeatDelay: isPremium ? 2 : 4,
          }}
        />
      )}

      {/* Premium platinum sparkles */}
      {isPremium && !reduce && (
        <div aria-hidden className="pointer-events-none absolute inset-0">
          {SPARKLES.map((s, i) => (
            <Sparkle key={i} x={s.x} y={s.y} delay={s.d} />
          ))}
        </div>
      )}

      {/* Premium outer ring */}
      {isPremium && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
          style={{
            boxShadow:
              'inset 0 0 0 1px rgba(255,255,255,0.22), inset 0 0 32px rgba(155,208,255,0.28), inset 0 0 80px rgba(24,124,244,0.18)',
          }}
        />
      )}

      {!isPremium && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
          style={{
            boxShadow:
              'inset 0 0 0 1px rgba(255,255,255,0.06), inset 0 0 28px rgba(24,124,244,0.15)',
          }}
        />
      )}

      <div className="relative z-10 flex h-full flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-1.5 rounded-lg bg-white/95 px-2 py-1.5 sm:gap-2 sm:px-2.5">
            <NitroLogo size={16} />
            <span className="truncate font-heading text-[11px] font-bold text-[#0A0B10] sm:text-[12px]">
              NitroStack
            </span>
          </div>
          <AnimatePresence mode="wait">
            <motion.span
              key={tier.id}
              initial={{ opacity: 0, scale: 0.8, y: -4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: -4 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                'shrink-0 rounded-full border px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] sm:px-2.5 sm:py-1 sm:text-[10px]',
                isPremium && 'shadow-[0_0_16px_rgba(155,208,255,0.55)]',
              )}
              style={{
                borderColor: isPremium ? 'rgba(255,255,255,0.55)' : `${tier.accent}66`,
                background: isPremium ? 'rgba(255,255,255,0.18)' : `${tier.accent}22`,
                color: '#fff',
              }}
            >
              {tier.shortName}
            </motion.span>
          </AnimatePresence>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center gap-3 py-3 sm:gap-4 sm:py-4">
          <div
            className={cn(
              'h-[72px] w-[72px] overflow-hidden rounded-2xl ring-2 sm:h-[80px] sm:w-[80px]',
              isPremium ? 'ring-white/50' : 'ring-white/30',
            )}
            style={{
              boxShadow: isPremium
                ? '0 0 32px rgba(155,208,255,0.55), inset 0 0 0 1px rgba(255,255,255,0.22)'
                : '0 0 24px rgba(5,163,253,0.35), inset 0 0 0 1px rgba(255,255,255,0.12)',
            }}
          >
            {photoDataUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={photoDataUrl} alt={name} className="h-full w-full object-cover" />
            ) : (
              avatar.render({ className: 'h-full w-full' })
            )}
          </div>

          <div className="w-full text-center">
            <p className="truncate px-2 font-heading text-[18px] font-bold leading-tight text-white sm:text-[20px]">
              {name}
            </p>
            <AnimatePresence mode="wait">
              <motion.p
                key={tier.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.35 }}
                className={cn(
                  'mt-0.5 text-[10px] font-medium sm:text-[11px]',
                  isPremium ? 'text-white/85' : 'text-white/55',
                )}
              >
                {isPremium ? 'Premium Pass' : 'Creator Pass'}
              </motion.p>
            </AnimatePresence>
            <p className="mt-2 font-mono text-[9px] tracking-[0.16em] text-white/40 sm:text-[10px]">
              {uniqueId}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-2.5 text-[10px] font-semibold sm:pt-3 sm:text-[11px]">
          <AnimatePresence mode="wait">
            <motion.span
              key={tier.tokensLabel}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.35 }}
              className={cn(isPremium ? 'text-white/90' : 'text-white/70')}
            >
              {tier.tokensLabel}
            </motion.span>
          </AnimatePresence>
          <span className="flex shrink-0 items-center gap-1 text-white">
            <span className="relative flex h-1.5 w-1.5">
              {!preferLightMotion && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#05A3FD] opacity-60" />
              )}
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#05A3FD]" />
            </span>
            Active
          </span>
        </div>
      </div>
    </motion.div>
  );

  if (!layoutId) return card;

  return (
    <motion.div layoutId={layoutId} className="mx-auto w-full" style={{ maxWidth: width }}>
      {card}
    </motion.div>
  );
}
