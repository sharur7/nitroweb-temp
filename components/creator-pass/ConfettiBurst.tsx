'use client';

import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface ConfettiBurstProps {
  show: boolean;
  count?: number;
  colors?: string[];
  spread?: number;
}

/**
 * Lightweight SVG confetti burst. Renders a fixed set of shards
 * with randomized trajectories. No external library.
 */
export default function ConfettiBurst({
  show,
  count = 28,
  colors = ['#05A3FD', '#187CF4', '#9BD0FF', '#FFFFFF', '#5FB5FF', '#3B8EFF'],
  spread = 240,
}: ConfettiBurstProps) {
  const reduce = useReducedMotion();

  const shards = useMemo(() => {
    const arr: Array<{
      id: number;
      x: number;
      y: number;
      rot: number;
      color: string;
      w: number;
      h: number;
      delay: number;
      shape: 'rect' | 'circle' | 'tri';
    }> = [];
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
      const r = spread * (0.45 + Math.random() * 0.55);
      arr.push({
        id: i,
        x: Math.cos(angle) * r,
        y: Math.sin(angle) * r,
        rot: Math.random() * 720 - 360,
        color: colors[i % colors.length],
        w: 6 + Math.random() * 6,
        h: 2 + Math.random() * 4,
        delay: Math.random() * 0.08,
        shape: i % 3 === 0 ? 'circle' : i % 3 === 1 ? 'tri' : 'rect',
      });
    }
    return arr;
  }, [count, colors, spread]);

  if (!show || reduce) return null;

  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
      {shards.map((s) => (
        <motion.span
          key={s.id}
          initial={{ x: 0, y: 0, opacity: 0, scale: 0.4, rotate: 0 }}
          animate={{
            x: s.x,
            y: s.y,
            opacity: [0, 1, 1, 0],
            scale: [0.4, 1, 1, 0.8],
            rotate: s.rot,
          }}
          transition={{
            duration: 1.4,
            ease: [0.16, 1, 0.3, 1],
            delay: s.delay,
            times: [0, 0.15, 0.7, 1],
          }}
          className="absolute"
          style={{
            width: s.shape === 'circle' ? s.w : s.w,
            height: s.shape === 'circle' ? s.w : s.h,
            background: s.shape === 'tri' ? 'transparent' : s.color,
            borderRadius: s.shape === 'circle' ? '50%' : 1,
            boxShadow: `0 0 8px ${s.color}`,
            clipPath:
              s.shape === 'tri' ? 'polygon(50% 0%, 0% 100%, 100% 100%)' : undefined,
            backgroundColor: s.color,
          }}
        />
      ))}
    </div>
  );
}
