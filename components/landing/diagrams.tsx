'use client';

import React from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { AppWindow, Bot, Lock, MousePointer2 } from 'lucide-react';
import { SiClaude, SiGithubcopilot, SiGooglegemini, SiOpenai, SiPostgresql, SiSalesforce, SiSlack, SiStripe } from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { cn } from '@/lib/utils';

type IconType = React.ComponentType<{ className?: string }>;

/* Shared glowing node used at the center of the diagrams. */
export function CoreNode({ className, label = 'NitroStack' }: { className?: string; label?: string }) {
  return (
    <div
      className={cn(
        'relative flex items-center gap-2 rounded-full bg-[#187CF4] py-2 pl-2.5 pr-4 text-[13px] font-medium text-white',
        className
      )}
    >
      <span className="relative h-4 w-4">
        <Image src="/logo.png" alt="" fill sizes="16px" className="object-contain brightness-0 invert" />
      </span>
      {label}
    </div>
  );
}

function Tile({ icon: Icon, label, className, iconClassName }: { icon: IconType; label: string; className?: string; iconClassName?: string }) {
  return (
    <div className={cn('absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5', className)}>
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-white dark:bg-card">
        <Icon className={cn('h-5 w-5', iconClassName)} />
      </span>
      <span className="whitespace-nowrap text-[11px] text-muted-foreground">{label}</span>
    </div>
  );
}

/**
 * Your systems → NitroStack → every AI client.
 * Curved connectors with a light pulse running along them.
 */
export function RoutingDiagram({ className }: { className?: string }) {
  const leftY = [22, 50, 78];
  const rightY = [22, 50, 78];
  const path = (x1: number, y1: number, x2: number, y2: number) => {
    const mx = (x1 + x2) / 2;
    return `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
  };
  const paths = [...leftY.map((y) => path(15, y, 38, 50)), ...rightY.map((y) => path(62, 50, 85, y))];
  return (
    <div className={cn('relative mx-auto aspect-[10/6] w-full max-w-[520px]', className)}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
        {paths.map((d, i) => (
          <g key={i}>
            <path d={d} fill="none" stroke="currentColor" className="text-foreground/15" strokeWidth={1} vectorEffect="non-scaling-stroke" />
            <path
              d={d}
              fill="none"
              stroke="#187CF4"
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
              strokeDasharray="8 92"
              pathLength={100}
              className="landing-pulse"
              style={{ animationDelay: `${i * 0.35}s` }}
            />
          </g>
        ))}
      </svg>
      <Tile icon={SiSalesforce} label="CRM" iconClassName="text-[#00A1E0]" className="left-[9%] top-[22%]" />
      <Tile icon={SiStripe} label="Billing" iconClassName="text-[#635BFF]" className="left-[9%] top-[50%]" />
      <Tile icon={SiPostgresql} label="Postgres" iconClassName="text-[#336791] dark:text-[#6FA4D6]" className="left-[9%] top-[78%]" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <CoreNode />
      </div>
      <Tile icon={SiOpenai} label="ChatGPT" iconClassName="text-foreground" className="left-[91%] top-[22%]" />
      <Tile icon={SiClaude} label="Claude" iconClassName="text-[#D97757]" className="left-[91%] top-[50%]" />
      <Tile icon={Bot} label="Your agents" iconClassName="text-[#1366D6]" className="left-[91%] top-[78%]" />
    </div>
  );
}

/* A labelled cursor that loops around a rectangle (percent of the parent box). */
function RoamingCursor({
  label,
  path,
  duration = 12,
  solid,
}: {
  label: string;
  path: { left: string[]; top: string[] };
  duration?: number;
  solid?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      className="pointer-events-none absolute z-10 flex items-start gap-0.5"
      initial={{ left: path.left[0], top: path.top[0] }}
      animate={reduce ? undefined : { left: path.left, top: path.top }}
      transition={{ duration, repeat: Infinity, ease: 'easeInOut', times: [0, 0.25, 0.5, 0.75, 1] }}
    >
      <MousePointer2 className="h-5 w-5 fill-[#187CF4] text-white drop-shadow-sm dark:text-[#0B111D]" />
      <span
        className={cn(
          'mt-4 -ml-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-medium',
          solid ? 'bg-[#187CF4] text-white' : 'border border-[#187CF4]/30 bg-white text-[#1366D6] dark:bg-card dark:text-[#7FB8FF]'
        )}
      >
        {label}
      </span>
    </motion.span>
  );
}

/**
 * Grid of dim tiles with one glowing tile in the middle and two cursors that
 * travel around it. The cursors start on opposite corners of the same loop, so
 * their labels never overlap.
 */
export function TileGrid({
  icon: Icon = Lock,
  tags = ['RBAC', 'Audit log'],
  className,
}: {
  icon?: IconType;
  tags?: [string, string] | string[];
  className?: string;
}) {
  const reduce = useReducedMotion();
  const cols = 6;
  const rows = 4;
  const center = Math.floor(rows / 2 - 1) * cols + Math.floor(cols / 2 - 1) + cols;
  // Clockwise loop around the center tile: top-left → top-right → bottom-right → bottom-left.
  const L = ['8%', '58%', '58%', '8%', '8%'];
  const T = ['6%', '6%', '74%', '74%', '6%'];
  const rotate = (a: string[], n: number) => [...a.slice(n, 4), ...a.slice(0, n), a[n]];
  return (
    <div className={cn('relative mx-auto w-full max-w-[420px]', className)}>
      <div className="grid gap-2 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_78%)]" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {Array.from({ length: cols * rows }).map((_, i) =>
          i === center ? (
            <motion.div
              key={i}
              className="flex aspect-square items-center justify-center rounded-xl border border-[#4a9bff]/60 bg-[#187CF4]/15"
              animate={reduce ? undefined : { scale: [1, 1.04, 1] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Icon className="h-5 w-5 text-[#1366D6] dark:text-[#9BD0FF]" />
            </motion.div>
          ) : (
            <div key={i} className="aspect-square rounded-xl border border-border bg-foreground/[0.02]" />
          )
        )}
      </div>
      {tags[0] ? <RoamingCursor label={tags[0]} path={{ left: L, top: T }} /> : null}
      {tags[1] ? <RoamingCursor label={tags[1]} path={{ left: rotate(L, 2), top: rotate(T, 2) }} solid /> : null}
    </div>
  );
}

function OrbitChip({ icon: Icon, label, iconClassName, img }: { icon?: IconType; label: string; iconClassName?: string; img?: string }) {
  return (
    <span className="flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white py-1 pl-1.5 pr-3 text-xs text-foreground/85 shadow-[0_1px_2px_rgba(19,102,214,0.12)] dark:bg-[oklch(0.3_0.04_258)] dark:text-white/85">
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-foreground/[0.05]">
        {img ? (
          <span className="relative h-3.5 w-3.5">
            <Image src={img} alt="" fill sizes="14px" className="object-contain" />
          </span>
        ) : Icon ? (
          <Icon className={cn('h-3.5 w-3.5', iconClassName)} />
        ) : null}
      </span>
      {label}
    </span>
  );
}

type OrbitItem = { label: string; icon?: IconType; iconClassName?: string; img?: string };

function Ring({ items, radius, duration, reverse, startAngle = 0 }: { items: OrbitItem[]; radius: number; duration: number; reverse?: boolean; startAngle?: number }) {
  const reduce = useReducedMotion();
  const turn = reverse ? -360 : 360;
  return (
    <motion.div
      className="absolute inset-0"
      animate={reduce ? undefined : { rotate: turn }}
      transition={{ duration, repeat: Infinity, ease: 'linear' }}
    >
      {items.map((it, i) => {
        const a = (i / items.length) * 2 * Math.PI + startAngle;
        return (
          <span
            key={it.label}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${50 + radius * Math.cos(a)}%`, top: `${50 + radius * Math.sin(a)}%` }}
          >
            <motion.span
              className="block"
              animate={reduce ? undefined : { rotate: -turn }}
              transition={{ duration, repeat: Infinity, ease: 'linear' }}
            >
              <OrbitChip {...it} />
            </motion.span>
          </span>
        );
      })}
    </motion.div>
  );
}

/** NitroStack node with the AI clients it reaches, on two slowly turning orbits. */
export function OrbitDiagram({ className }: { className?: string }) {
  const inner: OrbitItem[] = [
    { label: 'ChatGPT', icon: SiOpenai, iconClassName: 'text-foreground' },
    { label: 'Claude', icon: SiClaude, iconClassName: 'text-[#D97757]' },
    { label: 'Gemini', icon: SiGooglegemini, iconClassName: 'text-[#4285F4]' },
  ];
  const outer: OrbitItem[] = [
    { label: 'VS Code', icon: VscVscode, iconClassName: 'text-[#007ACC]' },
    { label: 'Copilot', icon: SiGithubcopilot, iconClassName: 'text-foreground' },
    { label: 'Your app', icon: AppWindow, iconClassName: 'text-[#1366D6]' },
    { label: 'NitroChat', img: '/assets/nitrochat-logo.png' },
    { label: 'Slack bots', icon: SiSlack, iconClassName: 'text-[#4A154B] dark:text-[#E01E5A]' },
    { label: 'Your agents', icon: Bot, iconClassName: 'text-[#1366D6]' },
  ];
  return (
    <div className={cn('relative mx-auto aspect-square w-full max-w-[420px]', className)}>
      {/* Orbit paths: brand blue so they read on the blue panel in light and dark mode. */}
      <div className="absolute inset-[22%] rounded-full border-[1.5px] border-[#1366D6]/45 dark:border-[#7FB8FF]/55" />
      <div className="absolute inset-[5%] rounded-full border-[1.5px] border-dashed border-[#1366D6]/40 dark:border-[#7FB8FF]/45" />
      <div className="absolute inset-[36%] rounded-full bg-[radial-gradient(closest-side,rgba(24,124,244,0.28),transparent)]" />
      <Ring items={inner} radius={28} duration={48} startAngle={-Math.PI / 2} />
      <Ring items={outer} radius={45} duration={72} reverse startAngle={-Math.PI / 3} />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <CoreNode />
      </div>
    </div>
  );
}
