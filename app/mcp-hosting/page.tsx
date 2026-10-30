import Image from "next/image";
import type { ReactNode } from "react";
import { Github } from "lucide-react";
import { links, siteConfig } from "@/app/free-mcp-poc/site";
import { SIGNUP_CTA_URL } from "@/lib/signup-cta";

const chapters = [
  { href: "#what-you-get", label: "What you get" },
  { href: "#how-you-ship", label: "How you ship" },
  { href: "#when-it-is-live", label: "When it is live" },
  { href: "#competitors", label: "How it compares" },
];

const benefits: { title: string; body: string }[] = [
  {
    title: "A URL customers can connect to",
    body: "The server gets an address. An agent, Claude, or ChatGPT connects to that address. Your team is not handing out a laptop or a private port.",
  },
  {
    title: "Idle time is not a server you keep on",
    body: "NitroCloud scales to zero. A free tier is there. After that, the bill follows use.",
  },
  {
    title: "Your domain, with HTTPS",
    body: "Start on a nitrocloud.ai subdomain. Move it to your own domain when you are ready. The certificate is handled for you.",
  },
  {
    title: "Open source to start",
    body: "The SDK, the CLI, and the widgets are open source. You can run the server yourself. NitroCloud is the host around that core, when you want the URL without operating the box.",
  },
];

const rows: { label: string; cells: string[] }[] = [
  {
    label: "What it is",
    cells: [
      "The host for a server you built",
      "Your machine, your certificate, your process",
      "A Worker on their edge",
      "Git-push hosting for an MCP server",
    ],
  },
  {
    label: "What you deploy",
    cells: [
      "The NitroStack project",
      "The server, plus the transport and the cert",
      "A Worker your team writes",
      "A Node or Python repo, including FastMCP",
    ],
  },
  {
    label: "Language",
    cells: ["TypeScript and Python", "Whatever you operate", "TypeScript on Workers", "Node.js and Python"],
  },
  {
    label: "Try a call first",
    cells: [
      "NitroStudio, before the URL is public",
      "A client you bring",
      "Their dashboard and a client",
      "A local emulator, aimed at their app framework",
    ],
  },
  {
    label: "Domain",
    cells: [
      "A nitrocloud.ai subdomain, or yours, with HTTPS",
      "You arrange it",
      "Theirs, or yours",
      "Theirs, from GitHub",
    ],
  },
  {
    label: "When nobody is calling",
    cells: [
      "Scales to zero",
      "You keep it running, or you build that",
      "Their runtime",
      "Their host",
    ],
  },
  {
    label: "Pick it when",
    cells: [
      "The URL is part of the product",
      "You already operate the box",
      "The rest of the product is already on Cloudflare",
      "You want GitHub deploy for a server you built elsewhere",
    ],
  },
];

export default function McpHostingPage() {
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
                NitroCloud is where an MCP server gets an address. You built
                the tools in TypeScript or Python. Hosting is the step that
                lets a customer connect. The SDK stays open source. Cloud is
                the product that runs it.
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

            <Chapter id="how-you-ship" index="02" title="How you ship">
              <p>
                Write the server in the language the team already uses. Try
                the tools in NitroStudio. Then connect the GitHub repo, or
                upload the project. NitroCloud builds it and gives it a URL.
              </p>
              <p>
                Environment variables stay on the project. If a release is
                wrong, roll it back. Build logs and request logs stay with
                that deploy, so the person who shipped it can see what happened.
              </p>
              <p>
                <a href="/mcp-servers">The build page</a> is the step before
                this one. <a href="/code-mode">Code Mode</a> is what you turn
                on when the hosted tool list gets expensive.
              </p>
            </Chapter>

            <Chapter id="when-it-is-live" index="03" title="When it is live">
              <p>
                Before this, the server lives on a laptop or on a box the team
                has to watch. After it, an agent connects to a URL. The
                certificate, the idle machine, and the deploy are no longer a
                side project.
              </p>
              <p>
                A long tool list still costs money once people are calling it.
                Each extra tool is another thing the agent reads. Code Mode
                keeps that list off the conversation and returns the answer.
                Leave it off when the server only has a handful of tools.
              </p>
              <p>
                The same host can put a chat in front of the server, if the
                product is a conversation rather than a raw connection. That
                piece is <a href="/nitrochat">NitroChat</a>.
              </p>
            </Chapter>

            <section id="competitors" className="scroll-mt-24 border-t border-[var(--cm-line)] py-14">
              <p className="cm-kicker">04</p>
              <h2>How it compares</h2>
              <div className="cm-prose mt-5 max-w-2xl">
                <p>
                  This is who runs the server, not a benchmark. Hosting it
                  yourself means you keep the process, the certificate, and the
                  idle machine. Cloudflare and Alpic are the hosts people
                  compare this with. Speakeasy hosts a server it generated from
                  your API spec, which is a different job.
                </p>
              </div>
              <div className="cm-table-wrap mt-6">
                <table className="cm-compare">
                  <thead>
                    <tr>
                      <th></th>
                      <th>NitroCloud</th>
                      <th>You host it</th>
                      <th>Cloudflare</th>
                      <th>Alpic</th>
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
                Speakeasy, Arcade, and Modal.
              </p>
              <p className="cm-muted mt-4 max-w-2xl text-sm">
                Alpic&apos;s hosting notes are theirs: GitHub deploy for Node
                and Python, including FastMCP. Cloudflare&apos;s edge and their
                Code Mode numbers are their measurement, not a NitroStack
                benchmark.
              </p>
            </section>

            <section className="border-t border-[var(--cm-line)] py-14">
              <h2>Ask the team for a free POC.</h2>
              <p className="cm-muted mt-4 max-w-xl">
                Submit a request for a free POC with our team. Send it whether
                you need one or not. We will tell you if NitroCloud fits the
                server you want to host.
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
          <a href="/mcp-servers" className="hidden text-[var(--cm-muted)] no-underline sm:inline">
            Build
          </a>
          <a href="/code-mode" className="hidden text-[var(--cm-muted)] no-underline md:inline">
            Code Mode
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
        <p className="cm-kicker">NitroStack · Hosting</p>
        <h1 className="mt-4">Host the server. Customers get a URL.</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--cm-muted)]">
          Deploy the MCP server you wrote in TypeScript or Python. The SDK is
          open source. NitroCloud is the host: GitHub deploy, scale to zero,
          your domain, and HTTPS.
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
        <a href="/mcp-servers" className="cm-btn-line">
          See how you build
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

function Footer() {
  const social = [
    { label: "Build", href: "/mcp-servers" },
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
