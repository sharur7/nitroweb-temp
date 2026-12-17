import { ScrollFillText } from '@/components/landing/ScrollTone';
import React from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { BLUE_WASHES } from '@/components/landing/primitives';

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
 * "Our startup partners": a centred intro, then partner cards on a blue panel.
 * Rows are centred (4 + 3 on wide screens) so the last row never hangs left.
 * Logos render solid black in light mode and white in dark mode.
 */
export default function StartupPartners() {
  return (
    <section id="startup-partners" className="relative w-full overflow-hidden py-16 sm:py-24 lg:py-28">
      <span aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-px w-full max-w-[1320px] -translate-x-1/2 bg-border" />
      <div className="relative mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#1366D6] dark:text-[#7FB8FF]">Our startup partners</p>
          <h2 className="mt-3 font-poppins text-[1.9rem]! font-normal! leading-[1.12]! tracking-[-0.03em]! text-foreground sm:text-[2.4rem]!">
            <ScrollFillText text="Backed by ecosystem leaders" />
          </h2>
          <p className="mx-auto mt-4 max-w-[48ch] font-poppins text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            NitroStack works hand in hand with world-class platforms to power the future of MCP and agentic AI.
          </p>
        </div>

        <div className={`mt-12 rounded-2xl p-4 sm:p-8 lg:p-10 ${BLUE_WASHES[1]}`}>
          <ul className="flex flex-wrap justify-center gap-3 sm:gap-5">
            {PARTNERS.map((partner) => (
              <li key={partner.name} className="w-[calc((100%-0.75rem)/2)] sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)] xl:w-[calc((100%-3.75rem)/4)]">
                <a
                  href={partner.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={partner.name}
                  className="group flex h-full flex-col rounded-xl bg-white/85 p-3.5 backdrop-blur sm:p-5 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white dark:bg-white/[0.06] dark:hover:bg-white/[0.1]"
                >
                  <span className="flex h-12 items-center justify-center sm:h-16">
                    <Image
                      src={partner.logo}
                      alt={`${partner.name} logo`}
                      width={160}
                      height={48}
                      className="h-6 w-auto max-w-[110px] object-contain sm:h-8 sm:max-w-[140px] opacity-80 brightness-0 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100 dark:invert"
                    />
                  </span>
                  <span className="mt-3 flex items-center justify-between border-t border-[#187CF4]/10 pt-3 sm:mt-4 sm:pt-4 dark:border-white/10">
                    <span className="font-poppins text-sm font-medium text-foreground transition-colors group-hover:text-[#1366D6] dark:group-hover:text-[#9BD0FF]">{partner.name}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#1366D6] opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:text-[#7FB8FF]" />
                  </span>
                  <span className="mt-1.5 hidden font-poppins text-xs leading-relaxed text-muted-foreground sm:block">{partner.blurb}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
