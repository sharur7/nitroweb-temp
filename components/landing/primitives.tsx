import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * Landing-page design primitives.
 * Visual language: Poppins throughout at regular weight for display type,
 * centered section intros, pill-shaped buttons (as on the rest of NitroStack),
 * cards with a faint NitroStack-blue (#187CF4) glow, and animated node diagrams.
 *
 * Type scale: H1 64px/400 · H2 44px/400 · H3 (rows) 30px/400 · card title 19px/500
 * · body 15px · eyebrow 12px uppercase blue.
 */

export const BLUE = '#187CF4';

/** Page width shared by the landing chrome (nav, sections, footer, frame lines). */
export const PAGE_MAX = 'max-w-[1320px]';

export function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10', className)}>{children}</div>;
}

export function Section({ id, children, className }: { id?: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={cn('relative w-full py-16 sm:py-24 lg:py-28', className)}>
      {/* hairline that opens each section, inside the page frame */}
      <span aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-px w-full max-w-[1320px] -translate-x-1/2 bg-border" />
      {children}
    </section>
  );
}

/** Display heading. `!` utilities beat the site-wide h1/h2/h3 rules in globals.css. */
export function Heading({
  children,
  className,
  as: Tag = 'h2',
  size = 'lg',
}: {
  children: React.ReactNode;
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
  size?: 'xl' | 'lg' | 'md';
}) {
  const sizes = {
    xl: 'text-[2.5rem]! sm:text-[3.4rem]! md:text-[4rem]! leading-[1.08]! tracking-[-0.035em]!',
    lg: 'text-[1.9rem]! sm:text-[2.4rem]! leading-[1.12]! tracking-[-0.03em]!',
    md: 'text-[1.6rem]! sm:text-[1.9rem]! leading-[1.2]! tracking-[-0.025em]!',
  };
  // Line height is re-applied after className: a custom text-[size] there would
  // otherwise make tailwind-merge drop it (font-size utilities reset leading).
  const leading = { xl: 'leading-[1.08]!', lg: 'leading-[1.12]!', md: 'leading-[1.2]!' };
  return <Tag className={cn('font-poppins font-normal! text-foreground', sizes[size], className, leading[size])}>{children}</Tag>;
}

export function Lead({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn('text-[15px] leading-relaxed text-muted-foreground sm:text-base', className)}>{children}</p>;
}

/** Small uppercase blue label above a heading. */
export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn('text-xs font-medium uppercase tracking-[0.14em] text-[#1366D6] dark:text-[#7FB8FF]', className)}>{children}</p>
  );
}

/** Card / list title: one size and weight everywhere on the landing page. */
export function CardTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <h3 className={cn('font-poppins text-[1.15rem]! font-medium! leading-snug! tracking-[-0.01em]! text-foreground', className)}>{children}</h3>
  );
}

/** Left-aligned section intro, used at the top of most sections. */
export function Intro({ title, lead, eyebrow }: { title: React.ReactNode; lead?: React.ReactNode; eyebrow?: React.ReactNode }) {
  return (
    <div className="max-w-2xl">
      {eyebrow ? <Eyebrow className="mb-4">{eyebrow}</Eyebrow> : null}
      <Heading>{title}</Heading>
      {lead ? <Lead className="mt-4 max-w-lg">{lead}</Lead> : null}
    </div>
  );
}

/** Small blue-tinted pill. */
export function Pill({ icon: Icon, children }: { icon?: React.ComponentType<{ className?: string }>; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#187CF4]/10 px-3 py-1 text-xs font-medium text-[#1366D6] dark:text-[#9BD0FF]">
      {Icon ? <Icon className="h-3.5 w-3.5" /> : null}
      {children}
    </span>
  );
}

/** Pill buttons in Poppins, as across NitroStack. */
export const btnBase =
  'inline-flex h-11 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 font-poppins text-sm font-medium transition-colors';
/** Solid NitroStack blue. */
export const primaryBtn = cn(btnBase, 'bg-[#1366D6] text-white hover:bg-[#0F56B8]');
/** High-contrast neutral (white on dark, black on light). */
export const contrastBtn = cn(btnBase, 'bg-foreground text-background hover:bg-foreground/85');
/** Outlined. */
export const ghostBtn = cn(
  btnBase,
  'border border-border bg-card text-foreground hover:border-[#1366D6] hover:text-[#1366D6] dark:hover:border-[#6FB2FF] dark:hover:text-[#9BD0FF]'
);

type LinkProps = { href: string; children: React.ReactNode; className?: string; onClick?: () => void };

export function SmartLink({ href, children, className, onClick }: LinkProps) {
  const external = href.startsWith('http');
  if (external) {
    const sameTab = href.includes('cloud.nitrostack.ai');
    return (
      <a href={href} onClick={onClick} className={className} {...(sameTab ? {} : { target: '_blank', rel: 'noopener noreferrer' })}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} onClick={onClick} className={className}>
      {children}
    </Link>
  );
}

export function ArrowLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <SmartLink href={href} className={cn('group inline-flex items-center gap-1 text-sm font-medium text-[#1366D6] hover:text-[#1565D8] dark:text-[#7FB8FF] dark:hover:text-white', className)}>
      {children}
      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </SmartLink>
  );
}

/**
 * Brand-blue gradient washes for panels. Kept pale in light mode so white
 * tiles and hairlines stay readable; deep blue-charcoal in dark mode.
 * Each one shifts the light source and hue a little so neighbouring panels differ.
 */
export const BLUE_WASHES = [
  // Sky: pale at top-left, signal blue pooling bottom-right.
  'bg-[radial-gradient(in_oklch_ellipse_90%_90%_at_100%_100%,oklch(0.86_0.08_250)_0%,oklch(0.93_0.045_245)_45%,oklch(0.975_0.015_240)_100%)] ' +
    'dark:bg-[radial-gradient(in_oklch_ellipse_90%_90%_at_100%_100%,oklch(0.38_0.11_256)_0%,oklch(0.28_0.06_258)_50%,oklch(0.235_0.025_262)_100%)]',
  // Cyan: lighter, from the top-left corner (#05A3FD end of the brand gradient).
  'bg-[radial-gradient(in_oklch_ellipse_95%_90%_at_0%_0%,oklch(0.88_0.07_230)_0%,oklch(0.94_0.04_238)_45%,oklch(0.975_0.012_245)_100%)] ' +
    'dark:bg-[radial-gradient(in_oklch_ellipse_95%_90%_at_0%_0%,oklch(0.4_0.1_240)_0%,oklch(0.29_0.055_250)_50%,oklch(0.235_0.025_262)_100%)]',
  // Indigo: a diagonal fade toward deeper blue.
  'bg-[linear-gradient(in_oklch_150deg,oklch(0.975_0.012_250)_0%,oklch(0.93_0.04_258)_50%,oklch(0.86_0.075_262)_100%)] ' +
    'dark:bg-[linear-gradient(in_oklch_150deg,oklch(0.235_0.025_262)_0%,oklch(0.28_0.06_262)_50%,oklch(0.36_0.1_264)_100%)]',
] as const;

/** Blue-wash panel: no border, no shadow. */
export const glowCard = `relative overflow-hidden rounded-lg ${BLUE_WASHES[0]}`;

/** Quiet bordered card. */
export const plainCard = 'relative overflow-hidden rounded-lg border border-border bg-card';

/** Panel that frames a visual. Pass a wash from BLUE_WASHES to vary neighbours. */
export const panelBase = 'relative overflow-hidden rounded-lg';
export const panel = `${panelBase} ${BLUE_WASHES[0]}`;

/** Icon in a small rounded square. */
export function IconChip({ icon: Icon, className }: { icon: React.ComponentType<{ className?: string }>; className?: string }) {
  return (
    <span className={cn('flex h-10 w-10 items-center justify-center rounded-md bg-[#187CF4]/10 text-[#1366D6] dark:text-[#7FB8FF]', className)}>
      <Icon className="h-4 w-4" />
    </span>
  );
}
