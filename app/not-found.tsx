import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/PageShell';
import { Button } from '@/components/ui/button';
import { Home, BookOpen, Layers, Sparkles, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The requested page could not be found. Explore NitroStack documentation, use cases, or templates.',
};

const SUGGESTED_LINKS = [
  {
    title: 'Platform Overview',
    description: 'Explore the full-stack developer platform for Model Context Protocol.',
    href: '/',
    icon: Home,
    tag: 'Home',
  },
  {
    title: 'Documentation',
    description: 'Read quickstart guides, TypeScript SDK references, and tutorials.',
    href: 'https://docs.nitrostack.ai',
    icon: BookOpen,
    tag: 'Docs',
    external: true,
  },
  {
    title: 'Use Cases & Stories',
    description: 'Explore how production teams build and deploy custom MCP servers.',
    href: '/use-cases',
    icon: Layers,
    tag: 'Use Cases',
  },
  {
    title: 'MCP Server Templates',
    description: 'Browse ready-to-use community servers and quickstart configurations.',
    href: '/templates',
    icon: Sparkles,
    tag: 'Templates',
  },
];

export default function NotFound() {
  return (
    <PageShell>
      <main className="relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-4 pb-24 pt-32 sm:px-6">
        {/* Subtle background glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-signal-blue/10 blur-[120px]"
        />

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <div className="mb-8 inline-flex items-center gap-3.5 rounded-full border border-border/80 bg-muted/80 px-7 py-3 font-poppins text-base font-bold uppercase tracking-wider text-signal-blue shadow-sm backdrop-blur sm:px-8 sm:py-3.5 sm:text-lg">
            <span className="text-signal-blue">404 Error</span>
            <span aria-hidden className="text-foreground/30">•</span>
            <span className="text-foreground/80 font-semibold">Page Not Found</span>
          </div>

          <h1 className="font-poppins text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl md:text-7xl">
            Lost in the MCP matrix?
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-foreground/60 sm:text-lg">
            The page you are looking for does not exist, has been moved, or the link had a typo.
            Use the links below to find your way back.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" className="rounded-full bg-[#187CF4] px-6 font-semibold text-white hover:bg-[#1565D8]">
              <Link href="/">
                <Home className="mr-2 h-4 w-4" />
                Back to Home
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full border-border bg-card px-6 font-semibold text-foreground hover:bg-muted">
              <Link href="https://docs.nitrostack.ai" target="_blank" rel="noopener noreferrer">
                <BookOpen className="mr-2 h-4 w-4" />
                Browse Documentation
              </Link>
            </Button>
          </div>
        </div>

        {/* Quick Nav Grid */}
        <div className="relative z-10 mx-auto mt-16 w-full max-w-4xl">
          <h2 className="mb-6 text-center font-poppins text-xs font-bold uppercase tracking-widest text-foreground/40">
            Suggested Destinations
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {SUGGESTED_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group relative flex flex-col justify-between rounded-2xl border border-border bg-card/60 p-5 transition-all hover:border-[#187CF4]/50 hover:bg-card hover:shadow-lg hover:shadow-signal-blue/5"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-muted/80 text-foreground transition-colors group-hover:border-signal-blue/40 group-hover:text-signal-blue">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-border bg-muted/60 px-2.5 py-0.5 font-poppins text-[10px] font-semibold uppercase tracking-wider text-foreground/50">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="font-poppins text-base font-bold text-foreground transition-colors group-hover:text-signal-blue">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 font-poppins text-xs leading-relaxed text-foreground/50">
                    {item.description}
                  </p>
                </div>
                <div className="mt-4 flex items-center text-xs font-bold text-foreground/60 transition-colors group-hover:text-signal-blue">
                  <span>Visit section</span>
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </PageShell>
  );
}
