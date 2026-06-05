'use client';

import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE_OUT_EXPO } from '@/components/creator-pass/motion-primitives';

const COLS = 16;
const ROWS = 22;
const REVEAL_MS = 1500;
const ROW_STAGGER = 0.038;
const PIXEL_DISSOLVE = 0.055;

interface PixelGateRevealProps {
  children: ReactNode;
  className?: string;
  maskColor?: string;
  borderRadius?: number;
  enabled?: boolean;
}

type CellAnim = {
  index: number;
  col: number;
  row: number;
  revealAt: number;
};

function hash01(n: number): number {
  const x = Math.sin(n * 12.9898 + n * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function parseMaskRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '');
  if (h.length === 6) {
    return [
      parseInt(h.slice(0, 2), 16),
      parseInt(h.slice(2, 4), 16),
      parseInt(h.slice(4, 6), 16),
    ];
  }
  return [6, 7, 10];
}

function easeOutCubic(t: number): number {
  return 1 - (1 - t) ** 3;
}

function buildTopDownCells(): CellAnim[] {
  const cells: CellAnim[] = [];
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const index = row * COLS + col;
      const colSpread = hash01(index * 3.17 + 1) * ROW_STAGGER * 0.85;
      cells.push({
        index,
        col,
        row,
        revealAt: row * ROW_STAGGER + colSpread,
      });
    }
  }
  return cells;
}

export default function PixelGateReveal({
  children,
  className = '',
  maskColor = '#06070A',
  borderRadius = 30,
  enabled = true,
}: PixelGateRevealProps) {
  const reduce = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cells = useMemo(() => buildTopDownCells(), []);
  const maxRevealAt = useMemo(
    () => Math.max(...cells.map((c) => c.revealAt)) + PIXEL_DISSOLVE,
    [cells],
  );
  const [revealed, setRevealed] = useState(() => !enabled || !!reduce);

  useEffect(() => {
    if (!enabled || reduce) {
      setRevealed(true);
      return;
    }

    setRevealed(false);

    let cancelled = false;
    let raf = 0;
    const [baseR, baseG, baseB] = parseMaskRgb(maskColor);

    const startReveal = () => {
      const wrap = wrapRef.current;
      const canvas = canvasRef.current;
      const content = contentRef.current;
      if (!wrap || !canvas || cancelled) return;

      const w = Math.ceil(wrap.clientWidth);
      const h = Math.ceil(wrap.clientHeight);
      if (w < 2 || h < 2) {
        raf = requestAnimationFrame(startReveal);
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        setRevealed(true);
        return;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cellW = w / COLS;
      const cellH = h / ROWS;
      const start = performance.now();

      const drawFrame = (now: number) => {
        if (cancelled) return;

        const elapsed = now - start;
        const t = Math.min(1, elapsed / REVEAL_MS);
        const easedT = easeOutCubic(t);
        const globalT = easedT * maxRevealAt;

        if (content) {
          const bloom = 1.06 + (1 - easedT) * 0.2;
          const sat = 0.9 + easedT * 0.1;
          content.style.filter = `brightness(${bloom}) contrast(${1.02 + (1 - easedT) * 0.05}) saturate(${sat})`;
        }

        ctx.clearRect(0, 0, w, h);

        for (const cell of cells) {
          const local = (globalT - cell.revealAt) / PIXEL_DISSOLVE;
          if (local >= 1) continue;

          const x = Math.floor(cell.col * cellW);
          const y = Math.floor(cell.row * cellH);
          const pw = Math.ceil(cellW) + 1;
          const ph = Math.ceil(cellH) + 1;

          if (local <= 0) {
            const flicker = hash01(cell.index + Math.floor(now / 85)) > 0.9 ? 0.1 : 0;
            ctx.fillStyle = `rgb(${baseR + flicker * 18}, ${baseG + flicker * 22}, ${baseB + flicker * 28})`;
            ctx.fillRect(x, y, pw, ph);
            continue;
          }

          const dissolve = easeOutCubic(local);
          const alpha = 1 - dissolve;
          const shrink = 1 - dissolve * 0.6;
          const glitch =
            local < 0.5 && hash01(cell.index + Math.floor(now / 48)) > 0.8
              ? (hash01(cell.index + 7) - 0.5) * 4
              : 0;

          const insetX = (pw * (1 - shrink)) / 2 + glitch;
          const insetY = (ph * (1 - shrink)) / 2;

          ctx.fillStyle = `rgba(${Math.min(255, baseR + 18)}, ${Math.min(255, baseG + 45)}, ${Math.min(255, baseB + 70)}, ${alpha * 0.95})`;
          ctx.fillRect(
            x + insetX,
            y + insetY,
            Math.max(1, pw * shrink),
            Math.max(1, ph * shrink),
          );
        }

        const scanY = easedT * (h + cellH * 3);
        const scanGrad = ctx.createLinearGradient(0, scanY - cellH * 2.5, 0, scanY + cellH * 0.5);
        scanGrad.addColorStop(0, 'rgba(5,163,253,0)');
        scanGrad.addColorStop(0.4, 'rgba(5,163,253,0.15)');
        scanGrad.addColorStop(0.5, 'rgba(155,208,255,0.4)');
        scanGrad.addColorStop(0.65, 'rgba(5,163,253,0.12)');
        scanGrad.addColorStop(1, 'rgba(5,163,253,0)');
        ctx.fillStyle = scanGrad;
        ctx.fillRect(0, scanY - cellH * 2.5, w, cellH * 3);

        const unrevealedGrad = ctx.createLinearGradient(0, 0, 0, scanY + cellH * 0.35);
        unrevealedGrad.addColorStop(0, `rgba(${baseR},${baseG},${baseB},0.5)`);
        unrevealedGrad.addColorStop(1, `rgba(${baseR},${baseG},${baseB},0)`);
        ctx.fillStyle = unrevealedGrad;
        ctx.fillRect(0, 0, w, Math.min(h, scanY + cellH));

        if (t >= 1) {
          if (content) content.style.filter = '';
          setRevealed(true);
          return;
        }

        raf = requestAnimationFrame(drawFrame);
      };

      raf = requestAnimationFrame(drawFrame);
    };

    let mountRaf = 0;
    mountRaf = requestAnimationFrame(() => {
      mountRaf = requestAnimationFrame(startReveal);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      cancelAnimationFrame(mountRaf);
      if (contentRef.current) contentRef.current.style.filter = '';
    };
  }, [enabled, reduce, maskColor, cells, maxRevealAt]);

  if (!enabled || reduce) {
    return (
      <motion.div
        className={className}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div
      ref={wrapRef}
      className={`relative w-full ${className}`}
      style={{ borderRadius } as CSSProperties}
    >
      <div ref={contentRef}>{children}</div>

      {!revealed && (
        <canvas
          ref={canvasRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 z-50"
          style={{ borderRadius }}
        />
      )}
    </div>
  );
}
