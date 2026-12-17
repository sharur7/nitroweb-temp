'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { ChatPanel, CloudPanel, CodePanel, StudioPanel } from './panels';
import { ArrowLink, Container, Eyebrow, Heading, Lead, Section, panel } from './primitives';

const STEPS = [
  {
    key: 'sdk',
    step: '01',
    name: 'Build with the SDK',
    body: 'Open-source TypeScript and Python SDKs. Declarative tools with Zod or Pydantic, JWT / OAuth 2.1 / API-key auth, caching, rate limiting, and health checks built in.',
    href: '/sdk',
    link: 'Explore the SDK',
    visual: <CodePanel />,
  },
  {
    key: 'studio',
    step: '02',
    name: 'Test & observe in Studio',
    body: 'A desktop IDE for MCP. Run tools from forms, chat with your server, and trace every call on Ops Canvas. Turn a Swagger or Postman file into a server.',
    href: '/studio',
    link: 'Explore Studio',
    visual: <StudioPanel />,
  },
  {
    key: 'cloud',
    step: '03',
    name: 'Deploy & scale on Cloud',
    body: 'Push from GitHub and go live in seconds. Sub-2s boots, scale to zero, instant rollback, encrypted secrets, custom domains with TLS.',
    href: '/cloud',
    link: 'Explore Cloud',
    visual: <CloudPanel />,
  },
  {
    key: 'chat',
    step: '04',
    name: 'Ship to customers with Chat',
    body: 'A white-label AI chat client for your MCP servers. Your brand, your tools, streaming answers, and OpenAI or Gemini behind it.',
    href: '/nitrochat',
    link: 'Explore Chat',
    visual: <ChatPanel />,
  },
];

const DURATION = 7000;

/** Build → Test → Deploy → Ship: a selectable list with the live product visual beside it. */
export default function Platform() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (paused || reduce) return;
    const id = setTimeout(() => setActive((i) => (i + 1) % STEPS.length), DURATION);
    return () => clearTimeout(id);
  }, [active, paused, reduce]);

  const current = STEPS[active];

  return (
    <Section id="platform">
      <Container>
        {/* Text on the right, the live visual on the left (alternates with the rows above). */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_0.42fr] lg:gap-0">
          <div className="lg:order-2 lg:border-l lg:border-border lg:pl-10">
            <Eyebrow>The platform</Eyebrow>
            <Heading className="mt-3">From internal API to production MCP</Heading>
            <Lead className="mt-4 max-w-sm">Four products, one workflow. Each step hands off cleanly to the next.</Lead>

            <ol className="mt-8 border-t border-border" onMouseLeave={() => setPaused(false)}>
              {STEPS.map((s, i) => {
                const on = i === active;
                return (
                  <li key={s.key} className="relative border-b border-border">
                    <button
                      type="button"
                      onClick={() => {
                        setActive(i);
                        setPaused(true);
                      }}
                      className="flex w-full cursor-pointer items-baseline gap-3 py-4 text-left"
                    >
                      <span className={cn('text-xs font-medium tabular-nums', on ? 'text-[#1366D6] dark:text-[#7FB8FF]' : 'text-muted-foreground')}>{s.step}</span>
                      <span className={cn('text-[15px] transition-colors', on ? 'text-foreground' : 'text-muted-foreground hover:text-foreground')}>
                        {s.name}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {on ? (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <p className="pb-3 pl-8 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                          <ArrowLink href={s.href} className="mb-4 ml-8">{s.link}</ArrowLink>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                    {on ? (
                      <span className="absolute -bottom-px left-0 h-px w-full overflow-hidden">
                        <motion.span
                          key={`${s.key}-${paused}`}
                          className="block h-full bg-[#187CF4]"
                          initial={{ width: paused || reduce ? '100%' : '0%' }}
                          animate={{ width: '100%' }}
                          transition={{ duration: paused || reduce ? 0 : DURATION / 1000, ease: 'linear' }}
                        />
                      </span>
                    ) : null}
                  </li>
                );
              })}
            </ol>
          </div>

          <div className={cn(panel, 'rounded-2xl p-3 sm:p-8 lg:order-1 lg:mr-10')}>
            <div className="relative overflow-hidden rounded-xl border border-border bg-white shadow-[0_30px_70px_-40px_rgba(19,102,214,0.55)] dark:bg-card dark:shadow-[0_30px_70px_-40px_rgba(0,0,0,0.9)]">
              <div className="flex items-center justify-between border-b border-border bg-[#187CF4]/[0.03] px-4 py-2.5">
                <span className="flex items-center gap-3">
                  <span className="hidden items-center gap-1.5 sm:flex">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]/80" />
                  </span>
                  <span className="text-xs text-foreground/75">{current.name}</span>
                </span>
                <span className="text-[11px] tabular-nums text-muted-foreground">{current.step} / 04</span>
              </div>
              <div className="relative h-[420px] overflow-hidden sm:h-[480px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.key}
                    initial={{ opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.985 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0"
                  >
                    {current.visual}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
