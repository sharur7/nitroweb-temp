import React from 'react';
import Image from 'next/image';
import { Handshake, ArrowUpRight } from 'lucide-react';

interface Partner {
  name: string;
  logo: string;
  blurb: string;
  href: string;
}

const PARTNERS: Partner[] = [
  {
    name: 'WeKan Enterprise',
    logo: '/assets/startup-partners/wekan-svg.svg',
    blurb: 'Enterprise engineering partner powering mission-critical AI builds.',
    href: 'https://www.wekanenterprisesolutions.com/',
  },
  {
    name: 'MongoDB',
    logo: '/assets/startup-partners/MongoDB_White.svg',
    blurb: 'Developer data platform powering high-performance workloads.',
    href: 'https://www.mongodb.com',
  },
  {
    name: 'CircleCI',
    logo: '/assets/startup-partners/circleci-svgrepo-com.svg',
    blurb: 'Continuous integration and pipeline automation platform.',
    href: 'https://circleci.com',
  },
  {
    name: 'PostHog',
    logo: '/assets/startup-partners/posthog-logo-black.svg',
    blurb: 'Product analytics & feature management suite for developers.',
    href: 'https://posthog.com',
  },
  {
    name: 'Pulumi',
    logo: '/assets/startup-partners/pulumi-logo-horizontal-color-dark.svg',
    blurb: 'Infrastructure as Code platform enabling cloud automation.',
    href: 'https://www.pulumi.com',
  },
  {
    name: 'Cloudflare',
    logo: '/assets/startup-partners/cloudflare-ar21.svg',
    blurb: 'Global edge network powering performance, security, and delivery.',
    href: 'https://www.cloudflare.com',
  },
  {
    name: 'Google Cloud',
    logo: '/assets/startup-partners/gcp-svgrepo-com.svg',
    blurb: 'Cloud infrastructure and AI services fueling scalable workloads.',
    href: 'https://cloud.google.com',
  },
];

/**
 * "Our Startup Partners" landing page component.
 * Displays partner logos using theme-adaptive Black & White SVG rendering
 * (Solid Black in Light Mode, Pure White in Dark Mode) inside premium glassmorphic tiles.
 */
export default function StartupPartners() {
  return (
    <section
      id="startup-partners"
      className="relative w-full overflow-hidden bg-background py-16 sm:py-24 border-t border-border/40"
    >
      {/* Background ambient lighting */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(60% 50% at 50% 0%, rgba(24,124,244,0.1) 0%, transparent 75%)',
        }}
      />

      <div className="relative mx-auto w-full max-w-[1280px] px-4 sm:px-6">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-foreground/[0.03] px-3.5 py-1.5 backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04]">
            <Handshake className="h-3.5 w-3.5 text-[#187CF4] dark:text-[#9BD0FF]" aria-hidden />
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#187CF4] dark:text-[#9BD0FF]">
              Our Startup Partners
            </span>
          </div>
          <h2 className="mt-5 font-poppins text-3xl font-bold leading-tight tracking-[-0.03em] text-foreground sm:text-4xl">
            Backed by ecosystem leaders
          </h2>
          <p className="mx-auto mt-4 max-w-[48ch] font-poppins text-base leading-relaxed text-foreground/60 dark:text-white/60">
            NitroStack collaborates hand in hand with world-class platforms to power the future of MCP and agentic AI.
          </p>
        </div>

        {/* Partners Grid — flex-wrap + justify-center so any incomplete row
             (e.g. 5-column layout with 7 partners) stays centered. */}
        <div className="mx-auto mt-12 flex flex-wrap justify-center gap-5">
          {PARTNERS.map((partner) => (
            <a
              key={partner.name}
              href={partner.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={partner.name}
              className="group relative flex w-full flex-col justify-between rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#187CF4]/40 hover:bg-foreground/[0.04] hover:shadow-xl hover:shadow-[#187CF4]/5 sm:basis-[calc((100%-1.25rem)/2)] lg:basis-[calc((100%-2.5rem)/3)] xl:basis-[calc((100%-5rem)/5)] dark:border-white/10 dark:bg-white/[0.02] dark:hover:border-[#05A3FD]/40 dark:hover:bg-white/[0.05]"
            >
              <div>
                {/* Logo Box */}
                <div className="relative flex h-20 w-full items-center justify-center rounded-xl border border-foreground/5 bg-foreground/[0.03] p-4 transition-all duration-300 group-hover:border-foreground/10 dark:border-white/5 dark:bg-white/[0.03] dark:group-hover:border-white/15">
                  <Image
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    width={160}
                    height={48}
                    className="h-9 w-auto max-w-[140px] object-contain brightness-0 dark:invert opacity-75 transition-all duration-300 group-hover:opacity-100 group-hover:scale-105"
                  />
                </div>

                {/* Partner Info */}
                <div className="mt-4">
                  <div className="flex items-center justify-between">
                    <p className="font-poppins text-sm font-semibold text-foreground group-hover:text-[#187CF4] dark:group-hover:text-[#9BD0FF] transition-colors">
                      {partner.name}
                    </p>
                    <ArrowUpRight className="h-4 w-4 text-foreground/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:text-white/40" />
                  </div>
                  <p className="mt-1.5 font-poppins text-xs leading-relaxed text-foreground/60 dark:text-white/60">
                    {partner.blurb}
                  </p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
