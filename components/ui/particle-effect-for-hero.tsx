'use client';

import React, { useCallback, useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
  size: number;
  isAccent: boolean;
}

interface BgParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
}

interface MouseState {
  x: number;
  y: number;
  isActive: boolean;
}

interface ParticleHeroBackgroundProps {
  className?: string;
  density?: number;
  bgDensity?: number;
  /** Disable interactivity on very small / touch devices */
  interactive?: boolean;
  mouseRadius?: number;
}

const DEFAULT_DENSITY = 0.00012;
const DEFAULT_BG_DENSITY = 0.00006;
const RETURN_SPEED = 0.07;
const DAMPING = 0.9;
const REPULSION_STRENGTH = 1.2;

const ACCENT = { r: 5, g: 163, b: 253 };

const rand = (min: number, max: number) => Math.random() * (max - min) + min;

/**
 * Anti-gravity particle field, brand-blue palette.
 * Mounts as an absolute-fill background layer behind the hero.
 */
export default function ParticleHeroBackground({
  className,
  density = DEFAULT_DENSITY,
  bgDensity = DEFAULT_BG_DENSITY,
  interactive = true,
  mouseRadius = 160,
}: ParticleHeroBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const bgParticlesRef = useRef<BgParticle[]>([]);
  const mouseRef = useRef<MouseState>({ x: -1000, y: -1000, isActive: false });
  const rafRef = useRef<number>(0);

  const initParticles = useCallback(
    (width: number, height: number) => {
      const count = Math.floor(width * height * density);
      const arr: Particle[] = [];
      for (let i = 0; i < count; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        arr.push({
          x,
          y,
          originX: x,
          originY: y,
          vx: 0,
          vy: 0,
          size: rand(0.9, 2.2),
          isAccent: Math.random() > 0.88,
        });
      }
      particlesRef.current = arr;

      const bgCount = Math.floor(width * height * bgDensity);
      const bg: BgParticle[] = [];
      for (let i = 0; i < bgCount; i++) {
        bg.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.18,
          vy: (Math.random() - 0.5) * 0.18,
          size: rand(0.4, 1.3),
          alpha: rand(0.08, 0.35),
          phase: Math.random() * Math.PI * 2,
        });
      }
      bgParticlesRef.current = bg;
    },
    [density, bgDensity],
  );

  const animate = useCallback(
    (time: number) => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const rect = container.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      ctx.clearRect(0, 0, w, h);

      /* ── Pulsing radial glow ── */
      const cx = w / 2;
      const cy = h * 0.4;
      const pulse = Math.sin(time * 0.0008) * 0.03 + 0.08;
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.7);
      grad.addColorStop(0, `rgba(${ACCENT.r}, ${ACCENT.g}, ${ACCENT.b}, ${pulse})`);
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      /* ── Twinkling background dust ── */
      const bg = bgParticlesRef.current;
      for (let i = 0; i < bg.length; i++) {
        const p = bg[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;
        const twinkle = Math.sin(time * 0.002 + p.phase) * 0.5 + 0.5;
        const a = p.alpha * (0.3 + 0.7 * twinkle);
        ctx.globalAlpha = a;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      /* ── Interactive particles ── */
      const mouse = mouseRef.current;
      const particles = particlesRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (mouse.isActive) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouseRadius && dist > 0) {
            const fx = dx / dist;
            const fy = dy / dist;
            const force = ((mouseRadius - dist) / mouseRadius) * REPULSION_STRENGTH;
            p.vx -= fx * force * 4;
            p.vy -= fy * force * 4;
          }
        }

        p.vx += (p.originX - p.x) * RETURN_SPEED;
        p.vy += (p.originY - p.y) * RETURN_SPEED;
        p.vx *= DAMPING;
        p.vy *= DAMPING;
        p.x += p.vx;
        p.y += p.vy;

        const v = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        const opacity = Math.min(0.4 + v * 0.1, 1);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        if (p.isAccent) {
          ctx.fillStyle = `rgba(${ACCENT.r}, ${ACCENT.g}, ${ACCENT.b}, ${opacity})`;
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${opacity * 0.85})`;
        }
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(animate);
    },
    [mouseRadius],
  );

  useEffect(() => {
    const handleResize = () => {
      const container = containerRef.current;
      const canvas = canvasRef.current;
      if (!container || !canvas) return;
      const { width, height } = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles(width, height);
    };

    handleResize();
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, [initParticles]);

  useEffect(() => {
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [animate]);

  const handlePointer = (e: React.PointerEvent) => {
    if (!interactive || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      isActive: true,
    };
  };

  const handleLeave = () => {
    mouseRef.current.isActive = false;
  };

  return (
    <div
      ref={containerRef}
      className={['absolute inset-0 overflow-hidden bg-black', className].filter(Boolean).join(' ')}
      onPointerMove={handlePointer}
      onPointerLeave={handleLeave}
      aria-hidden
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
