import React from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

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
      className="relative w-full overflow-hidden py-20 sm:py-28"
    >

      <div className="relative mx-auto w-full max-w-[1140px] px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#1366D6] dark:text-[#7FB8FF]">Our startup partners</p>
          <h2 className="mt-3 font-poppins text-[1.9rem]! font-normal! leading-[1.12]! tracking-[-0.03em]! text-foreground sm:text-[2.4rem]!">
            Backed by ecosystem leaders
          </h2>
          <p className="mt-4 max-w-[48ch] font-poppins text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            NitroStack collaborates hand in hand with world-class platforms to power the future of MCP and agentic AI.
          </p>
        </div>

        {/* Partners Grid — flex-wrap + justify-center so any incomplete row
             (e.g. 5-column layout with 7 partners) stays centered. */}
        <div className="mt-12 flex flex-wrap gap-5">
          {PARTNERS.map((partner) => (
            <a
              key={partner.name}
              href={partner.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={partner.name}
              className="group relative flex w-full flex-col justify-between rounded-lg border border-border bg-card p-5 transition-all duration-300  hover:border-[#187CF4]/40 sm:basis-[calc((100%-1.25rem)/2)] lg:basis-[calc((100%-2.5rem)/3)] xl:basis-[calc((100%-5rem)/5)] dark:hover:border-[#05A3FD]/40"
            >
              <div>
                {/* Logo Box */}
                <div className="relative flex h-20 w-full items-center justify-center rounded-md border border-foreground/5 bg-foreground/[0.03] p-4 transition-all duration-300 group-hover:border-foreground/10 dark:border-white/5 dark:bg-white/[0.03] dark:group-hover:border-white/15">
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
                    <p className="font-poppins text-sm font-semibold text-foreground group-hover:text-[#1366D6] dark:group-hover:text-[#9BD0FF] transition-colors">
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
