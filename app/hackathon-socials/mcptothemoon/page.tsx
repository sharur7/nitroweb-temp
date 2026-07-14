import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Rocket } from 'lucide-react';
import PageShell from '@/components/PageShell';
import { XIcon, LinkedinIcon, InstagramIcon } from '@/components/ui/icons';

export const metadata: Metadata = {
  title: 'Follow MCP to the Moon | Hackathon Socials',
  description:
    'Join the MCP to the Moon community on LinkedIn, Instagram, and X — builders shipping the next generation of Model Context Protocol apps.',
  openGraph: {
    title: 'Follow MCP to the Moon | Hackathon Socials',
    description:
      'Join the MCP to the Moon community on LinkedIn, Instagram, and X.',
  },
};

const socials = [
  {
    label: 'LinkedIn',
    handle: 'McpToTheMoon',
    description: 'Community updates, challenges, and builder spotlights.',
    href: 'https://www.linkedin.com/company/mcptothemoon/',
    Icon: LinkedinIcon,
    accent: 'from-[#187CF4]/20',
  },
  {
    label: 'Instagram',
    handle: '@mcptothemoon',
    description: 'Behind-the-scenes, reels, and event highlights.',
    href: 'https://www.instagram.com/mcptothemoon',
    Icon: InstagramIcon,
    accent: 'from-pink-500/20',
  },
  {
    label: 'X',
    handle: '@mcptothemoon',
    description: 'Live updates, threads, and MCP conversations.',
    href: 'https://x.com/mcptothemoon',
    Icon: XIcon,
    accent: 'from-white/10',
  },
];

export default function McpToTheMoonSocialsPage() {
  return (
    <PageShell>
      <main className="relative mx-auto flex min-h-[70vh] w-full max-w-4xl flex-col items-center px-5 py-16 sm:py-24">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-signal-blue">
          <Rocket className="h-3.5 w-3.5" />
          MCP to the Moon
        </div>
        <h1 className="text-center text-3xl font-extrabold tracking-tight sm:text-4xl">
          Build with the community
        </h1>
        <p className="mt-3 max-w-xl text-center text-sm text-muted-foreground sm:text-base">
          MCP to the Moon is a community for builders working with the Model
          Context Protocol. Follow along and come build with us.
        </p>

        <div className="mt-10 grid w-full gap-4 sm:grid-cols-3">
          {socials.map(({ label, handle, description, href, Icon, accent }) => (
            <Link
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative flex flex-col overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-b ${accent} to-transparent p-6 transition hover:border-signal-blue/50`}
            >
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl border border-border/60 bg-background/60 text-foreground">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="min-w-0">
                  <p className="text-lg font-bold text-foreground">{label}</p>
                  <p className="truncate text-sm text-muted-foreground">
                    {handle}
                  </p>
                </div>
              </div>
              <p className="mt-4 flex-1 text-sm text-muted-foreground">
                {description}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-signal-blue">
                Follow
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>

        <p className="mt-10 text-center text-xs text-muted-foreground">
          Looking for NitroStack?{' '}
          <Link
            href="/hackathon-socials"
            className="font-semibold text-signal-blue hover:underline"
          >
            Follow NitroStack →
          </Link>
        </p>
      </main>
    </PageShell>
  );
}
