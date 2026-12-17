'use client';

import React, { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Check, Play, Sparkles } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { LANDING_KEYFRAMES } from '@/components/landing/keyframes';
import { SKY } from '@/components/landing/GlassOrb';
import { Container, Heading, Lead, plainCard, primaryBtn } from '@/components/landing/primitives';
import { FREE_POC_SUBMITTED_KEY, MarketingApiError, submitFreePocApplication, type HasMcpServer } from '@/lib/marketing-api';
import { track, identifyWebLead } from '@/lib/posthog';
import { getYouTubeVideoId } from '@/lib/youtube';
import { cn } from '@/lib/utils';

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const VIDEO_URL = 'https://youtube.com/shorts/6Z11H5bZSxg';
const PREVIEW_SECONDS = 5;

const FIELD_CLASS =
  'h-12 rounded-full border-border bg-muted/60 px-4 text-foreground placeholder:text-foreground/35 focus-visible:ring-[#187CF4]';

const SELECT_CLASS =
  'flex h-12 w-full rounded-full border border-border bg-muted/60 px-4 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#187CF4]';

const OFFERINGS = [
  "We'll audit your SaaS and find the best AI-agent use cases.",
  "We'll turn your existing APIs into a working MCP server.",
  "We'll show you exactly how AI agents can use your product.",
  'You get the complete POC free: no commitment, no credit card.',
];

export default function FreePocsContent() {
  return (
    <main className="relative isolate overflow-x-clip font-poppins text-foreground">
      <style>{LANDING_KEYFRAMES}</style>
      <section className="relative w-full pb-20 pt-28 sm:pb-28 sm:pt-36">
        <Container>
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
            <div className="lg:sticky lg:top-28">
              <HeroCopy />
              <Offerings />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
              className={cn('rounded-2xl p-3 sm:p-6', SKY)}
            >
              <div className="grid grid-cols-1 gap-4 rounded-2xl bg-background/95 p-4 sm:grid-cols-[200px_1fr] sm:gap-6 sm:p-6">
                <PreviewVideo url={VIDEO_URL} caption="Get a free NitroStack MCP app POC" />
                <ApplicationForm />
              </div>
            </motion.div>
          </div>
        </Container>
      </section>
    </main>
  );
}

function HeroCopy() {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
      <span className="inline-flex items-center gap-2 rounded-full bg-[#187CF4]/10 px-3.5 py-1 text-xs font-medium text-[#1366D6] dark:text-[#9BD0FF]">
        <Sparkles className="h-3.5 w-3.5" aria-hidden />
        Free MCP POC
      </span>
      <Heading as="h1" size="xl" className="mt-6 text-[2.2rem]! sm:text-[2.8rem]! md:text-[3.1rem]!">
        Get a free MCP proof of concept{' '}
        <span className="bg-gradient-to-r from-[#1366D6] to-[#05A3FD] bg-clip-text text-transparent dark:from-[#6FB2FF] dark:to-[#05A3FD]">for your product</span>
      </Heading>
      <Lead className="mt-5 max-w-[48ch]">
        Tell us who you are and whether you already have an MCP server. We&apos;ll follow up with a scoped POC that lets agents like ChatGPT and Claude drive your
        product.
      </Lead>
    </motion.div>
  );
}

function Offerings() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
      className={cn(plainCard, 'mt-10 rounded-2xl p-6 sm:p-7')}
    >
      <p className="text-[15px] font-medium text-foreground">What you get</p>
      <ol className="mt-5 space-y-3.5">
        {OFFERINGS.map((item, index) => (
          <li key={item} className="flex gap-3">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#187CF4] text-[11px] font-medium text-white">{index + 1}</span>
            <p className="text-sm leading-relaxed text-foreground/80 sm:text-[15px]">{item}</p>
          </li>
        ))}
      </ol>
      <p className="mt-6 flex gap-3 border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">
        <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#1366D6] dark:text-[#7FB8FF]" aria-hidden />
        One thing we ask in return: your genuine feedback on NitroStack.
      </p>
    </motion.div>
  );
}

/**
 * A YouTube Short that plays its first few seconds on a silent loop as a
 * preview. Clicking it plays the whole video with sound and controls.
 */
function PreviewVideo({ url, caption }: { url: string; caption: string }) {
  const [playing, setPlaying] = useState(false);
  const id = getYouTubeVideoId(url);
  if (!id) return null;
  const base = `https://www.youtube.com/embed/${id}`;
  const preview = `${base}?autoplay=1&mute=1&controls=0&loop=1&playlist=${id}&start=0&end=${PREVIEW_SECONDS}&playsinline=1&rel=0&modestbranding=1&disablekb=1&iv_load_policy=3`;
  const full = `${base}?autoplay=1&controls=1&playsinline=1&rel=0&modestbranding=1`;

  return (
    <figure className="mx-auto w-full max-w-[220px] sm:max-w-none">
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-black">
        <iframe
          key={playing ? 'full' : 'preview'}
          src={playing ? full : preview}
          title={caption}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className={cn('absolute inset-0 h-full w-full border-0', !playing && 'pointer-events-none')}
        />
        {!playing ? (
          <button
            type="button"
            onClick={() => {
              setPlaying(true);
              track('free_poc_video_played', { source_page: '/free-pocs' });
            }}
            className="group absolute inset-0 flex flex-col items-center justify-end gap-2 bg-gradient-to-t from-black/60 via-black/0 to-black/0 pb-5 text-white"
            aria-label="Play the full video with sound"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#187CF4] shadow-lg transition-transform group-hover:scale-105">
              <Play className="ml-0.5 h-5 w-5 fill-white" />
            </span>
            <span className="text-xs font-medium">Watch with sound</span>
          </button>
        ) : null}
      </div>
      <figcaption className="mt-2.5 text-center text-xs text-muted-foreground">{caption}</figcaption>
    </figure>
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
      await submitFreePocApplication({ name, companyName, companyWebsite, hasMcpServer, email });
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
      const message = err instanceof MarketingApiError ? err.message : 'Something went wrong. Please try again.';
      setError(message);
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex min-w-0 flex-col gap-4">
      <Field id="name" label="Your name">
        <Input id="name" name="name" required autoComplete="name" placeholder="Alex Chen" className={FIELD_CLASS} />
      </Field>
      <Field id="companyName" label="Company or product name">
        <Input id="companyName" name="companyName" required autoComplete="organization" placeholder="Acme Inc." className={FIELD_CLASS} />
      </Field>
      <Field id="companyWebsite" label="Company website">
        <Input id="companyWebsite" name="companyWebsite" type="text" inputMode="url" required autoComplete="url" placeholder="https://acme.com" className={FIELD_CLASS} />
      </Field>
      <Field id="hasMcpServer" label="Do you have an MCP server?">
        <select id="hasMcpServer" name="hasMcpServer" required defaultValue="" className={SELECT_CLASS}>
          <option value="" disabled>
            Select an option
          </option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
          <option value="not_sure">Not sure</option>
        </select>
      </Field>
      <Field id="email" label="Email">
        <Input id="email" name="email" type="email" required autoComplete="email" placeholder="alex@acme.com" className={FIELD_CLASS} />
      </Field>

      {error ? (
        <p className="text-sm text-red-500" role="alert">
          {error}
        </p>
      ) : null}

      <button type="submit" disabled={submitting} className={cn(primaryBtn, 'mt-1 h-12 w-full disabled:opacity-70')}>
        {submitting ? 'Sending…' : 'Get my free MCP POC'}
      </button>
    </form>
  );
}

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
