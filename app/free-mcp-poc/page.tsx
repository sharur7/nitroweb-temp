import Image from "next/image";
import type { ReactNode } from "react";
import { DemoForm } from "./DemoForm";
import {
  caseStudies,
  customers,
  ecosystem,
  events,
  faqs,
  links,
  partners,
  siteConfig,
  traction,
} from "./site";

export default function FreeMcpPocPage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Logos />
        <Traction />
        <Stories />
        <Ecosystem />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}

function CtaButton({
  children = "Apply for a free MCP POC",
}: {
  children?: ReactNode;
}) {
  return (
    <a
      href="#book"
      className="inline-flex items-center justify-center rounded-xl bg-brand px-6 py-3.5 font-semibold text-white transition hover:bg-brand-hover"
    >
      {children} →
    </a>
  );
}

function SectionHeading({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: ReactNode;
  body?: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-accent">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {body ? <p className="mt-4 text-lg text-muted">{body}</p> : null}
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-subtle bg-black/70 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href={links.nitrostack} className="flex items-center gap-2.5 font-semibold">
          <Image
            src="/logo.png"
            alt="NitroStack"
            width={28}
            height={28}
          />
          <span>NitroStack</span>
        </a>
        <a
          href="#book"
          className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-hover"
        >
          Apply now
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="absolute -top-40 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-brand/25 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.1fr_1fr] lg:py-24">
        <div>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Get your product inside{" "}
            <span className="text-gradient">ChatGPT &amp; Claude</span>.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted sm:text-xl">
            Turn your product into an AI experience your customers can use directly
            inside ChatGPT and Claude.
          </p>
          <a
            href="https://www.producthunt.com/products/nitrostack?embed=true&amp;utm_source=badge-top-post-badge&amp;utm_medium=badge&amp;utm_campaign=badge-nitrostack"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://api.producthunt.com/widgets/embed-image/v1/top-post-badge.svg?post_id=1273961&amp;theme=light&amp;period=daily&amp;t=1792402065804"
              alt="NitroStack - Build, test, and deploy MCP servers in one place | Product Hunt"
              width="250"
              height="54"
            />
          </a>
        </div>
        <div id="book" className="scroll-mt-24">
          <DemoForm />
        </div>
      </div>
    </section>
  );
}

function StatGrid({ items }: { items: { value: string; label: string }[] }) {
  return (
    <dl className="grid gap-px overflow-hidden rounded-2xl border border-panel bg-panel sm:grid-cols-3">
      {items.map((s) => (
        <div key={s.label} className="bg-black px-6 py-10 text-center">
          <dt className="sr-only">{s.label}</dt>
          <dd className="text-gradient text-4xl font-semibold sm:text-5xl">
            {s.value}
          </dd>
          <dd className="mt-2 text-sm text-muted">{s.label}</dd>
        </div>
      ))}
    </dl>
  );
}

function CustomerMarquee() {
  return (
    <div className="mt-20">
      <h3 className="text-center text-2xl font-semibold tracking-tight sm:text-3xl">
        Trusted by engineers at top companies
      </h3>
      <div className="relative mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
        <div className="animate-marquee flex w-max items-center">
          {[...customers, ...customers].map((c, i) => (
            <Image
              key={`${c.name}-${i}`}
              src={c.src}
              alt={i < customers.length ? c.name : ""}
              aria-hidden={i >= customers.length}
              width={c.width}
              height={c.height}
              className="mr-16 h-9 w-auto opacity-60 brightness-0 invert transition hover:opacity-100 sm:mr-20 sm:h-10"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function Logos() {
  return (
    <section className="border-y border-subtle bg-surface/60">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <p className="text-center text-xs font-medium uppercase tracking-widest text-zinc-500">
          Backed by ecosystem leaders
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {partners.map((p) => (
            <Image
              key={p.name}
              src={p.src}
              alt={p.name}
              width={120}
              height={32}
              className="h-7 w-auto opacity-60 brightness-0 invert transition hover:opacity-100"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Traction() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24">
      <SectionHeading
        eyebrow="Platform traction"
        title="The MCP platform teams already run in production"
        body="Open-source SDK, NitroStudio for testing and NitroCloud for hosting, used every day by teams shipping MCP."
      />
      <div className="mt-14">
        <StatGrid items={traction} />
      </div>
    </section>
  );
}

function Stories() {
  return (
    <section className="border-t border-subtle bg-surface/40">
      <div className="mx-auto max-w-6xl px-5 py-24">
        <SectionHeading
          eyebrow="Customer stories"
          title="Teams shipping with NitroStack"
          body="Real MCP servers, in production, for insurance, marketing and enterprise teams."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {caseStudies.map((c) => (
            <a
              key={c.name}
              href={c.href}
              className="group rounded-2xl border border-panel bg-black p-6 transition hover:border-brand/60"
            >
              <span className="text-xs font-medium uppercase tracking-wider text-teal">
                {c.tag}
              </span>
              <h3 className="mt-2 text-xl font-semibold">{c.name}</h3>
              <p className="mt-2 text-sm text-muted">{c.body}</p>
              <p className="mt-4 text-sm text-accent group-hover:underline">
                Read the case study →
              </p>
            </a>
          ))}
        </div>
        <CustomerMarquee />
      </div>
    </section>
  );
}

function Ecosystem() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24">
      <SectionHeading
        eyebrow="MCP ecosystem"
        title="Launch into one of the largest MCP communities"
        body="NitroStack is the exclusive platform partner of MCP to the Moon, the open-source hub for MCP news, people and events. When your server goes live, we put it in front of the builders who use it."
      />
      <div className="mt-14">
        <StatGrid items={ecosystem} />
      </div>
      <div className="mt-10 text-center">
        <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">
          Where you&apos;ll find us
        </p>
        <ul className="mt-5 flex flex-wrap justify-center gap-3">
          {events.map((e) => (
            <li
              key={e}
              className="rounded-full border border-panel bg-surface px-4 py-2 text-sm text-muted"
            >
              {e}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
          <a
            href={links.moon.home}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            Visit mcptothemoon.com ↗
          </a>
          <a
            href={links.moon.discord}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            Join the Moon Discord ↗
          </a>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="border-t border-subtle bg-surface/40">
      <div className="mx-auto max-w-3xl px-5 py-24">
        <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
        <div className="mt-12 divide-y divide-panel rounded-2xl border border-panel bg-black">
          {faqs.map((f) => (
            <details key={f.q} className="group p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                <span>{f.q}</span>
                <span className="text-accent transition group-open:rotate-45">
                  +
                </span>
              </summary>
              {f.a.split("\n\n").map((para) => (
                <p key={para} className="mt-3 leading-relaxed text-muted">
                  {para}
                </p>
              ))}
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-x-0 bottom-0 mx-auto h-72 w-[40rem] rounded-full bg-brand/25 blur-3xl" />
      <div className="relative mx-auto max-w-3xl px-5 py-28 text-center">
        <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Let&apos;s get it into{" "}
          <span className="text-gradient">ChatGPT and Claude</span>.
        </h2>
        <p className="mt-6 text-lg text-muted">Your product belongs in the AI era.</p>
        <div className="mt-10">
          <CtaButton>Get my free MCP POC</CtaButton>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const social = [
    { label: "Docs", href: links.docs },
    { label: "GitHub", href: links.github },
    { label: "Discord", href: links.discord },
    { label: "LinkedIn", href: links.linkedin },
    { label: "X", href: links.x },
    { label: "YouTube", href: links.youtube },
  ];
  return (
    <footer className="border-t border-subtle">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2.5">
          <Image
            src="/logo.png"
            alt="NitroStack"
            width={22}
            height={22}
          />
          <span>
            © {new Date().getFullYear()} NitroStack · San Francisco, CA ·{" "}
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="hover:text-foreground"
            >
              {siteConfig.contactEmail}
            </a>
          </span>
        </div>
        <nav className="flex flex-wrap gap-x-5 gap-y-2">
          {social.map((s) => (
            <a key={s.label} href={s.href} className="hover:text-foreground">
              {s.label}
            </a>
          ))}
          <a href={links.privacy} className="hover:text-foreground">
            Privacy
          </a>
          <a href={links.terms} className="hover:text-foreground">
            Terms
          </a>
        </nav>
      </div>
    </footer>
  );
}
