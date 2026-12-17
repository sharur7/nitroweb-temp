import React from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, Home, LifeBuoy, RotateCw } from 'lucide-react';
import { DiscordIcon } from '@/components/ui/icons';
import { LANDING_KEYFRAMES } from '@/components/landing/keyframes';
import { SKY } from '@/components/landing/GlassOrb';
import { Container, Heading, Lead, ghostBtn, plainCard, primaryBtn } from '@/components/landing/primitives';
import { DISCORD_URL, SUPPORT_EMAIL, type ErrorEntry } from '@/lib/error-catalog';
import { cn } from '@/lib/utils';

interface ErrorViewProps {
  entry: ErrorEntry;
  /** Error id (Next.js digest) to quote to support. */
  errorId?: string;
  /** Shown as a "Try again" button when provided (runtime error boundary). */
  onRetry?: () => void;
  /** Shown right under the headline: "maybe you meant…" suggestions. */
  suggestion?: React.ReactNode;
  /** Extra content below the fix panel (e.g. more destinations). */
  children?: React.ReactNode;
}

/**
 * Developer-friendly error layout: what happened, where you probably meant to
 * go, how to fix it, and who can help. Same look as the rest of the site.
 */
export default function ErrorView({ entry, errorId, onRetry, suggestion, children }: ErrorViewProps) {
  return (
    <main className="relative isolate overflow-x-clip pb-20 pt-28 font-poppins sm:pb-28 sm:pt-36">
      <style>{LANDING_KEYFRAMES}</style>
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#187CF4]/10 px-4 py-1.5 text-sm font-medium text-[#1366D6] dark:text-[#9BD0FF]">
            <span className="tabular-nums">{entry.code}</span>
            <span aria-hidden className="text-[#1366D6]/40 dark:text-[#9BD0FF]/40">·</span>
            {entry.name}
          </span>
          <Heading as="h1" size="xl" className="mt-6 text-[2.2rem]! sm:text-[3rem]!">
            {entry.headline}
          </Heading>
          <Lead className="mx-auto mt-4 max-w-xl">{entry.summary}</Lead>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {onRetry ? (
              <button type="button" onClick={onRetry} className={primaryBtn}>
                <RotateCw className="h-4 w-4" />
                Try again
              </button>
            ) : null}
            <Link href="/" className={onRetry ? ghostBtn : primaryBtn}>
              <Home className="h-4 w-4" />
              Back to home
            </Link>
            <a href={entry.docsHref} target="_blank" rel="noopener noreferrer" className={ghostBtn}>
              <BookOpen className="h-4 w-4" />
              {entry.docsLabel}
            </a>
          </div>
        </div>

        {suggestion ? <div className="mx-auto mt-12 max-w-3xl">{suggestion}</div> : null}

        {/* How to fix it */}
        <section aria-labelledby="how-to-fix" className={cn('mx-auto mt-10 max-w-3xl rounded-2xl p-1.5', SKY)}>
          <div className="rounded-xl bg-background/95 p-6 sm:p-8">
            <p id="how-to-fix" className="text-sm font-medium text-foreground">
              How to fix it
            </p>
            <ol className="mt-4 space-y-3">
              {entry.resolution.map((step, i) => (
                <li key={step} className="flex gap-3 text-sm leading-relaxed text-foreground/80">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#187CF4] text-[11px] font-medium text-white">{i + 1}</span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>

            {errorId ? (
              <p className="mt-6 rounded-full bg-muted/70 px-4 py-2 font-mono text-xs text-muted-foreground">
                Error ID: <span className="select-all text-foreground">{errorId}</span>
              </p>
            ) : null}

            <div className="mt-6 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-muted-foreground">Still stuck? Our team and community can help.</p>
              <div className="flex flex-wrap gap-2">
                <a
                  href={DISCORD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-[#187CF4] hover:text-[#1366D6] dark:hover:text-[#9BD0FF]"
                >
                  <DiscordIcon className="h-3.5 w-3.5" />
                  Ask on Discord
                </a>
                <a
                  href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(`${entry.code} error on nitrostack.ai`)}${
                    errorId ? `&body=${encodeURIComponent(`Error ID: ${errorId}`)}` : ''
                  }`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-[#187CF4] hover:text-[#1366D6] dark:hover:text-[#9BD0FF]"
                >
                  <LifeBuoy className="h-3.5 w-3.5" />
                  Email support
                  <ArrowRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {children ? <div className="mx-auto mt-14 max-w-4xl">{children}</div> : null}
      </Container>
    </main>
  );
}

/** A grid of places to go next, used under the 404 fix panel. */
export function DestinationGrid({ title, items }: { title: string; items: { href: string; title: string; description: string; external?: boolean }[] }) {
  return (
    <section>
      <p className="text-center text-sm font-medium text-muted-foreground">{title}</p>
      <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className={cn(plainCard, 'group flex h-full items-start justify-between gap-4 rounded-2xl p-5 transition-colors hover:border-[#187CF4]/50')}
            >
              <span>
                <span className="block text-[15px] font-medium text-foreground transition-colors group-hover:text-[#1366D6] dark:group-hover:text-[#9BD0FF]">{item.title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{item.description}</span>
              </span>
              <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#1366D6] transition-transform group-hover:translate-x-0.5 dark:text-[#7FB8FF]" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
