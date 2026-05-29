'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

interface AuroraBackdropProps {
  variant?: 'hero' | 'soft' | 'reveal';
  className?: string;
}

/**
 * Layered animated aurora: drifting gradient blobs + grid +
 * scroll-linked parallax. Pure CSS/transform, GPU-accelerated.
 */
export default function AuroraBackdrop({ variant = 'hero', className }: AuroraBackdropProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y1 = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 220]);
  const y2 = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -160]);
  const y3 = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 100]);

  const blobs =
    variant === 'reveal'
      ? [
          { color: 'rgba(123,97,255,0.55)', size: 580, x: '20%', y: '12%', y$: y1 },
          { color: 'rgba(42,181,165,0.40)', size: 480, x: '78%', y: '24%', y$: y2 },
          { color: 'rgba(5,163,253,0.45)', size: 640, x: '50%', y: '60%', y$: y3 },
        ]
      : variant === 'soft'
      ? [
          { color: 'rgba(24,124,244,0.32)', size: 520, x: '70%', y: '20%', y$: y1 },
          { color: 'rgba(123,97,255,0.22)', size: 460, x: '20%', y: '50%', y$: y2 },
        ]
      : [
          { color: 'rgba(24,124,244,0.55)', size: 620, x: '30%', y: '10%', y$: y1 },
          { color: 'rgba(123,97,255,0.45)', size: 520, x: '78%', y: '30%', y$: y2 },
          { color: 'rgba(5,163,253,0.40)', size: 560, x: '22%', y: '55%', y$: y3 },
        ];

  return (
    <div ref={ref} aria-hidden className={className ?? 'absolute inset-0 -z-30 overflow-hidden'}>
      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,#0b1224_0%,#000_60%)]" />

      {/* Animated blobs */}
      {blobs.map((b, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-[100px]"
          style={{
            width: b.size,
            height: b.size,
            left: b.x,
            top: b.y,
            translateX: '-50%',
            translateY: '-50%',
            background: `radial-gradient(circle, ${b.color} 0%, transparent 70%)`,
            y: b.y$,
            mixBlendMode: 'screen',
          }}
          animate={
            reduce
              ? undefined
              : {
                  scale: [1, 1.18, 0.95, 1.1, 1],
                  opacity: [0.7, 1, 0.85, 1, 0.7],
                }
          }
          transition={{
            duration: 16 + i * 3,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 1.2,
          }}
        />
      ))}

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.10]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse at 50% 30%, #000 30%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 30%, #000 30%, transparent 75%)',
        }}
      />

      {/* Light leak sweep */}
      {!reduce && (
        <motion.div
          className="absolute inset-x-0 top-0 h-[40vh] opacity-30"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.04), transparent 100%), conic-gradient(from 0deg at 50% 0%, transparent 30%, rgba(5,163,253,0.18) 50%, transparent 70%)',
          }}
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        />
      )}

      {/* Grain */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}
