import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import { LANDING_KEYFRAMES } from '@/components/landing/keyframes';
import { SKY } from '@/components/landing/GlassOrb';
import { ProductArt } from '@/components/landing/ProductArt';
import { Container, Heading, Lead, SmartLink, ghostBtn, primaryBtn } from '@/components/landing/primitives';

export const metadata: Metadata = {
  title: 'MCP Workflow — Coming soon | NitroStack',
  description:
    'MCP Workflow is coming soon to NitroStack: orchestrate multi-step MCP tool calls from first tool to production. Until then, build with the SDK, test in Studio, and deploy on Cloud.',
  alternates: { canonical: 'https://nitrostack.ai/mcp-workflow' },
  robots: { index: false, follow: true },
};

const NOW = [
  { name: 'Build with the SDK', href: '/sdk' },
  { name: 'Test in Studio', href: '/studio' },
  { name: 'Deploy on Cloud', href: '/cloud' },
];

/** Placeholder for the MCP Workflow product, linked from the nav and footer. */
export default function McpWorkflowPage() {
  return (
    <PageShell navVariant="enterprise" footerVariant="landing">
      <style>{LANDING_KEYFRAMES}</style>
      <main className="relative isolate overflow-x-clip font-poppins">
        <section className="relative w-full pb-20 pt-28 sm:pb-28 sm:pt-36">
          <Container>
            <div className={`relative overflow-hidden rounded-2xl px-4 py-14 sm:px-10 sm:py-20 ${SKY}`}>
              <div className="relative mx-auto max-w-2xl rounded-2xl bg-background/95 px-6 py-10 text-center sm:px-12 sm:py-14">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#187CF4]/10 px-3.5 py-1 text-xs font-medium text-[#1366D6] dark:text-[#9BD0FF]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#187CF4]" />
                  Coming soon
                </span>
                <div className="mx-auto mt-8 aspect-[5/3] w-full max-w-[320px] overflow-hidden rounded-xl">
                  <ProductArt kind="workflow" />
                </div>
                <Heading as="h1" className="mt-8">
                  MCP Workflow
                </Heading>
                <Lead className="mx-auto mt-4 max-w-md">
                  Chain MCP tools into reliable, multi-step workflows and take them from first tool to production. We are building it now.
                </Lead>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <SmartLink href="/contact" className={primaryBtn}>
                    Get early access
                  </SmartLink>
                  <SmartLink href="/#platform" className={ghostBtn}>
                    See the platform
                  </SmartLink>
                </div>
                <p className="mt-10 text-sm text-muted-foreground">Available today</p>
                <ul className="mt-3 flex flex-wrap items-center justify-center gap-2">
                  {NOW.map((n) => (
                    <li key={n.href}>
                      <SmartLink
                        href={n.href}
                        className="inline-flex items-center rounded-full border border-border px-4 py-1.5 text-sm text-foreground/80 transition-colors hover:border-[#1366D6] hover:text-[#1366D6] dark:hover:border-[#6FB2FF] dark:hover:text-[#9BD0FF]"
                      >
                        {n.name}
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </section>
      </main>
    </PageShell>
  );
}
