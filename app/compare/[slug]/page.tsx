import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SIGNUP_CTA_URL } from "@/lib/signup-cta";
import { competitors, getCompetitor, type Advantage } from "../competitors";
import { CompareShell } from "../shell";
import { SKY } from "@/components/landing/GlassOrb";
import { Container, Eyebrow, Heading, Lead, ghostBtn, primaryBtn } from "@/components/landing/primitives";
import { cn } from "@/lib/utils";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return competitors.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const competitor = getCompetitor(slug);
  if (!competitor) return {};

  const title = `${competitor.name} alternative — NitroStack`;
  const description = competitor.lede;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `https://nitrostack.ai/compare/${competitor.slug}` },
    openGraph: {
      title,
      description,
      url: `https://nitrostack.ai/compare/${competitor.slug}`,
      siteName: "NitroStack",
      type: "website",
    },
  };
}

const steps = [
  "Scaffold the server with the NitroStack CLI, in TypeScript or Python.",
  "Try each tool in NitroStudio before it has a public URL.",
  "Deploy on NitroCloud, or send a POC request and we will tell you if it fits.",
];

export default async function CompetitorPage({ params }: PageProps) {
  const { slug } = await params;
  const competitor = getCompetitor(slug);
  if (!competitor) notFound();

  const others = competitors.filter((item) => item.slug !== competitor.slug);

  return (
    <CompareShell>
      <main>
        <section className="cm-reset pb-12 pt-12 font-poppins sm:pb-16 sm:pt-16">
          <Container>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
              <div>
                <Eyebrow>{competitor.name} alternative</Eyebrow>
                <Heading as="h1" size="xl" className="mt-4 text-[2.1rem]! sm:text-[2.7rem]! md:text-[3rem]!">
                  {competitor.headline}
                </Heading>
                <Lead className="mt-5 max-w-[54ch]">{competitor.lede}</Lead>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a href={SIGNUP_CTA_URL} className={primaryBtn}>
                    Start for free
                  </a>
                  <Link href="/free-pocs" className={ghostBtn}>
                    Request a free POC
                  </Link>
                  <Link href="/compare" className={ghostBtn}>
                    All comparisons
                  </Link>
                </div>
              </div>
              {/* The first rows of the comparison, as a preview */}
              <div className={cn("rounded-2xl p-3 sm:p-6", SKY)}>
                <div className="rounded-xl bg-background/95 p-4">
                  <div className="grid grid-cols-[1fr_auto] items-center gap-3 border-b border-border pb-3 text-xs text-muted-foreground">
                    <span>NitroStack vs {competitor.name}</span>
                    <span>Favors</span>
                  </div>
                  <ul>
                    {competitor.rows.slice(0, 5).map((row) => (
                      <li key={row.label} className="grid grid-cols-[1fr_auto] items-center gap-3 border-b border-border py-2.5 last:border-0">
                        <span className="text-[13px] text-foreground/85">{row.label}</span>
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                            row.advantage === "nitrostack"
                              ? "bg-[#187CF4] text-white"
                              : row.advantage === "theirs"
                                ? "bg-foreground/[0.07] text-foreground/80"
                                : "bg-[#187CF4]/10 text-[#1366D6] dark:text-[#9BD0FF]"
                          )}
                        >
                          {row.advantage === "nitrostack" ? "NitroStack" : row.advantage === "theirs" ? competitor.name : "Even"}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Container>
        </section>

        <article className="mx-auto max-w-6xl px-5 pb-8 lg:px-8">
          <section className="border-t border-[var(--cm-line)] py-14">
            <p className="cm-kicker">01</p>
            <h2>Why teams look at NitroStack</h2>
            <div className="cm-switch mt-8">
              {competitor.reasons.map((reason, index) => (
                <article key={reason.title}>
                  <p className="cm-switch-n">0{index + 1}</p>
                  <h3 className="mt-2 text-lg font-semibold">{reason.title}</h3>
                  <div className="cm-side">
                    <p>
                      <strong>NitroStack</strong>
                      {reason.nitro}
                    </p>
                    <p>
                      <strong>{competitor.name}</strong>
                      {reason.theirs}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="border-t border-[var(--cm-line)] py-14">
            <p className="cm-kicker">02</p>
            <h2>NitroStack and {competitor.name}, side by side.</h2>
            <p className="cm-muted mt-4 max-w-2xl">
              This is who the row favors. It is not a benchmark, and it does
              not use their published numbers as if they were ours.
            </p>
            <div className="cm-table-wrap mt-6">
              <table className="cm-compare">
                <thead>
                  <tr>
                    <th></th>
                    <th>NitroStack</th>
                    <th>{competitor.name}</th>
                    <th>Favors</th>
                  </tr>
                </thead>
                <tbody>
                  {competitor.rows.map((row) => (
                    <tr key={row.label}>
                      <th>{row.label}</th>
                      <td>{row.nitro}</td>
                      <td>{row.theirs}</td>
                      <td>
                        <Favors value={row.advantage} name={competitor.name} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="border-t border-[var(--cm-line)] py-14">
            <p className="cm-kicker">Honest limits</p>
            <h2>Where {competitor.name} is the better fit.</h2>
            <ul className="cm-benefits mt-8">
              {competitor.limitations.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong>
                  <span>
                    <LinkedText text={item.body} />
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="border-t border-[var(--cm-line)] py-14">
            <p className="cm-kicker">03</p>
            <h2>Making the switch</h2>
            <ol className="cm-steps mt-8">
              <li>
                <span className="cm-step-n">01</span>
                <span>{competitor.switchFrom}</span>
              </li>
              {steps.map((step, index) => (
                <li key={step}>
                  <span className="cm-step-n">0{index + 2}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="border-t border-[var(--cm-line)] py-14">
            <p className="cm-kicker">Questions</p>
            <h2>Before you move anything.</h2>
            <div className="cm-faq mt-6 max-w-2xl">
              <details>
                <summary>{competitor.faq.q}</summary>
                <p>{competitor.faq.a}</p>
              </details>
              <details>
                <summary>Is NitroStack open source?</summary>
                <p>
                  The SDK, the CLI, and the widgets are open source. NitroStudio
                  and NitroCloud are the products around that core. You can
                  start locally without a credit card.
                </p>
              </details>
              <details>
                <summary>What if we are not sure it fits?</summary>
                <p>
                  Send a POC request whether you need one or not. We will tell
                  you if NitroStack is the right place for this server.
                </p>
              </details>
            </div>
          </section>

          <section className="border-t border-[var(--cm-line)] py-14">
            <h2>Run NitroStack next to what you have.</h2>
            <p className="cm-muted mt-4 max-w-xl">
              Sign up and try the server, or ask the team for a free POC. Keep
              the current setup until the new one is the one you want.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={SIGNUP_CTA_URL} className="cm-btn">
                Sign up for NitroStack
              </a>
              <a href="/free-pocs" className="cm-btn-line">
                Request a free POC
              </a>
            </div>
          </section>

          <section className="border-t border-[var(--cm-line)] py-14">
            <p className="cm-kicker">Also compare</p>
            <nav className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {others.map((item) => (
                <a key={item.slug} href={`/compare/${item.slug}`}>
                  {item.name}
                </a>
              ))}
            </nav>
          </section>
        </article>
      </main>
    </CompareShell>
  );
}

function LinkedText({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[^\s]+)/g);
  return (
    <>
      {parts.map((part, index) =>
        part.startsWith("http") ? (
          <a key={index} href={part} target="_blank" rel="noopener noreferrer">
            {part.replace(/^https?:\/\//, "")}
          </a>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  );
}

function Favors({ value, name }: { value: Advantage; name: string }) {
  const label = value === "nitrostack" ? "NitroStack" : value === "theirs" ? name : "Even";
  return (
    <span className={value === "nitrostack" ? "font-semibold text-[var(--cm-blue)]" : undefined}>
      {label}
    </span>
  );
}
