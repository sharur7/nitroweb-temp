'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { data, productLinks, programLinks, resourceLinks, socialLinks } from '@/components/Footer';
import { track } from '@/lib/posthog';

const companyLinks = [
  { text: 'Pricing', href: '/cloud/pricing' },
  { text: 'Customers', href: '/case-studies' },
  { text: 'Compare', href: '/compare' },
  { text: 'Startup program', href: '/startup-program' },
  { text: 'Free POC', href: '/free-pocs' },
  { text: 'Enterprise contact', href: 'https://cloud.nitrostack.ai/contact' },
];

function FooterLink({ href, text, onClick }: { href: string; text: string; onClick?: () => void }) {
  const external = href.startsWith('http') || href.startsWith('mailto:');
  const cls = 'text-sm text-muted-foreground transition-colors hover:text-[#1366D6] dark:hover:text-[#7FB8FF]';
  if (external) {
    const newTab = href.startsWith('http') && !href.includes('cloud.nitrostack.ai');
    return (
      <a href={href} onClick={onClick} className={cls} {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {text}
      </a>
    );
  }
  return (
    <Link href={href} onClick={onClick} className={cls}>
      {text}
    </Link>
  );
}

function Column({ title, links, onClick }: { title: string; links: { text: string; href: string }[]; onClick?: (text: string, href: string) => void }) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-[0.14em] text-foreground/50">{title}</p>
      <ul className="mt-5 space-y-3">
        {links.map((l) => (
          <li key={l.text}>
            <FooterLink href={l.href} text={l.text} onClick={onClick ? () => onClick(l.text, l.href) : undefined} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Landing-page footer. Same links as the site footer, laid out for the landing page. */
export default function LandingFooter() {
  const page = () => (typeof window !== 'undefined' ? window.location.pathname : '/');

  return (
    <footer className="relative w-full overflow-hidden border-t border-border bg-[#FAFBFD] dark:bg-background">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-px w-[60%] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#187CF4]/60 to-transparent" />
      <div className="mx-auto w-full max-w-[1140px] px-5 pb-8 pt-16 sm:px-8 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_2fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="relative h-8 w-8">
                <Image src={data.brand.logo} alt="NitroStack logo" fill sizes="32px" className="rounded-full object-contain invert dark:invert-0" />
              </span>
              <span className="text-xl font-medium text-foreground">{data.brand.name}</span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              The production MCP platform for engineering teams and enterprises. Build, test, deploy, and ship MCP servers your company can run on.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    onClick={() => {
                      if (label === 'GitHub') track('activation_github_clicked', { source_page: page(), source_section: 'footer' });
                    }}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-foreground/[0.05] text-foreground/70 transition-colors hover:bg-[#187CF4]/10 hover:text-[#1366D6] dark:bg-white/[0.06]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8 space-y-2 text-sm text-muted-foreground">
              <a href={`mailto:${data.contact.email}`} className="flex items-center gap-2 hover:text-[#1366D6]">
                <Mail className="h-4 w-4" /> {data.contact.email}
              </a>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4" /> {data.contact.address}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            <Column title="Product" links={productLinks} />
            <Column
              title="Resources"
              links={resourceLinks}
              onClick={(text) => {
                if (text === 'Documentation') track('activation_docs_link_clicked', { source_page: page(), source_section: 'footer', link_text: 'Documentation' });
                else if (text === 'GitHub') track('activation_github_clicked', { source_page: page(), source_section: 'footer' });
              }}
            />
            <Column
              title="Programs"
              links={programLinks}
              onClick={(text, href) => track('footer_program_link_clicked', { source_page: page(), source_section: 'footer', link_text: text, destination: href })}
            />
            <Column title="Company" links={companyLinks} />
          </div>
        </div>

        <a
          href="https://docs.nitrostack.ai/quick-start"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track('activation_docs_link_clicked', { source_page: page(), source_section: 'footer_band', link_text: 'Quickstart' })}
          className="group mt-14 flex flex-col items-start justify-between gap-4 rounded-lg border border-border bg-white px-6 py-5 transition-colors hover:border-[#187CF4]/40 sm:flex-row sm:items-center dark:bg-white/[0.02]"
        >
          <span>
            <span className="block text-[15px] text-foreground">New to NitroStack?</span>
            <span className="mt-0.5 block text-sm text-muted-foreground">Run your first MCP server locally in five minutes with the quickstart.</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-md bg-[#1366D6] px-4 py-2 font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-white transition-colors group-hover:bg-[#0F56B8]">
            Open the quickstart <ArrowUpRight className="h-4 w-4" />
          </span>
        </a>

        <div className="mt-10 flex flex-col items-center gap-4 border-t border-border pt-6 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <p className="text-sm text-muted-foreground">&copy; 2026 {data.brand.name}. All rights reserved.</p>
          </div>
          <div className="flex items-center gap-5">
            {[
              { text: 'Terms', href: '/terms' },
              { text: 'Privacy', href: '/privacy' },
              { text: 'DPA', href: '/dpa' },
            ].map((l) => (
              <FooterLink key={l.text} href={l.href} text={l.text} />
            ))}
          </div>
        </div>
      </div>

      {/* oversized wordmark fading into the bottom edge */}
      <p aria-hidden className="pointer-events-none select-none bg-gradient-to-b from-[#187CF4]/35 via-[#187CF4]/12 to-transparent bg-clip-text pb-2 text-center font-poppins text-[22vw] font-medium leading-[0.85] tracking-[-0.06em] text-transparent lg:text-[15rem] dark:from-[#7FB8FF]/30 dark:via-[#187CF4]/10">
        NitroStack
      </p>
    </footer>
  );
}
