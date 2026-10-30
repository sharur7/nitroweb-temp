import Image from "next/image";
import type { ReactNode } from "react";
import { Github } from "lucide-react";
import { links, siteConfig } from "@/app/free-mcp-poc/site";
import { SIGNUP_CTA_URL } from "@/lib/signup-cta";

const chapters = [
  { href: "#what-you-get", label: "What you get" },
  { href: "#how-you-build", label: "How you build" },
  { href: "#code-mode", label: "Code Mode" },
  { href: "#competitors", label: "How it compares" },
];

const benefits: { title: string; body: string }[] = [
  {
    title: "TypeScript or Python",
    body: "The same product covers both. Your team writes the tools in the language it already ships in, instead of splitting the server across two stacks.",
  },
  {
    title: "Open source to start",
    body: "The SDK, the CLI, and the widgets are open source on GitHub. You can read the code, run a server locally, and star the repo. NitroStudio and NitroCloud are the products around that core.",
  },
  {
    title: "Try a tool before customers see it",
    body: "NitroStudio is where you run a call and read the result. You do that before the server has a public URL.",
  },
  {
    title: "Hosting is included",
    body: "NitroCloud deploys the server. That includes push-to-deploy, scale-to-zero, custom domains, and TLS.",
  },
];

const rows: { label: string; cells: string[] }[] = [
  {
    label: "What it is",
    cells: [
      "Open source SDK for TypeScript and Python, plus Studio and Cloud",
      "The protocol library. You manufacture the rest",
      "A Python framework for MCP servers",
      "Agents SDK and hosting on their edge",
    ],
  },
  {
    label: "Language",
    cells: ["TypeScript and Python", "TypeScript", "Python", "TypeScript on Workers"],
  },
  {
    label: "Test a tool call",
    cells: [
      "NitroStudio",
      "You bring a client",
      "You bring a client",
      "Their dashboard and a client",
    ],
  },
  {
    label: "Deploy",
    cells: [
      "NitroCloud, or your own host",
      "You host it",
      "You host it",
      "Cloudflare",
    ],
  },
  {
    label: "Code Mode",
    cells: [
      "On when the tool list gets expensive. The agent only sees the final answer",
      "Not a Code Mode product",
      "A Python CodeMode transform in FastMCP 3.1",
      "They named the pattern. V8 isolate, often search and execute",
    ],
  },
  {
    label: "Pick it when",
    cells: [
      "You want the path from tool code to a hosted server",
      "You want the protocol and will assemble transport, auth, and hosting",
      "The server is Python",
      "The server already lives on Cloudflare",
    ],
  },
];

export default function McpServersPage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <div className="mx-auto grid min-w-0 max-w-6xl grid-cols-1 gap-12 px-5 pb-24 lg:grid-cols-[13rem_minmax(0,1fr)] lg:px-8">
          <Contents />
          <article>
            <Chapter id="what-you-get" index="01" title="What you get">
              <p>
                NitroStack is how a team goes from a tool written in code to an
                MCP server it can host. You can build that server in TypeScript
                or Python. The SDK, CLI, and widgets are open source. Studio
                and Cloud sit on top when you want to test a call and ship it.
              </p>
              <ul className="cm-benefits">
                {benefits.map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}</strong>
                    <span>{item.body}</span>
                  </li>
                ))}
              </ul>
            </Chapter>

            <Chapter id="how-you-build" index="02" title="How you build">
              <p>
                Pick the language your team already uses. The CLI scaffolds the
                server. A small server is just the tools your product already
                knows how to do: look up an order, create a ticket, send the
                update.
              </p>
              <CodeBlock
                label="terminal"
                code={"npx @nitrostack/cli@1.1.0 init my-server --preset code-mode"}
              />
              <p>
                You try those tools in NitroStudio, then deploy on NitroCloud.
                Customers reach one server.{" "}
                <a href="/mcp-hosting">The hosting page</a> is that step on its
                own.
              </p>
            </Chapter>

            <Chapter id="code-mode" index="03" title="What Code Mode changes">
              <p>
                Every tool you add is another item the agent has to read before
                it does any work. A long list makes each conversation more
                expensive, and it makes the wrong tool more likely. That is a
                cost problem, not a coding style problem.
              </p>
              <p>
                Code Mode keeps that list off the conversation. The agent writes
                a short program. Your server runs the steps. The agent receives
                the answer, not every row in between. A handful of tools does
                not need this. Turn it on when the list itself is the bill.
              </p>
              <p>
                <a href="/code-mode">The Code Mode page</a> shows the same idea
                in more detail, including the walkthrough.
              </p>
            </Chapter>

            <section id="competitors" className="scroll-mt-24 border-t border-[var(--cm-line)] py-14">
              <p className="cm-kicker">04</p>
              <h2>How it compares</h2>
              <div className="cm-prose mt-5 max-w-2xl">
                <p>
                  This is a map of who builds the server, not a benchmark.
                  Manufacturing one from the official SDK means you wire the
                  transport, the auth, and the host yourself. The other columns
                  are the frameworks and companies people actually start from.
                </p>
              </div>
              <div className="cm-table-wrap mt-6">
                <table className="cm-compare">
                  <thead>
                    <tr>
                      <th></th>
                      <th>NitroStack</th>
                      <th>Official MCP SDK</th>
                      <th>FastMCP</th>
                      <th>Cloudflare</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row) => (
                      <tr key={row.label}>
                        <th>{row.label}</th>
                        {row.cells.map((cell, index) => (
                          <td key={`${row.label}-${index}`}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 max-w-2xl text-sm">
                <a href="/compare">A page for each competitor</a>, including
                Speakeasy, Alpic, and the rest of this table.
              </p>
              <p className="cm-muted mt-4 max-w-2xl text-sm">
                FastMCP&apos;s Code Mode ships in 3.1 as a Python transform.
                Cloudflare&apos;s write-up is their measurement of their API,
                not a NitroStack benchmark. Anthropic&apos;s engineering post
                is the model-lab version of the same pattern.
              </p>
            </section>

            <section className="border-t border-[var(--cm-line)] py-14">
              <h2>Ask the team for a free POC.</h2>
              <p className="cm-muted mt-4 max-w-xl">
                Submit a request for a free POC with our team. Send it whether
                you need one or not. We will tell you if NitroStack fits the
                server you want to build.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="/free-pocs" className="cm-btn">
                  Request a free POC
                </a>
                <a href={SIGNUP_CTA_URL} className="cm-btn-line">
                  Sign up for NitroStack
                </a>
                <a href={links.github} className="cm-btn-line gap-2">
                  <Github size={18} aria-hidden="true" />
                  Star our GitHub repo
                </a>
              </div>
            </section>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--cm-line)] bg-[color-mix(in_srgb,var(--cm-bg)_88%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 lg:px-8">
        <a href={links.nitrostack} className="flex items-center gap-2.5 font-semibold text-[var(--cm-ink)] no-underline">
          <Image src="/logo.png" alt="NitroStack" width={28} height={28} />
          NitroStack
        </a>
        <nav className="flex items-center gap-5 text-sm">
          <a href="/mcp-hosting" className="hidden text-[var(--cm-muted)] no-underline sm:inline">
            Hosting
          </a>
          <a href="/code-mode" className="hidden text-[var(--cm-muted)] no-underline md:inline">
            Code Mode
          </a>
          <a href="https://docs.nitrostack.ai" className="hidden text-[var(--cm-muted)] no-underline md:inline">
            Docs
          </a>
          <a href={SIGNUP_CTA_URL} className="cm-btn !py-2 !px-3.5 text-sm">
            Sign up
          </a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 px-5 py-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(20rem,0.85fr)] lg:px-8 lg:py-20">
      <div>
        <p className="cm-kicker">NitroStack · MCP servers</p>
        <h1 className="mt-4">Build the server. Then host it.</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--cm-muted)]">
          Build the server in TypeScript or Python. The SDK is open source.
          Test the calls in NitroStudio, then deploy on NitroCloud.
        </p>
        <a
          href="https://www.producthunt.com/products/nitrostack?embed=true&utm_source=badge-top-post-badge&utm_medium=badge&utm_campaign=badge-nitrostack"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://api.producthunt.com/widgets/embed-image/v1/top-post-badge.svg?post_id=1273961&theme=light&period=daily&t=1792402065804"
            alt="NitroStack — Product Hunt top post of the day"
            width={250}
            height={54}
          />
        </a>
      </div>
      <div className="cm-actions lg:mt-14">
        <a href={SIGNUP_CTA_URL} className="cm-btn">
          Sign up for NitroStack
        </a>
        <a href="/code-mode" className="cm-btn-line">
          See Code Mode
        </a>
        <a href={links.github} className="cm-btn-line gap-2">
          <Github size={18} aria-hidden="true" />
          Star our GitHub repo
        </a>
      </div>
    </section>
  );
}

function Contents() {
  return (
    <nav className="cm-toc min-w-0 max-w-full lg:sticky lg:top-24 lg:self-start" aria-label="On this page">
      <p className="cm-kicker">On this page</p>
      <ul className="mt-3 flex gap-4 overflow-x-auto pb-1 text-sm lg:block lg:space-y-2 lg:overflow-visible">
        {chapters.map((chapter) => (
          <li key={chapter.href} className="shrink-0">
            <a href={chapter.href}>{chapter.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Chapter({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-[var(--cm-line)] py-14">
      <p className="cm-kicker">{index}</p>
      <h2>{title}</h2>
      <div className="cm-prose mt-5 max-w-2xl">{children}</div>
    </section>
  );
}

function CodeBlock({ label, code }: { label: string; code: string }) {
  return (
    <figure className="cm-code">
      <figcaption>{label}</figcaption>
      <pre>
        <code>{code}</code>
      </pre>
    </figure>
  );
}

function Footer() {
  const social = [
    { label: "Code Mode", href: "/code-mode" },
    { label: "Docs", href: "https://docs.nitrostack.ai" },
    { label: "GitHub", href: links.github },
    { label: "Discord", href: links.discord },
  ];

  return (
    <footer className="border-t border-[var(--cm-line)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-[var(--cm-muted)] lg:px-8 md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} NitroStack ·{" "}
          <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>
        </p>
        <nav className="flex flex-wrap gap-x-5 gap-y-2">
          {social.map((item) => (
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ))}
          <a href={links.privacy}>Privacy</a>
          <a href={links.terms}>Terms</a>
        </nav>
      </div>
    </footer>
  );
}
