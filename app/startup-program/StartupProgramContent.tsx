'use client';

import React, { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Boxes,
  Building2,
  CheckCircle2,
  Cloud,
  Code2,
  Compass,
  Database,
  FileCheck2,
  PlayCircle,
  Rocket,
  RefreshCw,
  Search,
  Server,
  ServerCog,
  Shield,
  ShieldCheck,
  Sparkles,
  Ticket,
  Timer,
  Users,
  Wand2,
  Zap,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { LANDING_KEYFRAMES } from '@/components/landing/keyframes';
import { SKY } from '@/components/landing/GlassOrb';
import { StartupPocVisual } from '@/components/landing/heroVisuals';
import {
  BLUE_WASHES,
  CardTitle,
  Container,
  Eyebrow,
  Heading,
  IconChip,
  Lead,
  Section,
  glowCard,
  plainCard,
  primaryBtn,
} from '@/components/landing/primitives';
import { track, identifyWebLead } from '@/lib/posthog';
import { cn } from '@/lib/utils';

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const WHAT_YOU_GET = [
  {
    icon: Zap,
    title: 'MCP integration for one key workflow',
    description:
      "We expose one of your product's most-valuable capabilities as an MCP tool that any agent can call in natural language.",
  },
  {
    icon: Shield,
    title: 'Authentication & secure access',
    description:
      'Production-grade OAuth 2.1, API keys, or JWT, configured for your API. Agents get scoped access, users stay in control.',
  },
  {
    icon: Cloud,
    title: 'Deployment through NitroStack',
    description:
      'Your MCP server is hosted on NitroStack Cloud. Auto-scaling, custom domain, TLS, observability. No DevOps on your side.',
  },
  {
    icon: PlayCircle,
    title: 'Demo-ready AI agent experience',
    description:
      'End with a live demo: ChatGPT, Claude, or any MCP client driving your product. Something you can share with customers, prospects, or investors.',
  },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    icon: FileCheck2,
    title: 'Apply',
    description: 'Tell us about your product and where an AI agent would create the most value. It takes under 3 minutes.',
  },
  {
    step: '02',
    icon: Compass,
    title: 'We identify the best AI-agent use case',
    description: 'A quick call with our team to scope the POC: one workflow, high impact, shippable in a small number of days.',
  },
  {
    step: '03',
    icon: Wand2,
    title: 'We build and demo the POC',
    description: 'NitroStack engineers build and deploy the MCP integration, then walk you through it live with a real agent.',
  },
];

const WHO_FOR = [
  { icon: Rocket, label: 'SaaS startups' },
  { icon: Code2, label: 'Products with APIs' },
  { icon: Boxes, label: 'Developer platforms' },
  { icon: Building2, label: 'B2B software' },
  { icon: Users, label: 'Companies exploring AI agents' },
];

const EXAMPLE_WORKFLOWS = [
  { icon: Search, label: 'Search customers' },
  { icon: Ticket, label: 'Create a support ticket' },
  { icon: BarChart3, label: 'Generate reports' },
  { icon: RefreshCw, label: 'Update projects' },
  { icon: Database, label: 'Query business data' },
];

const FLOW = [
  { icon: Server, label: 'Your SaaS API' },
  { icon: Sparkles, label: 'NitroStack', core: true },
  { icon: Boxes, label: 'MCP' },
  { icon: Users, label: 'AI agents' },
];

const WHY_NITROSTACK = [
  { icon: Timer, title: 'Build faster', description: 'Weeks compressed into days. We do the heavy lifting.' },
  {
    icon: ServerCog,
    title: "Don't build MCP infrastructure yourself",
    description: 'Skip the SDK, protocol details, transport, and hosting. We own it end to end.',
  },
  { icon: ShieldCheck, title: 'Secure authentication', description: 'OAuth 2.1, PKCE, API keys, JWT rotation. Compliance-ready from day one.' },
  { icon: PlayCircle, title: 'Deployment and testing', description: 'NitroStudio for testing, NitroCloud for deployment. Both included.' },
  { icon: Rocket, title: 'Production-ready path after the POC', description: 'The POC is real code, real infra. Graduate to full production on your terms.' },
];

const onApply = (section: string) => track('startup_program_apply_clicked', { source_page: '/startup-program', source_section: section });

export default function StartupProgramContent() {
  return (
    <main className="relative isolate overflow-x-clip font-poppins text-foreground">
      <style>{LANDING_KEYFRAMES}</style>
      <Hero />
      <WhatYouGet />
      <HowItWorks />
      <Architecture />
      <WhyNitrostack />
      <ApplicationFormSection />
      <FinalCTA />
    </main>
  );
}

function Hero() {
  return (
    <section className="relative w-full pb-16 pt-28 sm:pb-20 sm:pt-36">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#187CF4]/10 px-3.5 py-1 text-xs font-medium text-[#1366D6] dark:text-[#9BD0FF]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden />
              Startup Partner Program · Limited slots
            </span>
            <Heading as="h1" size="xl" className="mt-6 text-[2.3rem]! sm:text-[3rem]! md:text-[3.4rem]!">
              Make your SaaS{' '}
              <span className="whitespace-nowrap bg-gradient-to-r from-[#1366D6] to-[#05A3FD] bg-clip-text text-transparent dark:from-[#6FB2FF] dark:to-[#05A3FD]">AI-agent ready</span>
            </Heading>
            <Lead className="mt-5 max-w-[52ch]">
              Join NitroStack as a Startup Partner and get a production-ready MCP integration for one of your product workflows. We work with a small number of
              selected startups to build a POC that exposes their product to AI agents like ChatGPT, Claude, and other MCP clients.
            </Lead>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#apply" onClick={() => onApply('hero')} className={primaryBtn}>
                Apply for the program <ArrowRight className="h-4 w-4" />
              </a>
              <p className="text-sm text-muted-foreground sm:ml-3">Free POC · No credit card</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            className={cn('relative overflow-hidden rounded-2xl p-4 sm:p-8', SKY)}
          >
            <StartupPocVisual />
            <ul className="mt-4 grid grid-cols-3 gap-2 text-center sm:gap-3">
              {[
                ['1', 'workflow, scoped with you'],
                ['Days', 'not months, to a demo'],
                ['$0', 'for the POC'],
              ].map(([v, l]) => (
                <li key={l} className="rounded-xl bg-background/90 px-2 py-3 sm:px-3">
                  <span className="block text-lg font-medium text-foreground sm:text-xl">{v}</span>
                  <span className="mt-0.5 block text-[11px] leading-snug text-muted-foreground sm:text-xs">{l}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

function SectionIntro({ eyebrow, title, lead, center }: { eyebrow: string; title: React.ReactNode; lead?: string; center?: boolean }) {
  return (
    <div className={cn('max-w-2xl', center && 'mx-auto text-center')}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <Heading className="mt-3">{title}</Heading>
      {lead ? <Lead className={cn('mt-4 max-w-xl', center && 'mx-auto')}>{lead}</Lead> : null}
    </div>
  );
}

function WhatYouGet() {
  return (
    <Section id="what-you-get">
      <Container>
        <SectionIntro
          eyebrow="What you get"
          title="A shippable AI-agent POC, not a slide deck"
          lead="Every accepted partner leaves the program with real infrastructure, real authentication, and a real demo."
        />
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {WHAT_YOU_GET.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.06, ease: EASE }}
              className={cn(i === 0 ? glowCard : plainCard, 'rounded-2xl p-6 sm:p-7')}
            >
              <IconChip icon={item.icon} className="rounded-full" />
              <CardTitle className="mt-6">{item.title}</CardTitle>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function HowItWorks() {
  return (
    <Section id="how-it-works">
      <Container>
        <SectionIntro eyebrow="How it works" title="Three steps from application to live demo" />
        <ol className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {HOW_IT_WORKS.map((step, i) => (
            <motion.li
              key={step.step}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
              className={cn(plainCard, 'rounded-2xl p-6 sm:p-7')}
            >
              <div className="flex items-center justify-between">
                <span className="bg-gradient-to-r from-[#1366D6] to-[#05A3FD] bg-clip-text text-4xl font-medium tracking-tight text-transparent">{step.step}</span>
                <IconChip icon={step.icon} className="rounded-full" />
              </div>
              <CardTitle className="mt-6">{step.title}</CardTitle>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
            </motion.li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}

function Architecture() {
  return (
    <Section id="architecture">
      <Container>
        <SectionIntro eyebrow="Who this is for" title="If your product has APIs, agents can drive it" />
        <ul className="mt-8 flex flex-wrap gap-2.5">
          {WHO_FOR.map((item) => (
            <li key={item.label} className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground/85">
              <item.icon className="h-4 w-4 text-[#1366D6] dark:text-[#7FB8FF]" aria-hidden />
              {item.label}
            </li>
          ))}
        </ul>

        <div className={cn('mt-12 rounded-2xl p-5 sm:p-10', BLUE_WASHES[0])}>
          <p className="text-sm font-medium text-foreground">Your SaaS API, wired into every agent</p>
          <div className="mt-6 grid grid-cols-1 items-center gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
            {FLOW.map((n, i) => (
              <React.Fragment key={n.label}>
                <div
                  className={cn(
                    'flex items-center gap-3 rounded-xl px-4 py-4 md:flex-col md:justify-center md:py-6 md:text-center',
                    n.core ? 'bg-[#187CF4] text-white' : 'bg-white/90 text-foreground dark:bg-white/[0.07]'
                  )}
                >
                  <span className={cn('flex h-10 w-10 items-center justify-center rounded-full', n.core ? 'bg-white/15' : 'bg-[#187CF4]/10 text-[#1366D6] dark:text-[#7FB8FF]')}>
                    <n.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="text-sm font-medium">{n.label}</span>
                </div>
                {i < FLOW.length - 1 ? (
                  <span aria-hidden className="flex justify-center text-[#1366D6] dark:text-[#7FB8FF]">
                    <ArrowRight className="h-5 w-5 rotate-90 md:rotate-0" />
                  </span>
                ) : null}
              </React.Fragment>
            ))}
          </div>
          <div className="mt-8 border-t border-[#187CF4]/15 pt-6">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#1366D6] dark:text-[#7FB8FF]">Example workflows we&apos;ve built</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {EXAMPLE_WORKFLOWS.map((wf) => (
                <li key={wf.label} className="flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 text-sm text-foreground/85 dark:bg-white/[0.07]">
                  <wf.icon className="h-3.5 w-3.5 text-[#1366D6] dark:text-[#7FB8FF]" aria-hidden />
                  {wf.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}

function WhyNitrostack() {
  return (
    <Section id="why-nitrostack">
      <Container>
        <SectionIntro eyebrow="Why NitroStack" title="The fastest way to reach every agent" />
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_NITROSTACK.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.06, ease: EASE }}
              className={cn(plainCard, 'rounded-2xl p-6 sm:p-7')}
            >
              <IconChip icon={item.icon} className="rounded-full" />
              <CardTitle className="mt-6">{item.title}</CardTitle>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function ApplicationFormSection() {
  return (
    <Section id="apply">
      <Container>
        <div className="mx-auto max-w-3xl">
          <SectionIntro
            center
            eyebrow="Apply"
            title="Apply to become a Startup Partner"
            lead="Tell us about your product and the workflow you'd love an AI agent to handle. We'll get back within a few business days."
          />
          <div className="mt-10">
            <ApplicationForm />
          </div>
          <p className="mt-6 text-center text-xs text-muted-foreground">We only accept a small number of partners per cohort. Sooner is better.</p>
        </div>
      </Container>
    </Section>
  );
}

function ApplicationForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const payload: Record<string, string> = {};
    formData.forEach((value, key) => {
      if (typeof value === 'string') payload[key] = value;
    });

    const workEmail = (payload.work_email ?? '').trim().toLowerCase();
    if (workEmail) {
      identifyWebLead(workEmail, { name: payload.name?.trim() });
    }
    const productDescription = payload.product_description ?? '';
    const agentUseCase = payload.agent_use_case ?? '';
    track('startup_program_application_submitted', {
      source_page: '/startup-program',
      submitted_at: new Date().toISOString(),
      user_email: workEmail,
      has_company_website: Boolean((payload.company_website ?? '').trim()),
      role: payload.role ?? '',
      product_description_length_chars: productDescription.length,
      has_api: payload.has_api ?? '',
      agent_use_case_length_chars: agentUseCase.length,
      has_linkedin: Boolean((payload.linkedin ?? '').trim()),
    });

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className={cn(glowCard, 'rounded-2xl p-10 text-center')}>
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#1366D6] dark:text-[#7FB8FF]" aria-hidden />
        <Heading as="h3" size="md" className="mt-5">
          Application received
        </Heading>
        <p className="mt-3 text-sm text-muted-foreground">
          Thanks for applying. If your product is a fit for the current cohort, our team will reach out within a few business days to scope the POC.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={cn(plainCard, 'flex flex-col gap-5 rounded-2xl p-6 sm:p-8 md:p-10')}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id="name" label="Name *">
          <Input id="name" name="name" required placeholder="Alex Chen" className={FIELD_CLASS} />
        </Field>
        <Field id="work_email" label="Work email *">
          <Input id="work_email" name="work_email" type="email" required placeholder="alex@yourcompany.com" className={FIELD_CLASS} />
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id="company" label="Company *">
          <Input id="company" name="company" required placeholder="Acme Inc." className={FIELD_CLASS} />
        </Field>
        <Field id="company_website" label="Company website *">
          <Input id="company_website" name="company_website" type="url" required placeholder="https://acme.com" className={FIELD_CLASS} />
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id="role" label="Role *">
          <Input id="role" name="role" required placeholder="Founder, CTO, Head of Product…" className={FIELD_CLASS} />
        </Field>
        <Field id="has_api" label="Do you have an API? *">
          <select id="has_api" name="has_api" required defaultValue="" className={SELECT_CLASS}>
            <option value="" disabled>
              Select an option
            </option>
            <option value="yes_public">Yes, public and documented</option>
            <option value="yes_internal">Yes, internal only</option>
            <option value="partial">Partially / in progress</option>
            <option value="no">No</option>
          </select>
        </Field>
      </div>

      <Field id="product_description" label="What does your product do? *">
        <Textarea
          id="product_description"
          name="product_description"
          required
          placeholder="One or two sentences describing your product and the customers it serves."
          className={`${FIELD_CLASS} min-h-[110px] resize-none rounded-2xl`}
        />
      </Field>

      <Field id="agent_use_case" label="What would you like an AI agent to do with your product? *">
        <Textarea
          id="agent_use_case"
          name="agent_use_case"
          required
          placeholder="Example: 'Let a support agent search for a customer, open a ticket, and summarize their past interactions, all from Claude.'"
          className={`${FIELD_CLASS} min-h-[130px] resize-none rounded-2xl`}
        />
      </Field>

      <Field id="linkedin" label="LinkedIn (optional)">
        <Input id="linkedin" name="linkedin" type="url" placeholder="https://linkedin.com/in/…" className={FIELD_CLASS} />
      </Field>

      <button type="submit" className={cn(primaryBtn, 'mt-2 h-12 w-full')}>
        Apply to become a Startup Partner
      </button>

      <p className="text-center text-xs text-muted-foreground">We&apos;ll keep your info private. Only the NitroStack team reviews applications.</p>
    </form>
  );
}

function FinalCTA() {
  return (
    <section className="relative w-full py-16 sm:py-24">
      <Container>
        <div className={`relative overflow-hidden rounded-2xl px-4 py-14 text-center sm:px-6 sm:py-20 ${SKY}`}>
          <div className="relative mx-auto max-w-2xl rounded-2xl bg-background/95 px-6 py-10 sm:px-12 sm:py-12">
            <Heading className="mx-auto max-w-xl">Your product already has the APIs. Let&apos;s make them usable by AI agents.</Heading>
            <Lead className="mx-auto mt-4 max-w-md">Limited cohorts. Real code shipped. A live demo you can share the next day.</Lead>
            <a href="#apply" onClick={() => onApply('final_cta')} className={cn(primaryBtn, 'mt-8')}>
              Become a Startup Partner <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

const FIELD_CLASS =
  'h-12 rounded-full border-border bg-muted/60 px-4 text-foreground placeholder:text-foreground/35 focus-visible:ring-[#187CF4]';

const SELECT_CLASS =
  'flex h-12 w-full rounded-full border border-border bg-muted/60 px-4 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#187CF4]';

function Field({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div className="grid w-full items-center gap-2">
      <Label htmlFor={id} className="text-sm font-medium text-foreground/75">
        {label}
      </Label>
      {children}
    </div>
  );
}
