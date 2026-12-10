'use client';

import React, { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import { YouTubeEmbed } from '@/components/YouTubeEmbed';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  FREE_POC_SUBMITTED_KEY,
  MarketingApiError,
  submitFreePocApplication,
  type HasMcpServer,
} from '@/lib/marketing-api';
import { track, identifyWebLead } from '@/lib/posthog';

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const FIELD_CLASS =
  'bg-muted/70 border-border text-foreground placeholder:text-foreground/30 h-12 rounded-xl focus-visible:ring-signal-blue';

const SELECT_CLASS =
  'flex h-12 w-full rounded-xl border border-border bg-muted/70 px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-blue';

export default function FreePocsContent() {
  return (
    <main className="relative overflow-hidden bg-background text-foreground">
      <Background />
      <section className="relative px-4 pt-28 pb-20 sm:px-6 sm:pt-32 lg:pt-40 lg:pb-28">
        <div className="mx-auto grid w-full max-w-[1200px] items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(32rem,40rem)] lg:gap-12">
          <HeroCopy />
          <ApplicationForm />
          <Offerings />
        </div>
      </section>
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
    </div>
  );
}

function HeroCopy() {
  return (
    <div className="max-w-xl">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 backdrop-blur-md"
      >
        <Sparkles className="h-3.5 w-3.5 text-[#9BD0FF]" aria-hidden />
        <span className="font-poppins text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9BD0FF]">
          Free MCP POC
        </span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
        className="mt-8 font-poppins text-4xl font-bold leading-[1.05] tracking-[-0.035em] sm:text-5xl"
      >
        Get a free MCP proof of concept
        <span className="bg-gradient-to-r from-[#187CF4] via-[#05A3FD] to-white bg-clip-text text-transparent">
          {' '}
          for your product.
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.2, ease: EASE }}
        className="mt-5 font-poppins text-base leading-relaxed text-white/70 sm:text-lg"
      >
        Tell us who you are and whether you already have an MCP server. We&apos;ll
        follow up with a scoped POC that lets agents like ChatGPT and Claude drive
        your product.
      </motion.p>
    </div>
  );
}

const OFFERINGS = [
  "We'll audit your SaaS and find the best AI-agent use cases.",
  "We'll turn your existing APIs into a working MCP server.",
  "We'll show you exactly how AI agents can use your product.",
  'You get the complete POC free — no commitment, no credit card.',
];

function Offerings() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.25, ease: EASE }}
      className="max-w-xl"
    >
      <h2 className="font-poppins text-lg font-semibold text-foreground sm:text-xl">
        Our offerings are clear
      </h2>
      <ol className="mt-5 space-y-3">
        {OFFERINGS.map((item, index) => (
          <li key={item} className="flex gap-3">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#187CF4]/30 bg-[#187CF4]/10 text-[11px] font-bold text-[#9BD0FF]">
              {index + 1}
            </span>
            <p className="font-poppins text-sm leading-relaxed text-white/75 sm:text-base">
              {item}
            </p>
          </li>
        ))}
      </ol>
      <p className="mt-6 flex gap-3 font-poppins text-sm leading-relaxed text-white/70 sm:text-base">
        <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#05A3FD]" aria-hidden />
        One thing we would need in return is your genuine feedback on NitroStack.
      </p>
    </motion.div>
  );
}

function ApplicationForm() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const name = String(formData.get('name') ?? '').trim();
    const companyName = String(formData.get('companyName') ?? '').trim();
    const companyWebsite = String(formData.get('companyWebsite') ?? '').trim();
    const hasMcpServer = String(formData.get('hasMcpServer') ?? '') as HasMcpServer;
    const email = String(formData.get('email') ?? '').trim();
    try {
      await submitFreePocApplication({
        name,
        companyName,
        companyWebsite,
        hasMcpServer,
        email,
      });
      const emailNorm = email.trim().toLowerCase();
      if (emailNorm) {
        identifyWebLead(emailNorm, { name: name || undefined });
      }
      track('free_poc_application_submitted', {
        source_page: '/free-pocs',
        submitted_at: new Date().toISOString(),
        user_email: emailNorm,
        has_company_name: Boolean(companyName.trim()),
        has_company_website: Boolean(companyWebsite.trim()),
        has_mcp_server: hasMcpServer,
      });
      sessionStorage.setItem(FREE_POC_SUBMITTED_KEY, '1');
      router.push('/free-pocs/thanks');
    } catch (err) {
      const message =
        err instanceof MarketingApiError
          ? err.message
          : 'Something went wrong. Please try again.';
      setError(message);
      setSubmitting(false);
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.15, ease: EASE }}
      onSubmit={handleSubmit}
      className="flex flex-col gap-6 rounded-[2rem] border border-white/10 bg-[#0A0A0A]/70 p-6 backdrop-blur-md sm:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:flex-row lg:items-start lg:gap-8 lg:p-8"
    >
      <div className="mx-auto w-[200px] shrink-0 sm:w-[220px] lg:mx-0">
        <YouTubeEmbed
          url="https://youtube.com/shorts/6Z11H5bZSxg"
          caption="Get a free NitroStack MCP app POC"
          portrait
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-5">
        <Field id="name" label="Your name">
          <Input
            id="name"
            name="name"
            required
            autoComplete="name"
            placeholder="Alex Chen"
            className={FIELD_CLASS}
          />
        </Field>

        <Field id="companyName" label="Company or product name">
          <Input
            id="companyName"
            name="companyName"
            required
            autoComplete="organization"
            placeholder="Acme Inc."
            className={FIELD_CLASS}
          />
        </Field>

        <Field id="companyWebsite" label="Company website">
          <Input
            id="companyWebsite"
            name="companyWebsite"
            type="text"
            inputMode="url"
            required
            autoComplete="url"
            placeholder="https://acme.com"
            className={FIELD_CLASS}
          />
        </Field>

        <Field id="hasMcpServer" label="Do you have an MCP server?">
          <select
            id="hasMcpServer"
            name="hasMcpServer"
            required
            defaultValue=""
            className={SELECT_CLASS}
          >
            <option value="" disabled className="bg-[#0A0A0A]">
              Select an option
            </option>
            <option value="yes" className="bg-[#0A0A0A]">
              Yes
            </option>
            <option value="no" className="bg-[#0A0A0A]">
              No
            </option>
            <option value="not_sure" className="bg-[#0A0A0A]">
              Not sure
            </option>
          </select>
        </Field>

        <Field id="email" label="Email">
          <Input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="alex@acme.com"
            className={FIELD_CLASS}
          />
        </Field>

        {error ? (
          <p className="font-poppins text-sm text-red-400" role="alert">
            {error}
          </p>
        ) : null}

        <Button
          type="submit"
          disabled={submitting}
          className="mt-2 h-14 w-full rounded-xl bg-white text-base font-black uppercase tracking-widest text-black transition-all hover:bg-[#187CF4] hover:text-white disabled:opacity-70"
        >
          {submitting ? 'Sending…' : 'Get my free MCP POC'}
        </Button>
      </div>
    </motion.form>
  );
}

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
