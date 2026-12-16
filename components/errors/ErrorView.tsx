import React from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, Home, LifeBuoy, RotateCw } from 'lucide-react';
import { DiscordIcon } from '@/components/ui/icons';
import { DISCORD_URL, SUPPORT_EMAIL, type ErrorEntry } from '@/lib/error-catalog';

interface ErrorViewProps {
  entry: ErrorEntry;
  /** Error id (Next.js digest) to quote to support. */
  errorId?: string;
  /** Shown as a "Try again" button when provided (runtime error boundary). */
  onRetry?: () => void;
  /** Extra content below the resolution panel (e.g. suggested destinations). */
  children?: React.ReactNode;
}

/**
 * Shared developer-friendly error layout: what happened, how to fix it,
 * and where to go next (docs, home, community, support).
 */
export default function ErrorView({ entry, errorId, onRetry, children }: ErrorViewProps) {
  return (
    <main className="relative flex min-h-[calc(100vh-4rem)] flex-col items-center px-4 pb-24 pt-32 sm:px-6">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/4 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal-blue/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <div className="mb-8 inline-flex items-center gap-3.5 rounded-full border border-border/80 bg-muted/80 px-7 py-3 font-poppins text-base font-bold uppercase tracking-wider text-signal-blue shadow-sm backdrop-blur sm:px-8 sm:py-3.5 sm:text-lg">
          <span className="text-signal-blue">{entry.code} Error</span>
          <span aria-hidden className="text-foreground/30">•</span>
          <span className="font-semibold text-foreground/80">{entry.name}</span>
        </div>

        <h1 className="font-poppins text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl">
          {entry.headline}
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-foreground/60 sm:text-lg">{entry.summary}</p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {onRetry ? (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex h-11 cursor-pointer items-center rounded-full bg-[#187CF4] px-6 font-poppins text-sm font-semibold text-white transition-colors hover:bg-[#1565D8]"
            >
              <RotateCw className="mr-2 h-4 w-4" />
              Try again
            </button>
          ) : null}
          <Link
            href="/"
            className={
              onRetry
                ? 'inline-flex h-11 items-center rounded-full border border-border bg-card px-6 font-poppins text-sm font-semibold text-foreground transition-colors hover:bg-muted'
                : 'inline-flex h-11 items-center rounded-full bg-[#187CF4] px-6 font-poppins text-sm font-semibold text-white transition-colors hover:bg-[#1565D8]'
            }
          >
            <Home className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
          <a
            href={entry.docsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center rounded-full border border-border bg-card px-6 font-poppins text-sm font-semibold text-foreground transition-colors hover:bg-muted"
          >
            <BookOpen className="mr-2 h-4 w-4" />
            {entry.docsLabel}
          </a>
        </div>
      </div>

      {/* Resolution panel */}
      <section
        aria-labelledby="how-to-fix"
        className="relative z-10 mx-auto mt-14 w-full max-w-3xl rounded-2xl border border-border bg-card/60 p-6 text-left sm:p-8"
      >
        <p id="how-to-fix" className="font-poppins text-xs font-bold uppercase tracking-widest text-foreground/50">
          How to fix it
        </p>
        <ol className="mt-4 space-y-3">
          {entry.resolution.map((step, i) => (
            <li key={step} className="flex gap-3 font-poppins text-sm leading-relaxed text-foreground/80">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border bg-muted text-xs font-bold text-signal-blue">
                {i + 1}
              </span>
              <span className="pt-0.5">{step}</span>
            </li>
          ))}
        </ol>

        {errorId ? (
          <p className="mt-6 rounded-lg border border-border bg-muted/60 px-3 py-2 font-mono text-xs text-foreground/60">
            Error ID: <span className="select-all text-foreground">{errorId}</span>
          </p>
        ) : null}

        <div className="mt-6 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-poppins text-xs text-foreground/55">Still stuck? Our team and community can help.</p>
          <div className="flex flex-wrap gap-2">
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 font-poppins text-xs font-semibold text-foreground transition-colors hover:border-[#187CF4] hover:text-[#187CF4]"
            >
              <DiscordIcon className="h-3.5 w-3.5" />
              Ask on Discord
            </a>
            <a
              href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(`${entry.code} error on nitrostack.ai`)}${
                errorId ? `&body=${encodeURIComponent(`Error ID: ${errorId}`)}` : ''
              }`}
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 font-poppins text-xs font-semibold text-foreground transition-colors hover:border-[#187CF4] hover:text-[#187CF4]"
            >
              <LifeBuoy className="h-3.5 w-3.5" />
              Email support
              <ArrowRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </section>

      {children}
    </main>
  );
}
