import React from 'react';

/*
 * Soft OKLCH light washes. They replace the earlier glass orbs: no shapes,
 * no edges, just colour that fades into the page.
 */

/** Wide wash of blue light rising from `top` (the old glass horizon). */
export function GlassOrb({ top, width = 2400, className }: { top: string; width?: number; className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute left-1/2 -translate-x-1/2 ${className ?? ''}`}
      style={{ top, width, height: width / 3 }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(in_oklch_ellipse_42%_38%_at_50%_50%,oklch(0.92_0.055_250/0.85),oklch(1_0_0/0)_100%)] dark:bg-[radial-gradient(in_oklch_ellipse_42%_38%_at_50%_50%,oklch(0.4_0.12_258/0.5),oklch(0.185_0.012_262/0)_100%)]" />
    </div>
  );
}

/** Soft blue light pooling in the bottom-right corner of a card. */
export function CornerOrb({ className }: { size?: number; className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 bg-[radial-gradient(in_oklch_ellipse_70%_80%_at_100%_100%,oklch(0.88_0.07_250/0.85),oklch(1_0_0/0)_70%)] dark:bg-[radial-gradient(in_oklch_ellipse_70%_80%_at_100%_100%,oklch(0.42_0.13_258/0.5),oklch(0.215_0.013_262/0)_70%)] ${className ?? ''}`}
    />
  );
}

/** Sky-like OKLCH wash used by the hero art panel and the closing CTA (after Parallel). */
export const SKY =
  'bg-[radial-gradient(in_oklch_ellipse_95%_85%_at_50%_118%,oklch(0.99_0.01_240)_0%,oklch(0.9_0.05_245)_38%,oklch(0.7_0.12_252)_72%,oklch(0.6_0.14_256)_100%)] ' +
  'dark:bg-[radial-gradient(in_oklch_ellipse_95%_85%_at_50%_118%,oklch(0.55_0.12_252)_0%,oklch(0.38_0.1_256)_40%,oklch(0.26_0.06_260)_75%,oklch(0.21_0.03_262)_100%)]';
