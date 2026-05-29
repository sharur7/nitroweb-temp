'use client';

import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
} from 'framer-motion';
import { cn } from '@/lib/utils';
import { getAvatarById } from './avatars';
import NitroLogo from './NitroLogo';
import type { Tier } from './types';

interface HoloPassProps {
  name?: string;
  uniqueId?: string;
  avatarId?: number | null;
  photoDataUrl?: string | null;
  tier: Tier;
  interactive?: boolean;
  className?: string;
  floating?: boolean;
  sizePx?: number;
}

export default function HoloPass({
  name = 'Future Builder',
  uniqueId = 'NS-XXXX-0000',
  avatarId = 1,
  photoDataUrl = null,
  tier,
  interactive = true,
  className,
  floating = false,
  sizePx = 340,
}: HoloPassProps) {
  const reduce = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 220,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 220,
    damping: 24,
  });

  const holoAngle = useTransform(mouseX, [-0.5, 0.5], [140, 220]);
  const holoBg = useMotionTemplate`linear-gradient(${holoAngle}deg, transparent 0%, rgba(5,163,253,0.12) 45%, rgba(24,124,244,0.18) 55%, transparent 100%)`;

  const sheenBg = useTransform([mouseX, mouseY], ([vx, vy]: number[]) => {
    const cx = 50 + vx * 45;
    const cy = 50 + vy * 45;
    return `radial-gradient(50% 50% at ${cx}% ${cy}%, rgba(255,255,255,0.2) 0%, transparent 70%)`;
  });

  const setPointer = (clientX: number, clientY: number) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((clientX - rect.left) / rect.width - 0.5);
    mouseY.set((clientY - rect.top) / rect.height - 0.5);
  };

  const resetPointer = () => {
    mouseX.set(0);
    mouseY.set(0);
    setPressed(false);
  };

  const avatar = getAvatarById(avatarId);
  const cardH = Math.round(sizePx * 1.42);

  return (
    <div
      className={cn('relative', className)}
      style={{ width: sizePx, height: cardH, perspective: 1400 }}
    >
      <motion.div
        aria-hidden
        className="absolute -inset-6 -z-10 rounded-[32px] blur-2xl"
        style={{
          background: `radial-gradient(ellipse at 50% 60%, ${tier.glow}, transparent 70%)`,
        }}
        animate={reduce ? undefined : { opacity: [0.45, 0.75, 0.45] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        ref={cardRef}
        onPointerMove={(e) => {
          if (!interactive || reduce) return;
          setPointer(e.clientX, e.clientY);
        }}
        onPointerDown={() => setPressed(true)}
        onPointerUp={resetPointer}
        onPointerLeave={resetPointer}
        onPointerCancel={resetPointer}
        onTouchMove={(e) => {
          if (!interactive || reduce) return;
          const t = e.touches[0];
          setPointer(t.clientX, t.clientY);
          setPressed(true);
        }}
        onTouchEnd={resetPointer}
        style={{
          rotateX: interactive && !reduce ? rotateX : 0,
          rotateY: interactive && !reduce ? rotateY : 0,
          transformStyle: 'preserve-3d',
          width: sizePx,
          height: cardH,
        }}
        animate={
          floating && !reduce
            ? { y: [0, -8, 0] }
            : pressed && !reduce
              ? { scale: 0.98 }
              : { scale: 1 }
        }
        transition={
          floating && !reduce
            ? { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }
            : { type: 'spring', stiffness: 400, damping: 28 }
        }
        className="relative overflow-hidden rounded-[22px] border border-white/15 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.85)]"
      >
        {/* Background */}
        <div
          className="absolute inset-0"
          style={{ background: tier.gradient }}
        />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(90% 70% at 50% 0%, rgba(5,163,253,0.22) 0%, transparent 55%), linear-gradient(180deg, rgba(255,255,255,0.06) 0%, transparent 40%, rgba(0,0,0,0.35) 100%)',
          }}
        />

        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: holoBg, mixBlendMode: 'screen' }}
        />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: sheenBg, mixBlendMode: 'overlay' }}
        />

        {!reduce && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -inset-y-2 -left-1/3 w-1/4 rotate-[12deg]"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(255,255,255,0.15) 50%, transparent)',
              mixBlendMode: 'screen',
            }}
            animate={{ x: ['-20%', '520%'] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', repeatDelay: 3 }}
          />
        )}

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[22px]"
          style={{ boxShadow: `inset 0 0 0 1px rgba(255,255,255,0.2), inset 0 0 28px ${tier.glow}` }}
        />

        {/* Content */}
        <div className="relative z-10 flex h-full flex-col p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 rounded-lg bg-white px-2.5 py-1.5">
              <NitroLogo size={18} />
              <span className="font-heading text-[11px] font-bold text-[#0A0B10]">
                NitroStack
              </span>
            </div>
            <span
              className="rounded-full px-2.5 py-1 text-[10px] font-bold uppercase text-white"
              style={{ background: `${tier.accent}35`, border: `1px solid ${tier.accent}55` }}
            >
              {tier.shortName}
            </span>
          </div>

          <div className="flex flex-1 flex-col items-center justify-center gap-5 py-6">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22, delay: 0.2 }}
              className="h-[88px] w-[88px] overflow-hidden rounded-2xl ring-2 ring-white/25 shadow-[0_0_24px_rgba(5,163,253,0.35)]"
            >
              {photoDataUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={photoDataUrl} alt={name} className="h-full w-full object-cover" />
              ) : (
                avatar.render({ className: 'h-full w-full' })
              )}
            </motion.div>

            <div className="w-full text-center">
              <p className="font-heading text-[22px] font-bold leading-tight tracking-[-0.02em] text-white sm:text-[24px]">
                {name}
              </p>
              <p className="mt-3 font-heading text-[28px] font-black uppercase leading-none tracking-[-0.03em] text-white sm:text-[32px]">
                Creator Pass
              </p>
              <p className="mt-2 text-[12px] font-medium text-white/45">{uniqueId}</p>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-4">
            <span className="text-[12px] font-semibold text-white/70">500 credits / mo</span>
            <span className="text-[12px] font-semibold text-[#05A3FD]">Active</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
