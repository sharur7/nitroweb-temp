import PageShell from "@/components/PageShell";
import { LANDING_KEYFRAMES } from "@/components/landing/keyframes";
import { competitors } from "./competitors";

/**
 * Site nav and footer around a compare page, with the full list of
 * comparisons just above the footer.
 */
export function CompareShell({ children }: { children: React.ReactNode }) {
  return (
    <PageShell>
      <style>{LANDING_KEYFRAMES}</style>
      <div className="code-mode-page compare-page min-h-0! pt-16 sm:pt-20">
        {children}
        <MoreComparisons />
      </div>
    </PageShell>
  );
}

function MoreComparisons() {
  return (
    <section className="border-t border-[var(--cm-line)]">
      <div className="mx-auto max-w-6xl px-5 py-10 lg:px-8">
        <p className="cm-kicker">All comparisons</p>
        <nav className="mt-4 flex flex-wrap gap-2 text-sm">
          {competitors.map((item) => (
            <a
              key={item.slug}
              href={`/compare/${item.slug}`}
              className="rounded-full border border-[var(--cm-line)] px-3.5 py-1.5 no-underline transition-colors hover:border-[var(--cm-blue)]"
            >
              {item.name}
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
