import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Minus } from "lucide-react";
import { SIGNUP_CTA_URL } from "@/lib/signup-cta";
import { SKY } from "@/components/landing/GlassOrb";
import { CardTitle, Container, Eyebrow, Heading, Lead, ghostBtn, plainCard, primaryBtn } from "@/components/landing/primitives";
import { cn } from "@/lib/utils";
import { competitors, segments } from "./competitors";
import { CompareShell } from "./shell";

/** What each kind of tool covers, so the index explains the landscape at a glance. */
const COVERAGE: { step: string; nitro: boolean; build: boolean; api: boolean; host: boolean }[] = [
  { step: "Write tools in TypeScript or Python", nitro: true, build: true, api: false, host: false },
  { step: "Generate a server from an API spec", nitro: true, build: false, api: true, host: false },
  { step: "Test every tool before it ships", nitro: true, build: false, api: false, host: false },
  { step: "Host with auth, scaling, rollback", nitro: true, build: false, api: false, host: true },
  { step: "Code Mode for large tool sets", nitro: true, build: false, api: false, host: false },
];

function Mark({ on }: { on: boolean }) {
  return on ? (
    <span className="mx-auto flex h-5 w-5 items-center justify-center rounded-full bg-[#187CF4] text-white">
      <Check className="h-3 w-3" />
    </span>
  ) : (
    <Minus className="mx-auto h-3.5 w-3.5 text-muted-foreground/50" />
  );
}

function CoverageCard() {
  return (
    <div className="rounded-xl bg-background/95 p-3 sm:p-4">
      <table className="w-full table-fixed text-left text-[12px]">
        <thead>
          <tr className="text-[11px] text-muted-foreground">
            <th className="w-[46%] pb-2 font-normal">What you need</th>
            <th className="pb-2 text-center font-medium text-[#1366D6] dark:text-[#9BD0FF]">NitroStack</th>
            <th className="pb-2 text-center font-normal">SDKs</th>
            <th className="pb-2 text-center font-normal">API→MCP</th>
            <th className="pb-2 text-center font-normal">Hosts</th>
          </tr>
        </thead>
        <tbody>
          {COVERAGE.map((r) => (
            <tr key={r.step} className="border-t border-border">
              <td className="py-2 pr-2 leading-snug text-foreground/85">{r.step}</td>
              <td className="bg-[#187CF4]/[0.06] py-2">
                <Mark on={r.nitro} />
              </td>
              <td className="py-2">
                <Mark on={r.build} />
              </td>
              <td className="py-2">
                <Mark on={r.api} />
              </td>
              <td className="py-2">
                <Mark on={r.host} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-2 text-[10.5px] text-muted-foreground">Typical coverage by category. Each comparison covers the specifics.</p>
    </div>
  );
}

export default function ComparePage() {
  return (
    <CompareShell>
      <main className="cm-reset font-poppins">
        <section className="pb-12 pt-12 sm:pb-16 sm:pt-16">
          <Container>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
              <div>
                <Eyebrow>Compare</Eyebrow>
                <Heading as="h1" size="xl" className="mt-4 text-[2.3rem]! sm:text-[3rem]! md:text-[3.4rem]!">
                  How NitroStack compares
                </Heading>
                <Lead className="mt-5 max-w-[52ch]">
                  One page for each product teams look at before they build and host an MCP server. Each page says where NitroStack fits, and where the other
                  product is the better choice.
                </Lead>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a href={SIGNUP_CTA_URL} className={primaryBtn}>
                    Start for free
                  </a>
                  <Link href="/free-pocs" className={ghostBtn}>
                    Request a free POC
                  </Link>
                </div>
              </div>
              <div className={cn("rounded-2xl p-3 sm:p-6", SKY)}>
                <CoverageCard />
              </div>
            </div>
          </Container>
        </section>

        {segments.map((segment) => {
          const items = competitors.filter((item) => item.segment === segment);
          return (
            <section key={segment} className="relative py-12 sm:py-14">
              <span aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-px w-full max-w-[1320px] -translate-x-1/2 bg-border" />
              <Container>
                <div className="flex items-baseline justify-between gap-4">
                  <Heading size="md">{segment}</Heading>
                  <span className="shrink-0 text-sm tabular-nums text-muted-foreground">
                    {items.length} {items.length === 1 ? "comparison" : "comparisons"}
                  </span>
                </div>
                <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/compare/${item.slug}`}
                        className={cn(plainCard, "group flex h-full flex-col rounded-2xl p-6 transition-all hover:-translate-y-0.5 hover:border-[#187CF4]/40")}
                      >
                        <span className="text-xs font-medium text-muted-foreground">NitroStack vs</span>
                        <CardTitle className="mt-1">{item.name}</CardTitle>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
                        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-[#1366D6] dark:text-[#7FB8FF]">
                          Read the comparison <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </Container>
            </section>
          );
        })}

        <section className="relative py-12 sm:py-16">
          <span aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-px w-full max-w-[1320px] -translate-x-1/2 bg-border" />
          <Container>
            <Heading size="md">Related, and not a switch</Heading>
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className={cn(plainCard, "rounded-2xl p-6")}>
                <CardTitle>Anthropic code execution with MCP</CardTitle>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  The pattern Code Mode follows. It is not a server you migrate off.
                </p>
                <Link href="/code-mode" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[#1366D6] dark:text-[#7FB8FF]">
                  See NitroStack Code Mode <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
              <div className={cn(plainCard, "rounded-2xl p-6")}>
                <CardTitle>Docker MCP Toolkit</CardTitle>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Runs other people&apos;s servers on a laptop, in a container. A local catalog, not a host for the server you are building.
                </p>
              </div>
            </div>
          </Container>
        </section>
      </main>
    </CompareShell>
  );
}
