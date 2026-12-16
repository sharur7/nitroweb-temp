'use client';

import React, { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';
import { type NpmDownloadsSummary } from '@/lib/npm-downloads';
import { resolvePlatformStats, type PlatformStats } from '@/lib/platform-stats';
import { Container, Intro, Section } from './primitives';

const DISCORD_URL = 'https://discord.gg/QkYesRzU4r';

function compact(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n >= 10_000_000 ? 0 : 1).replace(/\.0$/, '')}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(n >= 10_000 ? 0 : 1).replace(/\.0$/, '')}K`;
  return String(Math.round(n));
}

function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? value : 0);
  useEffect(() => {
    if (reduce) return setN(value);
    if (!inView) return;
    const c = animate(0, value, { duration: 1.8, ease: [0.16, 1, 0.3, 1], onUpdate: setN });
    return () => c.stop();
  }, [inView, value, reduce]);
  return (
    <span ref={ref} className="tabular-nums">
      {compact(n)}
      {suffix}
    </span>
  );
}

/** Proof of production use: npm installs, deployments, requests, community. */
export default function ScaleStats({ npm, platformStats }: { npm: NpmDownloadsSummary | null; platformStats?: PlatformStats | null }) {
  const { deployments, requests } = resolvePlatformStats(platformStats);
  const stats = [
    ...(npm && npm.total > 0 ? [{ label: 'SDK installs from npm', value: npm.total, suffix: '' }] : []),
    { label: 'Deployments on NitroCloud', value: deployments, suffix: '+' },
    { label: 'Requests served', value: requests, suffix: '+' },
    { label: 'MCP community members', value: 2500, suffix: '+', href: DISCORD_URL },
  ];

  return (
    <Section id="metrics">
      <Container>
        <Intro title="Built to scale. Already in production." lead="Real installs, real deployments, real traffic." />
        <div className={`mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-foreground/10 ${stats.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
          {stats.map((s) => {
            const body = (
              <>
                <div className="font-poppins text-[2.4rem] font-normal tracking-[-0.04em] text-foreground sm:text-[3rem]">
                  <Counter value={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-2 text-sm text-muted-foreground">{s.label}</div>
              </>
            );
            return 'href' in s && s.href ? (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="bg-white px-6 py-8 transition-colors hover:bg-[#187CF4]/[0.04] sm:px-8 sm:py-10 dark:bg-card">
                {body}
              </a>
            ) : (
              <div key={s.label} className="bg-white px-6 py-8 sm:px-8 sm:py-10 dark:bg-card">
                {body}
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
