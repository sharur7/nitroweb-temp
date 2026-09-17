'use client';

import Link from 'next/link';
import PageShell from '@/components/PageShell';
import { MarkdownBlock } from '@/components/MarkdownBlock';
import { LEGAL_DOCS, type LegalDocKey } from '@/lib/legal';

const NAV: { key: LegalDocKey; href: string; label: string }[] = [
  { key: 'terms', href: LEGAL_DOCS.terms.href, label: LEGAL_DOCS.terms.title },
  { key: 'privacy', href: LEGAL_DOCS.privacy.href, label: LEGAL_DOCS.privacy.title },
  { key: 'dpa', href: LEGAL_DOCS.dpa.href, label: LEGAL_DOCS.dpa.title },
];

interface LegalPageProps {
  docKey: LegalDocKey;
  markdown: string;
}

export default function LegalPage({ docKey, markdown }: LegalPageProps) {
  return (
    <PageShell>
      <main className="pt-32 pb-24">
        <article className="mx-auto w-full max-w-3xl px-4 sm:px-6">
          <p className="font-poppins text-[11px] font-semibold uppercase tracking-[0.18em] text-[#187CF4] dark:text-[#9BD0FF]">
            Legal
          </p>
          <nav
            aria-label="Legal documents"
            className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-b border-border pb-5"
          >
            {NAV.map((item) => {
              const active = item.key === docKey;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className={
                    active
                      ? 'font-poppins text-sm font-semibold text-foreground'
                      : 'font-poppins text-sm text-foreground/50 transition-colors hover:text-foreground'
                  }
                  aria-current={active ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="legal-document mt-2 [&_.markdown-content>h1:first-child]:mt-4">
            <MarkdownBlock content={markdown} />
          </div>
        </article>
      </main>
    </PageShell>
  );
}
