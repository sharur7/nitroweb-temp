'use client';

import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView } from 'framer-motion';
import { Activity, Cloud, Download, MessageCircle } from 'lucide-react';
import { type NpmDownloadsSummary } from '@/lib/npm-downloads';
import {
  FALLBACK_PLATFORM_STATS,
  formatStatForCopy,
  type PlatformStats,
} from '@/lib/platform-stats';

interface NpmDownloadsShowcaseProps {
  initial: NpmDownloadsSummary | null;
  platformStats?: PlatformStats | null;
}

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const MCP_COMMUNITY_MEMBERS = 2_500;
const DISCORD_URL = 'https://discord.gg/uVWey6UhuD';

const defaultFormatter = (n: number): string => Math.round(n).toLocaleString();

function formatCompact(n: number, suffix = ''): string {
  if (n >= 1_000_000) {
    const millions = n / 1_000_000;
    const value =
      millions >= 10 ? String(Math.round(millions)) : millions.toFixed(1).replace(/\.0$/, '');
    return `${value}M${suffix}`;
  }
  if (n >= 1_000) {
    const thousands = n / 1_000;
    const value =
      thousands >= 10 ? String(Math.round(thousands)) : thousands.toFixed(1).replace(/\.0$/, '');
    return `${value}K${suffix}`;
  }
  return `${Math.round(n).toLocaleString()}${suffix}`;
}

/**
 * Animated integer counter — springs from 0 to `value` when scrolled into view.
 * `formatter` is kept in a ref so an inline lambda from the parent does not
 * restart the tween on every re-render.
 */
function AnimatedCounter({
  value,
  duration = 2.2,
  className,
  formatter,
}: {
  value: number;
  duration?: number;
  className?: string;
  formatter?: (n: number) => string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const formatterRef = useRef(formatter ?? defaultFormatter);
  formatterRef.current = formatter ?? defaultFormatter;

  const [display, setDisplay] = useState(() => (formatter ?? defaultFormatter)(0));

  useEffect(() => {
    if (!inView) return;
    if (value <= 0) {
      setDisplay(formatterRef.current(0));
      return;
    }
    const controls = animate(0, value, {
      duration,
      ease: EASE,
      onUpdate: (latest) => setDisplay(formatterRef.current(latest)),
    });
    return () => controls.stop();
  }, [inView, value, duration]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

interface MetricCard {
  key: string;
  value: number;
  label: string;
  detail: string;
  icon: React.ReactNode;
  live?: boolean;
  href?: string;
  formatter?: (n: number) => string;
}

/**
 * Single landing-page section covering NitroStack scale: npm downloads,
 * NitroCloud deployments, requests, production tool calls, and the MCP community.
 */
export default function NpmDownloadsShowcase({
  initial,
  platformStats,
}: NpmDownloadsShowcaseProps) {
  const npmTotal = initial && initial.total > 0 ? initial.total : null;
  const live = Boolean(platformStats);
  const stats = platformStats ?? FALLBACK_PLATFORM_STATS;
  const deployments = stats.deployments > 0 ? stats.deployments : FALLBACK_PLATFORM_STATS.deployments;
  const toolCalls = stats.toolCalls > 0 ? stats.toolCalls : FALLBACK_PLATFORM_STATS.toolCalls;
  const requests = stats.requests > 0 ? stats.requests : null;

  const metrics: MetricCard[] = [
    ...(npmTotal
      ? [
          {
            key: 'npm',
            value: npmTotal,
            label: 'npm downloads',
            detail: 'All-time installs of the NitroStack MCP SDK — @nitrostack/cli, /core, and /widgets',
            icon: <Download className="h-4 w-4" aria-hidden />,
            live: true,
            formatter: formatCompact,
          } satisfies MetricCard,
        ]
      : []),
    {
      key: 'deployments',
      value: deployments,
      label: 'NitroCloud deployments',
      detail: 'MCP servers and MCP apps deployed on NitroCloud',
      icon: <Cloud className="h-4 w-4" aria-hidden />,
      live,
      formatter: formatCompact,
    },
    ...(requests
      ? [
          {
            key: 'requests',
            value: requests,
            label: 'NitroCloud requests',
            detail: 'HTTP requests served by MCP servers hosted on NitroCloud',
            icon: <Activity className="h-4 w-4" aria-hidden />,
            live,
            formatter: formatCompact,
          } satisfies MetricCard,
        ]
      : []),
    // Commented out for now — re-enable when tool-call analytics are ready.
    // {
    //   key: 'tool-calls',
    //   value: toolCalls,
    //   label: 'NitroStack Cloud tool calls',
    //   detail: 'Authenticated tool calls executed through NitroStack Cloud',
    //   icon: <Workflow className="h-4 w-4" aria-hidden />,
    //   live,
    //   formatter: formatCompact,
    // },
    {
      key: 'community',
      value: MCP_COMMUNITY_MEMBERS,
      label: 'MCP community members',
      detail: 'Developers in the NitroStack MCP Discord community',
      icon: <MessageCircle className="h-4 w-4" aria-hidden />,
      formatter: (n) => formatCompact(n, '+'),
      href: DISCORD_URL,
    },
  ];

  const intro = requests
    ? `NitroStack is a production Model Context Protocol platform. Teams install the open-source NitroStack SDK from npm, have deployed ${formatStatForCopy(deployments)} MCP servers on NitroCloud, handled ${formatStatForCopy(requests)} requests, executed ${formatStatForCopy(toolCalls)} tool calls through NitroStack Cloud, and grown a 2,500+ member MCP community.`
    : `NitroStack is a production Model Context Protocol platform. Teams install the open-source NitroStack SDK from npm, have deployed more than ${formatStatForCopy(deployments)} MCP servers on NitroCloud, executed ${formatStatForCopy(toolCalls)} tool calls through NitroStack Cloud, and grown a 2,500+ member MCP community.`;

  return (
    <section
      id="metrics"
      className="relative w-full overflow-hidden bg-background py-20 sm:py-28"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute left-1/2 top-8 h-[520px] w-[520px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(24,124,244,0.55) 0%, rgba(5,163,253,0.15) 45%, transparent 70%)',
          }}
          animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.5, 0.35] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -left-24 top-40 h-[300px] w-[300px] rounded-full opacity-40 blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(123,97,255,0.5) 0%, transparent 70%)',
          }}
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -right-24 bottom-10 h-[300px] w-[300px] rounded-full opacity-40 blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(5,163,253,0.5) 0%, transparent 70%)',
          }}
          animate={{ x: [0, -30, 0], y: [0, 20, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)',
            backgroundSize: '32px 32px',
            maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
          }}
        />
      </div>

      <div className="relative mx-auto w-full max-w-[1200px] px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mx-auto flex w-fit items-center gap-2 rounded-full border border-foreground/10 bg-foreground/[0.03] px-3.5 py-1.5 backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04]"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#05A3FD] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#05A3FD]" />
          </span>
          <span className="font-poppins text-[11px] font-semibold uppercase tracking-[0.18em] text-[#187CF4] dark:text-[#9BD0FF]">
            NitroStack in production
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, delay: 0.05, ease: EASE }}
          className="mx-auto mt-8 max-w-3xl text-center font-poppins text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-foreground sm:text-4xl md:text-5xl"
        >
          How widely is NitroStack used?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, delay: 0.12, ease: EASE }}
          className="mx-auto mt-5 max-w-2xl text-center font-poppins text-base leading-relaxed text-foreground/60 dark:text-white/60"
        >
          {intro}
        </motion.p>

        <div
          className={`mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 ${
            metrics.length >= 5 ? 'xl:grid-cols-5' : 'xl:grid-cols-4'
          }`}
        >
          {metrics.map((metric, index) => {
            const content = (
              <>
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-foreground/10 bg-foreground/[0.04] text-[#187CF4] dark:border-white/10 dark:bg-white/[0.05] dark:text-[#9BD0FF]">
                    {metric.icon}
                  </span>
                  {metric.live ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#05A3FD]/30 bg-[#05A3FD]/10 px-2 py-0.5 font-poppins text-[10px] font-semibold uppercase tracking-[0.14em] text-[#187CF4] dark:text-[#9BD0FF]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#05A3FD]" />
                      Live
                    </span>
                  ) : null}
                </div>
                <AnimatedCounter
                  value={metric.value}
                  duration={2.2 + index * 0.15}
                  formatter={metric.formatter}
                  className="mt-6 block bg-gradient-to-b from-white via-[#9BD0FF] to-[#187CF4] bg-clip-text font-poppins text-4xl font-black leading-none tracking-[-0.04em] text-transparent sm:text-5xl dark:from-white dark:via-[#9BD0FF] dark:to-[#05A3FD]"
                />
                <p className="mt-3 font-poppins text-sm font-semibold text-foreground">
                  {metric.label}
                </p>
                <p className="mt-1.5 font-poppins text-xs leading-relaxed text-foreground/50">
                  {metric.detail}
                </p>
              </>
            );

            const className =
              'group relative h-full overflow-hidden rounded-2xl border border-foreground/10 bg-foreground/[0.03] p-6 backdrop-blur-md transition-colors hover:border-[#187CF4]/40 dark:border-white/10 dark:bg-white/[0.04]';

            return (
              <motion.div
                key={metric.key}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: 0.08 + index * 0.08, ease: EASE }}
              >
                {metric.href ? (
                  <a
                    href={metric.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${className} block`}
                  >
                    {content}
                  </a>
                ) : (
                  <div className={className}>{content}</div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
