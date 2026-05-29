'use client';

import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface MatrixRainProps {
  className?: string;
  fontSize?: number;
  speed?: number;
  color?: string;
}

/**
 * Lightweight matrix rain: characters fall in columns, head glows brighter.
 * Used as a backdrop for the generating screen.
 */
export default function MatrixRain({
  className,
  fontSize = 14,
  speed = 1.1,
  color = '5, 163, 253',
}: MatrixRainProps) {
  const reduce = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (reduce) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const chars =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789{}[]()<>=+*$#@!?/\\|^~';

    let columns = 0;
    let drops: number[] = [];

    const size = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      columns = Math.floor(rect.width / fontSize);
      drops = Array(columns)
        .fill(0)
        .map(() => Math.random() * -50);
    };

    size();
    window.addEventListener('resize', size);

    let last = 0;
    const frameMs = 1000 / 30; // 30fps is plenty for matrix rain

    const draw = (now: number) => {
      if (now - last >= frameMs) {
        last = now;
        const rect = canvas.getBoundingClientRect();
        // Fade trail
        ctx.fillStyle = 'rgba(0, 0, 0, 0.10)';
        ctx.fillRect(0, 0, rect.width, rect.height);
        ctx.font = `${fontSize}px JetBrains Mono, ui-monospace, monospace`;

        for (let i = 0; i < drops.length; i++) {
          const ch = chars.charAt(Math.floor(Math.random() * chars.length));
          const x = i * fontSize;
          const y = drops[i] * fontSize;
          // head
          ctx.fillStyle = `rgba(${color}, 0.95)`;
          ctx.fillText(ch, x, y);
          // tail glow
          ctx.fillStyle = `rgba(${color}, 0.35)`;
          ctx.fillText(ch, x, y - fontSize);

          if (y > rect.height && Math.random() > 0.975) {
            drops[i] = 0;
          }
          drops[i] += speed;
        }
      }
      rafRef.current = requestAnimationFrame(draw);
    };
    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', size);
    };
  }, [reduce, fontSize, speed, color]);

  if (reduce) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={className ?? 'pointer-events-none absolute inset-0 h-full w-full opacity-40'}
    />
  );
}
