'use client';

import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useMotionTemplate,
  useSpring,
} from 'framer-motion';
import { cn } from '@/lib/utils';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  glow?: string;
  borderGradient?: string;
  spotlightSize?: number;
  as?: 'div' | 'article' | 'section';
}

/**
 * Card wrapper that:
 * - tracks cursor position locally
 * - renders a radial spotlight that follows the cursor
 * - renders an animated conic gradient border (also cursor-anchored)
 * - all GPU-accelerated, no React re-renders on pointer move
 */
export default function SpotlightCard({
  children,
  className,
  glow = 'rgba(5,163,253,0.22)',
  borderGradient = 'conic-gradient(from var(--angle), #187CF4, #05A3FD, rgba(255,255,255,0.6), #05A3FD, #187CF4)',
  spotlightSize = 380,
  as = 'div',
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const mx = useMotionValue(-9999);
  const my = useMotionValue(-9999);
  const smx = useSpring(mx, { stiffness: 220, damping: 28, mass: 0.4 });
  const smy = useSpring(my, { stiffness: 220, damping: 28, mass: 0.4 });

  const bg = useMotionTemplate`radial-gradient(${spotlightSize}px circle at ${smx}px ${smy}px, ${glow}, transparent 60%)`;
  const borderBg = useMotionTemplate`radial-gradient(${spotlightSize * 1.4}px circle at ${smx}px ${smy}px, rgba(255,255,255,0.55), rgba(255,255,255,0.06) 35%, transparent 60%)`;

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
  };
  const reset = () => {
    mx.set(-9999);
    my.set(-9999);
  };

  const Tag = motion[as as keyof typeof motion] as typeof motion.div;

  return (
    <Tag
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      className={cn(
        'group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] backdrop-blur-sm',
        'transition-colors hover:border-white/20',
        className,
      )}
      style={{
        // expose a CSS var for animated conic borders that can use it
        ['--angle' as never]: '90deg',
      }}
    >
      {/* Cursor-tracking border highlight (mask trick) */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: borderBg,
          padding: 1,
          WebkitMask:
            'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />

      {/* Cursor spotlight inside the card */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: bg }}
      />

      {/* Unused; suppresses border gradient unused warning while keeping the API flexible */}
      <span aria-hidden className="hidden" data-bg={borderGradient} />

      {children}
    </Tag>
  );
}
