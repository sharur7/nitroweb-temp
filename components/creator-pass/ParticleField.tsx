'use client';

import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface ParticleFieldProps {
  density?: number;
  connectDistance?: number;
  className?: string;
  colors?: [number, number, number][];
}

/**
 * Lightweight canvas particle field with connecting lines.
 * Pointer-reactive: particles within radius are gently repelled and
 * their lines glow brighter. Mobile-throttled.
 */
export default function ParticleField({
  density = 14000,
  connectDistance = 130,
  className,
  colors = [
    [5, 163, 253],
    [123, 97, 255],
    [42, 181, 165],
  ],
}: ParticleFieldProps) {
  const reduce = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number>(0);
  const particlesRef = useRef<
    Array<{ x: number; y: number; vx: number; vy: number; r: number; cIdx: number; baseAlpha: number }>
  >([]);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({ x: 0, y: 0, active: false });

  useEffect(() => {
    if (reduce) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const sizeFromCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const init = () => {
      sizeFromCanvas();
      const rect = canvas.getBoundingClientRect();
      const isMobile = rect.width < 640;
      const target = Math.min(120, Math.floor((rect.width * rect.height) / (isMobile ? density * 2 : density)));
      const arr: typeof particlesRef.current = [];
      for (let i = 0; i < target; i++) {
        arr.push({
          x: Math.random() * rect.width,
          y: Math.random() * rect.height,
          vx: (Math.random() - 0.5) * 0.18,
          vy: (Math.random() - 0.5) * 0.18,
          r: Math.random() * 1.4 + 0.6,
          cIdx: Math.floor(Math.random() * colors.length),
          baseAlpha: Math.random() * 0.5 + 0.3,
        });
      }
      particlesRef.current = arr;
    };

    init();

    const handleMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
      mouseRef.current.active = true;
    };
    const handleLeave = () => {
      mouseRef.current.active = false;
    };
    const handleResize = () => init();

    canvas.addEventListener('pointermove', handleMove);
    canvas.addEventListener('pointerleave', handleLeave);
    window.addEventListener('resize', handleResize);

    const repelRadius = 140;
    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);
      const parts = particlesRef.current;
      const m = mouseRef.current;

      // Update & draw points
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > rect.width) p.vx *= -1;
        if (p.y < 0 || p.y > rect.height) p.vy *= -1;

        if (m.active) {
          const dx = p.x - m.x;
          const dy = p.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < repelRadius) {
            const force = (repelRadius - dist) / repelRadius;
            p.x += (dx / (dist || 1)) * force * 1.4;
            p.y += (dy / (dist || 1)) * force * 1.4;
          }
        }

        const [r, g, b] = colors[p.cIdx];
        ctx.beginPath();
        ctx.fillStyle = `rgba(${r},${g},${b},${p.baseAlpha})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Connect lines
      for (let i = 0; i < parts.length; i++) {
        for (let j = i + 1; j < parts.length; j++) {
          const a = parts[i];
          const b = parts[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < connectDistance) {
            const alpha = (1 - dist / connectDistance) * 0.45;
            let strokeR = 255,
              strokeG = 255,
              strokeB = 255;
            // Brighter near mouse
            if (m.active) {
              const mx = (a.x + b.x) / 2;
              const my = (a.y + b.y) / 2;
              const md = Math.hypot(mx - m.x, my - m.y);
              if (md < repelRadius) {
                const [rr, gg, bb] = colors[a.cIdx];
                strokeR = rr;
                strokeG = gg;
                strokeB = bb;
              }
            }
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${strokeR},${strokeG},${strokeB},${alpha})`;
            ctx.lineWidth = 0.7;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      canvas.removeEventListener('pointermove', handleMove);
      canvas.removeEventListener('pointerleave', handleLeave);
      window.removeEventListener('resize', handleResize);
    };
  }, [reduce, density, connectDistance, colors]);

  if (reduce) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={className ?? 'pointer-events-none absolute inset-0 h-full w-full'}
    />
  );
}
