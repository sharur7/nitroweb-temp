import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import PageShell from '@/components/PageShell';
import { XIcon, LinkedinIcon } from '@/components/ui/icons';

export const metadata: Metadata = {
  title: 'Follow NitroStack | Hackathon Socials',
  description:
    'Join the NitroStack community on LinkedIn and X for hackathon updates, launches, and behind-the-scenes from the MCP to the Moon hackathon.',
  openGraph: {
    title: 'Follow NitroStack | Hackathon Socials',
    description:
      'Join the NitroStack community on LinkedIn and X for hackathon updates and launches.',
  },
};

const socials = [
  {
    label: 'LinkedIn',
    handle: 'NitroStack',
    description: 'Product launches, hackathon recaps, and company updates.',
    href: 'https://linkedin.com/company/nitrostack-ai/',
    Icon: LinkedinIcon,
    accent: 'from-[#187CF4]/20',
  },
  {
    label: 'X',
    handle: '@nitrostackai',
    description: 'Real-time announcements, threads, and community shout-outs.',
    href: 'https://x.com/nitrostackai',
    Icon: XIcon,
    accent: 'from-white/10',
  },
];

export default function HackathonSocialsPage() {
  return (
    <PageShell>
      <main className="relative mx-auto flex min-h-[70vh] w-full max-w-3xl flex-col items-center px-5 py-16 sm:py-24">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-signal-blue">
          <Sparkles className="h-3.5 w-3.5" />
          NitroStack Community
        </div>
        <h1 className="text-center text-3xl font-extrabold tracking-tight sm:text-4xl">
          Stay in the loop
        </h1>
        <p className="mt-3 max-w-xl text-center text-sm text-muted-foreground sm:text-base">
          Follow NitroStack to catch hackathon updates, winner announcements, and
          everything we&apos;re building. Tap in below.
        </p>

        <div className="mt-10 grid w-full gap-4 sm:grid-cols-2">
          {socials.map(({ label, handle, description, href, Icon, accent }) => (
            <Link
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-b ${accent} to-transparent p-6 transition hover:border-signal-blue/50`}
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
              <p className="mt-4 text-sm text-muted-foreground">{description}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-signal-blue">
                Follow
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>

        <p className="mt-10 text-center text-xs text-muted-foreground">
          Building with the community?{' '}
          <Link
            href="/hackathon-socials/mcptothemoon"
            className="font-semibold text-signal-blue hover:underline"
          >
            Follow MCP to the Moon →
          </Link>
        </p>
      </main>
    </PageShell>
  );
}
