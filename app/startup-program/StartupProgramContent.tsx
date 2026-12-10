'use client';

import React, { useState, type FormEvent } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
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
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { track, identifyWebLead } from '@/lib/posthog';

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const WHAT_YOU_GET = [
  {
    icon: Zap,
    title: 'MCP integration for one key workflow',
    description:
      'We expose one of your product\'s most-valuable capabilities as an MCP tool that any agent can call in natural language.',
  },
  {
    icon: Shield,
    title: 'Authentication & secure access',
    description:
      'Production-grade OAuth 2.1, API keys, or JWT — configured for your API. Agents get scoped access, users stay in control.',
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
    description:
      'Tell us about your product and where an AI agent would create the most value. It takes under 3 minutes.',
  },
  {
    step: '02',
    icon: Compass,
    title: 'We identify the best AI-agent use case',
    description:
      'A quick call with our team to scope the POC — one workflow, high impact, shippable in a small number of days.',
  },
  {
    step: '03',
    icon: Wand2,
    title: 'We build and demo the POC',
    description:
      'NitroStack engineers build and deploy the MCP integration, then walk you through it live with a real agent.',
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

const WHY_NITROSTACK = [
  {
    icon: Timer,
    title: 'Build faster',
    description: 'Weeks compressed into days. We do the heavy lifting.',
  },
  {
    icon: ServerCog,
    title: "Don't build MCP infrastructure yourself",
    description: 'Skip the SDK, protocol details, transport, and hosting — we own it end to end.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure authentication',
    description: 'OAuth 2.1, PKCE, API Keys, JWT rotation. Compliance-ready from day one.',
  },
  {
    icon: PlayCircle,
    title: 'Deployment and testing',
    description: 'NitroStudio for testing, NitroCloud for deployment. Both included.',
  },
  {
    icon: Rocket,
    title: 'Production-ready path after the POC',
    description: 'The POC is real code, real infra. Graduate to full production on your terms.',
  },
];

export default function StartupProgramContent() {
  return (
    <main className="relative overflow-hidden bg-background text-foreground">
      <Background />
      <Hero />
      <WhatYouGet />
      <HowItWorks />
      <WhoFor />
      <ArchitectureExample />
      <WhyNitrostack />
      <ApplicationFormSection />
      <FinalCTA />
    </main>
  );
}

function Background() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute left-1/2 top-0 h-[60vh] w-[120vw] -translate-x-1/2"
        style={{
          background:
            'radial-gradient(50% 50% at 50% 0%, rgba(24,124,244,0.22) 0%, rgba(24,124,244,0.08) 30%, transparent 70%)',
        }}
      />
      <div
        className="absolute left-1/2 top-[42%] h-[600px] w-[80vw] -translate-x-1/2 rounded-[100%] opacity-25 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at center, rgba(5,163,253,0.35) 0%, rgba(123,97,255,0.12) 40%, transparent 70%)',
        }}
      />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative px-4 pt-28 pb-14 sm:px-6 sm:pt-32 sm:pb-20 lg:pt-40 lg:pb-24">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#9BD0FF]" aria-hidden />
          <span className="font-poppins text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9BD0FF]">
            Startup Partner Program · Limited partner slots
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
          className="mt-8"
        >
          <div className="relative h-16 w-16 overflow-hidden rounded-2xl bg-black ring-1 ring-white/15 sm:h-20 sm:w-20">
            <Image src="/logo.png" alt="NitroStack" fill sizes="80px" className="object-contain p-3" />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
          className="mt-10 max-w-4xl font-poppins text-4xl font-bold leading-[1.05] tracking-[-0.035em] sm:text-5xl lg:text-6xl"
        >
          Make Your SaaS{' '}
          <span className="bg-gradient-to-r from-[#187CF4] via-[#05A3FD] to-white bg-clip-text text-transparent">
            AI-Agent Ready.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3, ease: EASE }}
          className="mt-6 max-w-2xl font-poppins text-base text-white/70 sm:text-lg"
        >
          Join NitroStack as a Startup Partner and get a production-ready MCP integration for
          one of your product workflows. We work directly with a small number of selected startups
          to build a POC that exposes their product capabilities to AI agents like{' '}
          <span className="font-semibold text-white">ChatGPT</span>,{' '}
          <span className="font-semibold text-white">Claude</span>, and other MCP-compatible clients.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.4, ease: EASE }}
          className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <a
            href="#apply"
            onClick={() =>
              track('startup_program_apply_clicked', {
                source_page: '/startup-program',
                source_section: 'hero',
              })
            }
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-poppins text-sm font-bold uppercase tracking-wider text-black transition-all hover:bg-[#187CF4] hover:text-white"
          >
            <Rocket className="h-4 w-4" />
            Apply for the Startup Partner Program
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="mt-6 font-poppins text-[11.5px] uppercase tracking-[0.18em] text-white/40"
        >
          Limited partner slots available · Free POC · No credit card
        </motion.p>
      </div>
    </section>
  );
}

function WhatYouGet() {
  return (
    <section className="relative px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="mb-10 max-w-3xl">
          <p className="font-poppins text-[11px] font-bold uppercase tracking-[0.18em] text-[#9BD0FF]">
            What you get
          </p>
          <h2 className="mt-3 font-poppins text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-foreground sm:text-4xl">
            A shippable AI-agent POC, not a slide deck.
          </h2>
          <p className="mt-3 font-poppins text-sm leading-relaxed text-white/65 sm:text-base">
            Every accepted partner walks out of the program with real infrastructure, real
            authentication, and a real demo.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5">
          {WHAT_YOU_GET.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.06, ease: EASE }}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br from-[#187CF4] to-[#05A3FD] opacity-15 blur-3xl"
              />
              <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-black/40">
                <item.icon className="h-5 w-5 text-[#9BD0FF]" aria-hidden />
              </div>
              <h3 className="relative mt-5 font-poppins text-base font-bold tracking-tight text-foreground">
                {item.title}
              </h3>
              <p className="relative mt-2 font-poppins text-sm leading-relaxed text-white/65">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="relative px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="mb-10 max-w-3xl">
          <p className="font-poppins text-[11px] font-bold uppercase tracking-[0.18em] text-[#9BD0FF]">
            How it works
          </p>
          <h2 className="mt-3 font-poppins text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-foreground sm:text-4xl">
            Three steps from application to live demo.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-5">
          {HOW_IT_WORKS.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md"
            >
              <div className="flex items-center justify-between">
                <span className="font-poppins text-3xl font-black tracking-tight text-[#05A3FD]/70 sm:text-4xl">
                  {step.step}
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-black/40">
                  <step.icon className="h-5 w-5 text-[#9BD0FF]" aria-hidden />
                </div>
              </div>
              <h3 className="mt-4 font-poppins text-base font-bold tracking-tight text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 font-poppins text-sm leading-relaxed text-white/65">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhoFor() {
  return (
    <section className="relative px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="mb-8 max-w-3xl">
          <p className="font-poppins text-[11px] font-bold uppercase tracking-[0.18em] text-[#9BD0FF]">
            Who this is for
          </p>
          <h2 className="mt-3 font-poppins text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-foreground sm:text-4xl">
            If your product has APIs, agents can drive it.
          </h2>
        </div>

        <div className="flex flex-wrap gap-3">
          {WHO_FOR.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: i * 0.05, ease: EASE }}
              className="group flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 backdrop-blur-md transition-colors hover:border-[#05A3FD]/40 hover:bg-white/[0.06]"
            >
              <item.icon className="h-4 w-4 text-[#9BD0FF]" aria-hidden />
              <span className="font-poppins text-sm font-medium text-white/80 group-hover:text-white">
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ArchitectureExample() {
  return (
    <section className="relative px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="mb-10 max-w-3xl">
          <p className="font-poppins text-[11px] font-bold uppercase tracking-[0.18em] text-[#9BD0FF]">
            The architecture
          </p>
          <h2 className="mt-3 font-poppins text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-foreground sm:text-4xl">
            Your SaaS API, wired into every agent.
          </h2>
        </div>

        {/* Flow diagram */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: EASE }}
          className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-6 backdrop-blur-md sm:p-10"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              background:
                'radial-gradient(60% 60% at 50% 0%, rgba(24,124,244,0.14) 0%, transparent 70%)',
            }}
          />
          <div className="relative grid grid-cols-1 items-stretch gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
            <FlowNode icon={Server} label="Your SaaS API" accent="from-white/10 to-white/5" />
            <FlowConnector />
            <FlowNode icon={Sparkles} label="NitroStack" accent="from-[#187CF4]/40 to-[#05A3FD]/20" />
            <FlowConnector />
            <FlowNode icon={Boxes} label="MCP" accent="from-[#05A3FD]/40 to-[#7B61FF]/20" />
            <FlowConnector />
            <FlowNode icon={Users} label="AI Agents" accent="from-[#7B61FF]/40 to-white/10" />
          </div>

          {/* Example workflows */}
          <div className="relative mt-10 border-t border-white/10 pt-8">
            <p className="font-poppins text-[11px] font-bold uppercase tracking-[0.18em] text-[#9BD0FF]">
              Example workflows we&apos;ve built
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {EXAMPLE_WORKFLOWS.map((wf) => (
                <div
                  key={wf.label}
                  className="flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3.5 py-2 backdrop-blur-md"
                >
                  <wf.icon className="h-3.5 w-3.5 text-[#9BD0FF]" aria-hidden />
                  <span className="font-mono text-xs text-white/80">{wf.label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FlowNode({
  icon: Icon,
  label,
  accent,
}: {
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  label: string;
  accent: string;
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-gradient-to-br ${accent} p-5 text-center backdrop-blur-md`}
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-black/40">
        <Icon className="h-5 w-5 text-[#9BD0FF]" aria-hidden />
      </div>
      <span className="font-poppins text-sm font-semibold text-white">{label}</span>
    </div>
  );
}

function FlowConnector() {
  return (
    <div
      aria-hidden
      className="flex items-center justify-center py-2 md:py-0"
    >
      {/* Horizontal arrow on ≥md, vertical stack indicator below */}
      <ArrowRight className="hidden h-5 w-5 text-white/40 md:block" />
      <div className="h-6 w-px bg-gradient-to-b from-white/40 to-transparent md:hidden" />
    </div>
  );
}

function WhyNitrostack() {
  return (
    <section className="relative px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="mb-10 max-w-3xl">
          <p className="font-poppins text-[11px] font-bold uppercase tracking-[0.18em] text-[#9BD0FF]">
            Why NitroStack
          </p>
          <h2 className="mt-3 font-poppins text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-foreground sm:text-4xl">
            The fastest way to reach every agent.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {WHY_NITROSTACK.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.06, ease: EASE }}
              className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-black/40">
                <item.icon className="h-5 w-5 text-[#9BD0FF]" aria-hidden />
              </div>
              <h3 className="mt-5 font-poppins text-base font-bold tracking-tight text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 font-poppins text-sm leading-relaxed text-white/65">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ApplicationFormSection() {
  return (
    <section id="apply" className="relative px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto w-full max-w-[900px]">
        <div className="mb-10 text-center">
          <p className="font-poppins text-[11px] font-bold uppercase tracking-[0.18em] text-[#9BD0FF]">
            Apply
          </p>
          <h2 className="mt-3 font-poppins text-3xl font-bold leading-tight tracking-[-0.025em] text-foreground sm:text-4xl">
            Apply to Become a Startup Partner
          </h2>
          <p className="mt-3 font-poppins text-sm text-white/65 sm:text-base">
            Tell us about your product and the workflow you&apos;d love an AI agent to handle.
            We&apos;ll get back within a few business days.
          </p>
        </div>

        <ApplicationForm />

        <p className="mt-6 text-center font-poppins text-xs text-white/45">
          We only accept a small number of partners per cohort. Sooner is better.
        </p>
      </div>
    </section>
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
      <div className="rounded-[2rem] border border-[#05A3FD]/30 bg-gradient-to-br from-[#05A3FD]/10 via-transparent to-transparent p-10 text-center backdrop-blur-md">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#05A3FD]" aria-hidden />
        <h3 className="mt-5 font-poppins text-2xl font-bold tracking-tight text-foreground">
          Application received.
        </h3>
        <p className="mt-3 font-poppins text-sm text-white/65">
          Thanks for applying. If your product is a fit for the current cohort, our team will
          reach out within a few business days to scope the POC.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 rounded-[2rem] border border-white/10 bg-[#0A0A0A]/70 p-8 backdrop-blur-md md:p-10"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id="name" label="Name *">
          <Input id="name" name="name" required placeholder="Alex Chen" className={FIELD_CLASS} />
        </Field>
        <Field id="work_email" label="Work Email *">
          <Input
            id="work_email"
            name="work_email"
            type="email"
            required
            placeholder="alex@yourcompany.com"
            className={FIELD_CLASS}
          />
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id="company" label="Company *">
          <Input id="company" name="company" required placeholder="Acme Inc." className={FIELD_CLASS} />
        </Field>
        <Field id="company_website" label="Company Website *">
          <Input
            id="company_website"
            name="company_website"
            type="url"
            required
            placeholder="https://acme.com"
            className={FIELD_CLASS}
          />
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id="role" label="Role *">
          <Input
            id="role"
            name="role"
            required
            placeholder="Founder, CTO, Head of Product…"
            className={FIELD_CLASS}
          />
        </Field>
        <Field id="has_api" label="Do you have an API? *">
          <select id="has_api" name="has_api" required defaultValue="" className={SELECT_CLASS}>
            <option value="" disabled className="bg-[#0A0A0A]">
              Select an option
            </option>
            <option value="yes_public" className="bg-[#0A0A0A]">
              Yes — public/documented
            </option>
            <option value="yes_internal" className="bg-[#0A0A0A]">
              Yes — internal only
            </option>
            <option value="partial" className="bg-[#0A0A0A]">
              Partially / in progress
            </option>
            <option value="no" className="bg-[#0A0A0A]">
              No
            </option>
          </select>
        </Field>
      </div>

      <Field id="product_description" label="What does your product do? *">
        <Textarea
          id="product_description"
          name="product_description"
          required
          placeholder="One or two sentences describing your product and the customers it serves."
          className={`${FIELD_CLASS} min-h-[110px] resize-none`}
        />
      </Field>

      <Field
        id="agent_use_case"
        label="What would you like an AI agent to do with your product? *"
      >
        <Textarea
          id="agent_use_case"
          name="agent_use_case"
          required
          placeholder="Example: 'Let a support agent search for a customer, open a ticket, and summarize their past interactions — all from Claude.'"
          className={`${FIELD_CLASS} min-h-[130px] resize-none`}
        />
      </Field>

      <Field id="linkedin" label="LinkedIn (optional)">
        <Input
          id="linkedin"
          name="linkedin"
          type="url"
          placeholder="https://linkedin.com/in/…"
          className={FIELD_CLASS}
        />
      </Field>

      <Button
        type="submit"
        className="mt-2 h-14 w-full rounded-xl bg-white text-base font-black uppercase tracking-widest text-black transition-all hover:bg-[#187CF4] hover:text-white"
      >
        Apply to Become a Startup Partner
      </Button>

      <p className="text-center font-poppins text-xs text-white/45">
        We&apos;ll keep your info private. Only the NitroStack team reviews applications.
      </p>
    </form>
  );
}

function FinalCTA() {
  return (
    <section className="relative px-4 pb-24 sm:px-6 sm:pb-28">
      <div className="mx-auto w-full max-w-[1100px]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: EASE }}
          className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#0b1226] via-[#070a14] to-[#080c1a] p-8 text-center sm:p-12"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-80"
            style={{
              background:
                'radial-gradient(80% 50% at 50% 0%, rgba(24,124,244,0.2) 0%, transparent 65%)',
            }}
          />
          <div className="relative mx-auto flex max-w-2xl flex-col items-center">
            <Rocket className="h-8 w-8 text-[#9BD0FF]" aria-hidden />
            <h3 className="mt-4 font-poppins text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Your product already has the APIs.
              <br />
              Let&apos;s make them usable by AI agents.
            </h3>
            <p className="mt-4 font-poppins text-sm text-white/60 sm:text-base">
              Limited cohorts. Real code shipped. A live demo you can share the next day.
            </p>
            <div className="mt-7">
              <a
                href="#apply"
                onClick={() =>
                  track('startup_program_apply_clicked', {
                    source_page: '/startup-program',
                    source_section: 'final_cta',
                  })
                }
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-poppins text-sm font-bold uppercase tracking-wider text-black transition-all hover:bg-[#187CF4] hover:text-white"
              >
                <Rocket className="h-4 w-4" />
                Become a NitroStack Startup Partner
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const FIELD_CLASS =
  'bg-muted/70 border-border text-foreground placeholder:text-foreground/30 h-12 rounded-xl focus-visible:ring-signal-blue';

const SELECT_CLASS =
  'flex h-12 w-full rounded-xl border border-border bg-muted/70 px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-blue';

function Field({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid w-full items-center gap-2">
      <Label htmlFor={id} className="text-sm font-bold text-foreground/60">
        {label}
      </Label>
      {children}
    </div>
  );
}
