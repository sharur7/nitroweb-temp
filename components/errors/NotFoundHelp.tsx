'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Flag } from 'lucide-react';
import { glowCard } from '@/components/landing/primitives';
import { suggestPages, type SitePage } from '@/lib/site-pages';
import { SUPPORT_EMAIL } from '@/lib/error-catalog';
import { track } from '@/lib/posthog';
import { cn } from '@/lib/utils';

export type Suggestion = { href: string; title: string; description: string; external?: boolean };

const toSuggestion = (p: SitePage): Suggestion => ({ href: p.path, title: p.title, description: p.description, external: p.external });

/**
 * "Oops, wrong page" helper for 404s. Shows the URL the visitor tried, the
 * closest real page ("maybe this is the page you are looking for"), a few
 * alternatives, and a one-click way to report the broken link.
 *
 * Pass `items` to suggest something other than site pages (e.g. similar
 * templates on a missing template URL).
 */
export default function NotFoundHelp({ items, noun = 'page' }: { items?: Suggestion[]; noun?: string }) {
  const pathname = usePathname() || '/';
  const [referrer, setReferrer] = useState('');

  useEffect(() => {
    const ref = document.referrer;
    setReferrer(ref);
    track('page_not_found', { path: pathname, referrer: ref || '(direct)' });
  }, [pathname]);

  const suggestions = useMemo(() => items ?? suggestPages(pathname).map(toSuggestion), [items, pathname]);
  const [best, ...rest] = suggestions;
  const fromOurSite = referrer.includes('nitrostack.ai') || referrer.includes('localhost');

  const report = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent('Broken link on nitrostack.ai')}&body=${encodeURIComponent(
    `This ${noun} was not found: ${pathname}\n${referrer ? `I clicked a link on: ${referrer}\n` : ''}`
  )}`;

  return (
    <div className="space-y-4">
      <p className="text-center text-sm text-muted-foreground">
        You tried to open{' '}
        <code className="break-all rounded-full bg-muted px-2.5 py-0.5 font-mono text-[13px] text-foreground">{pathname}</code>
        {fromOurSite ? ' from a link on our site. Sorry about that.' : null}
      </p>

      {best ? (
        <Link
          href={best.href}
          {...(best.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          onClick={() => track('page_not_found_suggestion_clicked', { path: pathname, suggestion: best.href, rank: 1 })}
          className={cn(glowCard, 'group flex items-center justify-between gap-4 rounded-2xl p-5 sm:p-6')}
        >
          <span>
            <span className="block text-xs font-medium text-[#1366D6] dark:text-[#9BD0FF]">Maybe this is the {noun} you are looking for</span>
            <span className="mt-1.5 block text-lg font-medium text-foreground">{best.title}</span>
            <span className="mt-0.5 block text-sm text-muted-foreground">{best.description}</span>
          </span>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#187CF4] text-white transition-transform group-hover:translate-x-0.5">
            <ArrowRight className="h-4 w-4" />
          </span>
        </Link>
      ) : null}

      {rest.length > 0 ? (
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {rest.slice(0, 3).map((s, i) => (
            <li key={s.href}>
              <Link
                href={s.href}
                {...(s.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                onClick={() => track('page_not_found_suggestion_clicked', { path: pathname, suggestion: s.href, rank: i + 2 })}
                className="flex h-full items-center justify-between gap-2 rounded-full border border-border bg-card px-4 py-2.5 text-sm text-foreground transition-colors hover:border-[#187CF4]/50 hover:text-[#1366D6] dark:hover:text-[#9BD0FF]"
              >
                <span className="truncate">{s.title}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </Link>
            </li>
          ))}
        </ul>
      ) : null}

      <p className="text-center">
        <a
          href={report}
          onClick={() => track('page_not_found_reported', { path: pathname })}
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-[#1366D6] dark:hover:text-[#9BD0FF]"
        >
          <Flag className="h-3.5 w-3.5" />
          Report this broken link
        </a>
      </p>
    </div>
  );
}
