import Image from "next/image";
import { links, siteConfig } from "@/app/free-mcp-poc/site";
import { SIGNUP_CTA_URL } from "@/lib/signup-cta";
import { competitors } from "./competitors";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--cm-line)] bg-[color-mix(in_srgb,var(--cm-bg)_88%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 lg:px-8">
        <a href={links.nitrostack} className="flex items-center gap-2.5 font-semibold text-[var(--cm-ink)] no-underline">
          <Image src="/logo.png" alt="NitroStack" width={28} height={28} />
          NitroStack
        </a>
        <nav className="flex items-center gap-5 text-sm">
          <a href="/compare" className="hidden text-[var(--cm-muted)] no-underline sm:inline">
            Compare
          </a>
          <a href="/mcp-servers" className="hidden text-[var(--cm-muted)] no-underline md:inline">
            MCP servers
          </a>
          <a href={SIGNUP_CTA_URL} className="cm-btn !py-2 !px-3.5 text-sm">
            Sign up
          </a>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-[var(--cm-line)]">
      <div className="mx-auto max-w-6xl px-5 py-10 lg:px-8">
        <p className="cm-kicker">Compare</p>
        <nav className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {competitors.map((item) => (
            <a key={item.slug} href={`/compare/${item.slug}`}>
              {item.name}
            </a>
          ))}
        </nav>
        <div className="mt-8 flex flex-col gap-4 text-sm text-[var(--cm-muted)] md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} NitroStack ·{" "}
            <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>
          </p>
          <nav className="flex flex-wrap gap-x-5 gap-y-2">
            <a href="/mcp-servers">MCP servers</a>
            <a href="/code-mode">Code Mode</a>
            <a href={links.docs}>Docs</a>
            <a href={links.github}>GitHub</a>
            <a href={links.privacy}>Privacy</a>
            <a href={links.terms}>Terms</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
