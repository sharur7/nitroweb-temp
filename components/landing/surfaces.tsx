import React from 'react';

/*
 * Surfaces borrowed from the Blog page so Pricing and Events match it:
 * white cards in light mode, a soft charcoal gradient with an inner highlight
 * in dark mode, glass controls, and a brand-glow + dot-grid backdrop.
 */

export const surface =
  'border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(18,18,23,0.04),0_12px_32px_-16px_rgba(18,18,23,0.12)] ' +
  'dark:border-white/[0.07] dark:bg-[linear-gradient(180deg,#17181F_0%,#0E0F14_100%)] ' +
  'dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_24px_48px_-24px_rgba(0,0,0,0.8)]';

export const surfaceHover =
  'transition-[transform,border-color,box-shadow] duration-500 ease-out hover:border-[#187CF4]/40 ' +
  'hover:shadow-[0_0_0_1px_rgba(24,124,244,0.15),0_24px_60px_-24px_rgba(24,124,244,0.45)] ' +
  'dark:hover:border-[#187CF4]/40 dark:hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_0_0_1px_rgba(24,124,244,0.18),0_28px_70px_-28px_rgba(24,124,244,0.6)]';

export const glassControl =
  'border border-slate-200/90 bg-white/60 backdrop-blur-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.8),0_1px_2px_rgba(18,18,23,0.04)] ' +
  'dark:border-white/[0.10] dark:bg-white/[0.04] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_8px_24px_-12px_rgba(0,0,0,0.6)]';

/** Page title in the Blog style: large, medium weight, softly graded. */
export function GradientTitle({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <h1 className={`font-poppins text-[40px]! font-medium! leading-[1.05]! tracking-[-0.04em]! md:text-[56px]! ${className}`}>
      <span className="bg-gradient-to-br from-foreground via-foreground to-foreground/50 bg-clip-text text-transparent">{children}</span>
    </h1>
  );
}

/** Brand glow, faint dot grid, and side lights, as on the Blog page. */
export function BlogBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute left-1/2 top-[-300px] h-[640px] w-[1200px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(24,124,244,0.14),rgba(92,92,255,0.05)_55%,transparent)] blur-2xl dark:bg-[radial-gradient(closest-side,rgba(24,124,244,0.22),rgba(92,92,255,0.07)_55%,transparent)]" />
      <div className="absolute inset-x-0 top-0 h-[560px] opacity-60 [background-image:radial-gradient(rgba(127,127,140,0.28)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_60%_55%_at_50%_0%,black,transparent)] dark:opacity-40" />
      <div className="absolute -left-48 top-[820px] size-[560px] rounded-full bg-[#187CF4]/[0.07] blur-[130px] dark:bg-[#187CF4]/[0.12]" />
      <div className="absolute -right-48 top-[1600px] size-[560px] rounded-full bg-[#05A3FD]/[0.06] blur-[130px] dark:bg-[#05A3FD]/[0.10]" />
    </div>
  );
}

/** Blue hairline + glow along the top edge of a feature panel. */
export function TopGlow() {
  return (
    <>
      <span aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#05A3FD]/70 to-transparent" />
      <span aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-44 w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#187CF4]/20 blur-[90px] dark:bg-[#187CF4]/25" />
    </>
  );
}
