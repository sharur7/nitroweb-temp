'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, Copy, type LucideIcon } from 'lucide-react';
import PageShell from '@/components/PageShell';
import { LANDING_KEYFRAMES } from '@/components/landing/keyframes';
import { GlassOrb, SKY } from '@/components/landing/GlassOrb';
import { ProductArt, type ArtKind } from '@/components/landing/ProductArt';
import { ScrollFillText, ScrollToneSection } from '@/components/landing/ScrollTone';
import {
  ArrowLink,
  CardTitle,
  Container,
  Eyebrow,
  Heading,
  IconChip,
  Lead,
  Section,
  SmartLink,
  ghostBtn,
  glowCard,
  plainCard,
  primaryBtn,
} from '@/components/landing/primitives';
import { track } from '@/lib/posthog';
import { cn } from '@/lib/utils';

/* ───────────────────────── types ───────────────────────── */

export type ProductKey = 'sdk' | 'studio' | 'cloud' | 'chat';

export type ProductFeature = {
  icon: LucideIcon;
  title: string;
  body: string;
  /** Columns out of 6 on large screens. */
  span?: 2 | 3 | 4;
  /** Optional small visual shown under the text. */
  visual?: React.ReactNode;
  highlight?: boolean;
};

export type ProductStep = {
  title: string;
  body: string;
  file: string;
  code: string;
};

export type ProductPageData = {
  key: ProductKey;
  name: string;
  icon: LucideIcon;
  title: React.ReactNode;
  lead: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  /** One command shown under the CTAs, with a copy button. */
  command?: string;
  heroVisual: React.ReactNode;
  heroLabel: string;
  stats: { value: string; label: string }[];
  statement: string;
  featuresTitle: React.ReactNode;
  featuresLead: string;
  features: ProductFeature[];
  stepsTitle: React.ReactNode;
  steps: ProductStep[];
  enterpriseTitle: React.ReactNode;
  enterpriseLead: string;
  enterprisePoints: string[];
  faq: { q: string; a: string }[];
  cta: { title: string; body: string };
  docsHref: string;
};

/* ───────────────────────── small pieces ───────────────────────── */

function CommandChip({ command, source }: { command: string; source: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(command).catch(() => {});
        setCopied(true);
        track('activation_command_copied', { source_page: source, command });
        setTimeout(() => setCopied(false), 1600);
      }}
      className="group mt-6 inline-flex max-w-full items-center gap-3 rounded-md border border-border bg-card py-1.5 pl-4 pr-1.5 font-mono text-[13px] text-foreground/80 transition-colors hover:bg-[#187CF4]/10 dark:bg-white/[0.05]"
    >
      <span className="text-[#1366D6]">$</span>
      <span className="truncate">{command}</span>
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-muted-foreground group-hover:text-[#1366D6] dark:bg-white/10">
        {copied ? <Check className="h-3.5 w-3.5 text-[#1366D6]" /> : <Copy className="h-3.5 w-3.5" />}
      </span>
    </button>
  );
}

function WindowFrame({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('relative', className)}>
      <div className="relative overflow-hidden rounded-lg border border-border bg-white dark:bg-card">
        <div className="flex items-center gap-3 border-b border-border bg-foreground/[0.02] px-4 py-2.5">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
          </span>
          <span className="text-xs text-foreground/70">{label}</span>
        </div>
        <div className="relative h-[400px] overflow-hidden sm:h-[440px]">{children}</div>
      </div>
    </div>
  );
}

/** Very small highlighter: comments, strings, decorators and a few keywords. */
function CodeLines({ code }: { code: string }) {
  const KEYWORDS = /\b(import|from|export|class|async|await|return|const|new|def|self|type|interface|true|false|None|True|False)\b/g;
  return (
    <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-[1.75] text-[#C9D4E5]">
      {code.split('\n').map((line, i) => {
        const trimmed = line.trimStart();
        if (trimmed.startsWith('#') || trimmed.startsWith('//')) {
          return (
            <div key={i} className="text-[#6B7A90]">
              {line || ' '}
            </div>
          );
        }
        if (trimmed.startsWith('$')) {
          return (
            <div key={i}>
              <span className="text-[#5AA9FF]">$</span>
              <span className="text-white">{line.replace(/^\s*\$/, '')}</span>
            </div>
          );
        }
        const parts = line.split(/('[^']*'|"[^"]*"|`[^`]*`|@\w+)/g);
        return (
          <div key={i}>
            {parts.map((part, j) => {
              if (/^['"`]/.test(part)) return <span key={j} className="text-[#9FE3B5]">{part}</span>;
              if (part.startsWith('@')) return <span key={j} className="text-[#FFB86B]">{part}</span>;
              const html = part.split(KEYWORDS).map((t, k) =>
                k % 2 === 1 ? (
                  <span key={k} className="text-[#8FB8FF]">
                    {t}
                  </span>
                ) : (
                  <React.Fragment key={k}>{t}</React.Fragment>
                )
              );
              return <React.Fragment key={j}>{html}</React.Fragment>;
            })}
            {line === '' ? ' ' : null}
          </div>
        );
      })}
    </pre>
  );
}

const PRODUCTS: Record<ProductKey, { name: string; href: string; line: string; art: ArtKind }> = {
  sdk: { name: 'SDK', href: '/sdk', line: 'Open-source framework for typed MCP servers in TypeScript and Python.', art: 'sdk' },
  studio: { name: 'Studio', href: '/studio', line: 'Desktop IDE to run, chat with, and trace your MCP server.', art: 'studio' },
  cloud: { name: 'Cloud', href: '/cloud', line: 'Managed hosting with push to deploy, autoscaling, and rollback.', art: 'cloud' },
  chat: { name: 'Chat', href: '/nitrochat', line: 'White-label AI chat that puts your MCP tools in front of customers.', art: 'chat' },
};

/* ───────────────────────── sections ───────────────────────── */

function Hero({ d }: { d: ProductPageData }) {
  const Icon = d.icon;
  const source = PRODUCTS[d.key].href;
  return (
    <section className="relative w-full pb-16 pt-32 sm:pb-24 sm:pt-40">
      <GlassOrb top="-80px" width={2400} />
      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="inline-flex items-center gap-2 text-sm font-medium text-foreground">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#187CF4] text-white">
                <Icon className="h-3.5 w-3.5" />
              </span>
              NitroStack {d.name}
            </p>
            <Heading as="h1" size="xl" className="mt-6 text-[2.4rem]! sm:text-[3rem]! md:text-[3.4rem]!">
              {d.title}
            </Heading>
            <Lead className="mt-5 max-w-[46ch]">{d.lead}</Lead>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <SmartLink
                href={d.primary.href}
                onClick={() => track('core_product_cta_clicked', { source_page: source, source_section: 'hero', cta_label: d.primary.label })}
                className={primaryBtn}
              >
                {d.primary.label}
              </SmartLink>
              <SmartLink href={d.secondary.href} className={ghostBtn}>
                {d.secondary.label}
              </SmartLink>
            </div>
            {d.command ? <CommandChip command={d.command} source={source} /> : null}
          </div>
          <WindowFrame label={d.heroLabel}>{d.heroVisual}</WindowFrame>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-y-8 border-t border-border pt-8 sm:mt-20 lg:grid-cols-4">
          {d.stats.map((s) => (
            <div key={s.label} className="pr-6">
              <dt className="font-poppins text-[1.9rem] font-normal leading-none tracking-[-0.03em] text-foreground">{s.value}</dt>
              <dd className="mt-2 text-sm text-muted-foreground">{s.label}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

function Statement({ text }: { text: string }) {
  return (
    <ScrollToneSection>
      <Container>
        <p className="max-w-4xl font-poppins text-[1.8rem] font-normal leading-[1.25] tracking-[-0.03em] text-foreground sm:text-[2.5rem]">
          <ScrollFillText text={text} />
        </p>
      </Container>
    </ScrollToneSection>
  );
}

function Features({ d }: { d: ProductPageData }) {
  const spans = { 2: 'lg:col-span-2', 3: 'lg:col-span-3', 4: 'lg:col-span-4' } as const;
  return (
    <Section id="features">
      <Container>
        <div className="max-w-2xl">
          <Eyebrow>What you get</Eyebrow>
          <Heading className="mt-3">{d.featuresTitle}</Heading>
          <Lead className="mt-4 max-w-xl">{d.featuresLead}</Lead>
        </div>
        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {d.features.map((f, i) => (
            <motion.li
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.06 }}
              className={cn('flex flex-col p-6 sm:p-7', f.highlight ? glowCard : plainCard, spans[f.span ?? 2], f.span === 4 || f.span === 3 ? 'sm:col-span-2' : '')}
            >
              <IconChip icon={f.icon} />
              <CardTitle className="mt-8">{f.title}</CardTitle>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
              {f.visual ? <div className="mt-6 flex-1">{f.visual}</div> : null}
            </motion.li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

function Steps({ d }: { d: ProductPageData }) {
  const [active, setActive] = useState(0);
  const step = d.steps[active];
  return (
    <Section id="how-it-works">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <Eyebrow>How it works</Eyebrow>
            <Heading className="mt-3">{d.stepsTitle}</Heading>
            <ol className="mt-8 border-t border-border">
              {d.steps.map((s, i) => {
                const on = i === active;
                return (
                  <li key={s.title} className="relative border-b border-border">
                    <button type="button" onClick={() => setActive(i)} className="flex w-full cursor-pointer items-baseline gap-3 py-4 text-left">
                      <span className={cn('font-mono text-xs', on ? 'text-[#1366D6]' : 'text-muted-foreground')}>0{i + 1}</span>
                      <span className={cn('text-[15px] transition-colors', on ? 'text-foreground' : 'text-muted-foreground hover:text-foreground')}>{s.title}</span>
                    </button>
                    <AnimatePresence initial={false}>
                      {on ? (
                        <motion.p
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden pb-4 pl-8 text-sm leading-relaxed text-muted-foreground"
                        >
                          {s.body}
                        </motion.p>
                      ) : null}
                    </AnimatePresence>
                    {on ? <span className="absolute -bottom-px left-0 h-px w-full bg-[#187CF4]" /> : null}
                  </li>
                );
              })}
            </ol>
            <ArrowLink href={d.docsHref} className="mt-6">
              Read the {d.name} docs
            </ArrowLink>
          </div>

          <div className="relative self-start">
            <div className="relative overflow-hidden rounded-lg bg-[var(--l-code)]">
              <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-2.5">
                <span className="font-mono text-xs text-white/70">{step.file}</span>
                <span className="font-mono text-[11px] text-white/40">
                  0{active + 1} / 0{d.steps.length}
                </span>
              </div>
              <div className="min-h-[260px]">
                <AnimatePresence mode="wait">
                  <motion.div key={active} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                    <CodeLines code={step.code} />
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

function Enterprise({ d }: { d: ProductPageData }) {
  return (
    <Section id="enterprise">
      <Container>
        <div className={cn(glowCard, 'grid grid-cols-1 gap-10 p-7 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:p-14')}>
          <div>
            <Eyebrow>Built for production</Eyebrow>
            <Heading size="md" className="mt-3">
              {d.enterpriseTitle}
            </Heading>
            <Lead className="mt-4">{d.enterpriseLead}</Lead>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <SmartLink href="/contact" className={primaryBtn}>
                Talk to our team
              </SmartLink>
              <SmartLink href="/cloud/pricing" className={ghostBtn}>
                See pricing
              </SmartLink>
            </div>
          </div>
          <ul className="grid grid-cols-1 content-center gap-x-8 gap-y-4 sm:grid-cols-2">
            {d.enterprisePoints.map((p) => (
              <li key={p} className="flex items-start gap-3 text-[15px] text-foreground/85">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#187CF4]/12 text-[#1366D6] dark:text-[#7FB8FF]">
                  <Check className="h-3 w-3" />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}

function Platform({ current }: { current: ProductKey }) {
  const others = (Object.keys(PRODUCTS) as ProductKey[]).filter((k) => k !== current);
  return (
    <Section id="platform">
      <Container>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <Eyebrow>One platform</Eyebrow>
            <Heading className="mt-3">Works with the rest of NitroStack</Heading>
          </div>
          <ArrowLink href="/#platform">See the full workflow</ArrowLink>
        </div>
        <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {others.map((k) => {
            const p = PRODUCTS[k];
            return (
              <li key={k}>
                <SmartLink href={p.href} className={cn(plainCard, 'group flex h-full flex-col p-3 transition-colors hover:border-[#187CF4]/40')}>
                  <span className="block aspect-[5/3] overflow-hidden rounded-md">
                    <ProductArt kind={p.art} />
                  </span>
                  <span className="flex items-center justify-between px-3 pt-4">
                    <CardTitle>{p.name}</CardTitle>
                    <span className="text-sm text-[#1366D6] transition-transform group-hover:translate-x-0.5">→</span>
                  </span>
                  <span className="px-3 pb-3 pt-1 text-sm leading-relaxed text-muted-foreground">{p.line}</span>
                </SmartLink>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}

function Faq({ d }: { d: ProductPageData }) {
  return (
    <Section id="faq">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>FAQ</Eyebrow>
            <Heading className="mt-3">Questions about {d.name}</Heading>
            <p className="mt-6 text-sm text-muted-foreground">
              Still stuck?{' '}
              <a href="https://docs.nitrostack.ai/docs/support" target="_blank" rel="noopener noreferrer" className="text-[#1366D6] hover:underline">
                Get support
              </a>{' '}
              or{' '}
              <a href="https://discord.gg/QkYesRzU4r" target="_blank" rel="noopener noreferrer" className="text-[#1366D6] hover:underline">
                ask on Discord
              </a>
              .
            </p>
          </div>
          <div className="border-t border-border">
            {d.faq.map((f, i) => (
              <details key={f.q} open={i === 0} className="group border-b border-border py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] text-foreground [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180 group-open:text-[#1366D6]" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: d.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
          }),
        }}
      />
    </Section>
  );
}

function Cta({ d }: { d: ProductPageData }) {
  return (
    <section className="relative w-full py-20 sm:py-28">
      <Container>
        <div className={`relative overflow-hidden rounded-lg px-4 py-16 text-center sm:px-6 sm:py-24 ${SKY}`}>
          <div className="relative mx-auto max-w-2xl rounded-md bg-background/95 px-6 py-12 sm:px-12">
            <Heading className="mx-auto max-w-2xl">{d.cta.title}</Heading>
            <Lead className="mx-auto mt-4 max-w-md">{d.cta.body}</Lead>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <SmartLink href={d.primary.href} className={primaryBtn}>
                {d.primary.label}
              </SmartLink>
              <SmartLink href={d.docsHref} className={ghostBtn}>
                Read the docs
              </SmartLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ───────────────────────── page ───────────────────────── */

/**
 * Shared layout for the SDK, Studio, Cloud and Chat pages, in the landing
 * page's style. `children` slot in after "How it works" for anything the
 * product needs on its own (downloads, pricing, a live demo).
 */
export default function ProductPage({ data, children, afterFeatures }: { data: ProductPageData; children?: React.ReactNode; afterFeatures?: React.ReactNode }) {
  return (
    <PageShell navVariant="enterprise" footerVariant="landing">
      <style>{LANDING_KEYFRAMES}</style>
      <main className="relative isolate overflow-x-clip font-poppins">
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 w-full max-w-[1140px] -translate-x-1/2 border-x border-border" />
        <Hero d={data} />
        <Statement text={data.statement} />
        <Features d={data} />
        {afterFeatures}
        <Steps d={data} />
        {children}
        <Enterprise d={data} />
        <Platform current={data.key} />
        <Faq d={data} />
        <Cta d={data} />
      </main>
    </PageShell>
  );
}
