'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Github, Mail, MapPin } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { DiscordIcon, LinkedinIcon, XIcon, YoutubeIcon } from '@/components/ui/icons';
import { track } from '@/lib/posthog';

export const footerData = {
  brand: { name: 'NitroStack', logo: '/assets/white_logo.png' },
  contact: { email: 'contact@nitrostack.ai', address: 'San Francisco, CA' },
};

export const socialLinks = [
  { icon: XIcon, label: 'X', href: 'https://x.com/nitrostackai' },
  { icon: Github, label: 'GitHub', href: 'https://github.com/nitrocloudofficial/nitrostack' },
  { icon: DiscordIcon, label: 'Discord', href: 'https://discord.gg/QkYesRzU4r' },
  { icon: YoutubeIcon, label: 'YouTube', href: 'https://www.youtube.com/@nitrostack' },
  { icon: LinkedinIcon, label: 'LinkedIn', href: 'https://linkedin.com/company/nitrostack-ai/' },
];

type FooterLinkItem = { text: string; href: string };

/** The same groups as the top nav, so visitors find things in the same place. */
const COLUMNS: { title: string; links: FooterLinkItem[] }[] = [
  {
    title: 'Product',
    links: [
      { text: 'SDK', href: '/sdk' },
      { text: 'Studio', href: '/studio' },
      { text: 'Cloud', href: '/cloud' },
      { text: 'Chat', href: '/nitrochat' },
      { text: 'MCP Workflow', href: '/mcp-workflow' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { text: 'Enterprise', href: '/#enterprise' },
      { text: 'Use cases', href: '/use-cases' },
      { text: 'Startups', href: '/startup-program' },
      { text: 'Compare', href: '/compare' },
      { text: 'Free POC', href: '/free-pocs' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { text: 'Documentation', href: 'https://docs.nitrostack.ai' },
      { text: 'Templates', href: '/templates' },
      { text: 'Blog', href: '/blog' },
      { text: 'Events', href: '/events' },
      { text: 'Customers', href: '/case-studies' },
    ],
  },
  {
    title: 'Community',
    links: [
      { text: 'MCP To The Moon', href: '/mcptothemoon' },
      { text: 'MoonPack', href: '/moonpack' },
      { text: 'Creator Pass', href: '/pass' },
      { text: 'University program', href: '/university' },
      { text: 'Students program', href: '/students-program' },
    ],
  },
];

const LEGAL: FooterLinkItem[] = [
  { text: 'Pricing', href: '/cloud/pricing' },
  { text: 'Contact', href: '/contact' },
  { text: 'Terms', href: '/terms' },
  { text: 'Privacy', href: '/privacy' },
  { text: 'DPA', href: '/dpa' },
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

/** Site footer: brand and contact, four link groups that mirror the nav, and the legal row. */
export default function LandingFooter() {
  const page = () => (typeof window !== 'undefined' ? window.location.pathname : '/');
  const onLink = (text: string, href: string) => {
    if (text === 'Documentation') track('activation_docs_link_clicked', { source_page: page(), source_section: 'footer', link_text: text });
    else track('footer_link_clicked', { source_page: page(), source_section: 'footer', link_text: text, destination: href });
  };

  return (
    <footer className="relative w-full overflow-hidden border-t border-border bg-background font-poppins">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-px w-[60%] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#187CF4]/60 to-transparent" />
      <div className="mx-auto w-full max-w-[1320px] px-5 pb-8 pt-14 sm:px-8 lg:px-10 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_2.2fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="relative h-8 w-8">
                <Image src={footerData.brand.logo} alt="NitroStack logo" fill sizes="32px" className="rounded-full object-contain invert dark:invert-0" />
              </span>
              <span className="text-xl font-medium text-foreground">{footerData.brand.name}</span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              The production MCP platform for engineering teams and enterprises.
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
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#187CF4]/[0.07] text-foreground/70 transition-colors hover:bg-[#187CF4] hover:text-white dark:bg-white/[0.06]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8 space-y-2 text-sm text-muted-foreground">
              <a href={`mailto:${footerData.contact.email}`} className="flex items-center gap-2 hover:text-[#1366D6] dark:hover:text-[#7FB8FF]">
                <Mail className="h-4 w-4 text-[#1366D6] dark:text-[#7FB8FF]" /> {footerData.contact.email}
              </a>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#1366D6] dark:text-[#7FB8FF]" /> {footerData.contact.address}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <p className="text-sm font-medium text-foreground">{col.title}</p>
                <ul className="mt-4 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.text}>
                      <FooterLink href={l.href} text={l.text} onClick={() => onLink(l.text, l.href)} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <a
          href="https://docs.nitrostack.ai/quick-start"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track('activation_docs_link_clicked', { source_page: page(), source_section: 'footer_band', link_text: 'Quickstart' })}
          className="group mt-14 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#187CF4]/[0.06] px-6 py-5 transition-colors hover:bg-[#187CF4]/[0.1] sm:flex-row sm:items-center dark:bg-[#187CF4]/[0.1] dark:hover:bg-[#187CF4]/[0.16]"
        >
          <span>
            <span className="block text-[15px] font-medium text-foreground">New to NitroStack?</span>
            <span className="mt-0.5 block text-sm text-muted-foreground">Run your first MCP server locally in five minutes with the quickstart.</span>
          </span>
          <span className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-[#1366D6] px-5 font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-white transition-colors group-hover:bg-[#0F56B8]">
            Open the quickstart <ArrowUpRight className="h-4 w-4" />
          </span>
        </a>

        <div className="mt-10 flex flex-col items-center gap-4 border-t border-border pt-6 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} {footerData.brand.name}. All rights reserved.</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {LEGAL.map((l) => (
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
