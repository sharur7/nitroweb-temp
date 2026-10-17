'use client';

import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { Activity, Cloud, Download, MessageCircle } from 'lucide-react';
import { type NpmDownloadsSummary } from '@/lib/npm-downloads';
import {
  formatStatForCopy,
  resolvePlatformStats,
  type PlatformStats,
} from '@/lib/platform-stats';

interface NpmDownloadsShowcaseProps {
  initial: NpmDownloadsSummary | null;
  platformStats?: PlatformStats | null;
}

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const MCP_COMMUNITY_MEMBERS = 2_500;
const DISCORD_URL = 'https://discord.gg/QkYesRzU4r';

// Explicit locale keeps SSR and client output identical regardless of machine/browser locale.
const NUMBER_LOCALE = 'en-US';
const defaultFormatter = (n: number): string => Math.round(n).toLocaleString(NUMBER_LOCALE);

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
  return `${Math.round(n).toLocaleString(NUMBER_LOCALE)}${suffix}`;
}

/**
 * Animated integer counter — springs from 0 to `value` when scrolled into view.
 * Uses 0px horizontal margins in useInView to avoid mobile viewport clipping.
 */
function AnimatedCounter({
  value,
  duration = 2.0,
  className,
  formatter,
}: {
  value: number;
  duration?: number;
  className?: string;
  formatter?: (n: number) => string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -20px 0px', amount: 0.1 });
  const formatterRef = useRef(formatter ?? defaultFormatter);
  formatterRef.current = formatter ?? defaultFormatter;

  const [display, setDisplay] = useState(() => (formatter ?? defaultFormatter)(reduce ? value : 0));

  useEffect(() => {
    if (reduce) {
      setDisplay(formatterRef.current(value));
      return;
    }
    if (!inView) return;
    if (value <= 0) {
      setDisplay(formatterRef.current(0));
      return;
    }
    const controls = animate(0, value, {
      duration,
      ease: EASE,
      onUpdate: (latest) => setDisplay(formatterRef.current(latest)),
      onComplete: () => setDisplay(formatterRef.current(value)),
    });
    return () => controls.stop();
  }, [inView, value, duration, reduce]);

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
  const { deployments, requests, toolCalls } = resolvePlatformStats(platformStats);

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

  // Column count follows the number of metrics so the row always fills the container.
  const gridCols =
    metrics.length >= 5
      ? 'sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5'
      : metrics.length === 4
        ? 'sm:grid-cols-2 lg:grid-cols-4'
        : metrics.length === 3
          ? 'sm:grid-cols-2 lg:grid-cols-3'
          : 'sm:grid-cols-2';

  return (
    <section
      id="metrics"
      className="relative w-full bg-background py-16 sm:py-24 border-t border-border/40"
    >
      <div className="relative mx-auto w-full max-w-[1200px] px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -40px 0px', amount: 0.1 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-foreground/[0.03] px-3.5 py-1.5 backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#05A3FD]" aria-hidden />
            <span className="font-poppins text-[11px] font-semibold uppercase tracking-[0.16em] text-[#187CF4] dark:text-[#9BD0FF]">
              NitroStack in production
            </span>
          </div>

          <h2 className="mt-5 font-poppins text-3xl font-bold leading-tight tracking-[-0.03em] text-foreground sm:text-4xl">
            How widely is NitroStack used?
          </h2>

          <p className="mx-auto mt-4 max-w-[60ch] font-poppins text-sm leading-relaxed text-foreground/60 sm:text-base dark:text-white/60">
            {intro}
          </p>
        </motion.div>

        <div className={`mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:gap-5 ${gridCols}`}>
          {metrics.map((metric, index) => {
            const isLink = Boolean(metric.href);
            const isOddLast = metrics.length % 2 === 1 && index === metrics.length - 1;
            const content = (
              <>
                <div className="flex items-start justify-between gap-4">
                  <AnimatedCounter
                    value={metric.value}
                    duration={2.2 + index * 0.15}
                    formatter={metric.formatter}
                    className="block font-poppins text-4xl font-bold leading-none tracking-[-0.03em] text-foreground tabular-nums sm:text-[2.75rem]"
                  />
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-foreground/10 bg-foreground/[0.04] text-[#187CF4] dark:border-white/10 dark:bg-white/[0.05] dark:text-[#9BD0FF]">
                    {metric.icon}
                  </span>
                </div>
                <div className="mt-6 border-t border-foreground/10 pt-4 dark:border-white/10">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <p className="font-poppins text-sm font-semibold text-foreground">
                      {metric.label}
                    </p>
                    {metric.live ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#05A3FD]/30 bg-[#05A3FD]/10 px-2 py-0.5 font-poppins text-[10px] font-semibold uppercase tracking-[0.14em] text-[#187CF4] dark:text-[#9BD0FF]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#05A3FD]" aria-hidden />
                        Live
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1.5 font-poppins text-xs leading-relaxed text-foreground/60 dark:text-white/60">
                    {metric.detail}
                  </p>
                </div>
              </>
            );

            const className = `group relative flex h-full flex-col rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-5 backdrop-blur-md transition-all duration-300 sm:p-6 dark:border-white/10 dark:bg-white/[0.02] ${
              isLink
                ? 'hover:-translate-y-1 hover:border-[#187CF4]/40 hover:bg-foreground/[0.04] dark:hover:border-[#05A3FD]/40 dark:hover:bg-white/[0.05]'
                : ''
            }`;

            return (
              <motion.div
                key={metric.key}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -30px 0px', amount: 0.1 }}
                transition={{ duration: 0.5, delay: 0.08 + index * 0.08, ease: EASE }}
                className={isOddLast ? 'sm:col-span-2 lg:col-span-1' : undefined}
              >
                {metric.href ? (
                  <a
                    href={metric.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={className}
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
