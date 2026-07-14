import React from 'react';
import Image from 'next/image';
import { Handshake } from 'lucide-react';

interface Partner {
  name: string;
  logo: string;
  blurb: string;
  href?: string;
}

const PARTNERS: Partner[] = [
  {
    name: 'WeKan Enterprise Solutions',
    logo: '/wekan-logo.png',
    blurb: 'Enterprise engineering partner powering mission-critical builds.',
    href: 'https://www.wekanenterprisesolutions.com/',
  },
  {
    name: 'MongoDB',
    logo: '/mongodb.png',
    blurb: 'The developer data platform behind our production workloads.',
    href: 'https://www.mongodb.com',
  },
];

/**
 * "Our Startup Partners" landing-page band. Showcases the strategic partners
 * backing NitroStack. Logos ship with their own dark backgrounds, so each sits
 * in a matching dark tile.
 */
export default function StartupPartners() {
  return (
    <section
      id="startup-partners"
      className="relative w-full overflow-hidden bg-background py-16 sm:py-20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          background:
            'radial-gradient(60% 50% at 50% 0%, rgba(24,124,244,0.12) 0%, transparent 70%)',
        }}
      />

      <div className="relative mx-auto w-full max-w-[1200px] px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 backdrop-blur-md">
            <Handshake className="h-3.5 w-3.5 text-[#9BD0FF]" aria-hidden />
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9BD0FF]">
              Our Startup Partners
            </span>
          </div>
          <h2 className="mt-5 font-poppins text-3xl font-bold leading-tight tracking-[-0.03em] text-foreground sm:text-4xl">
            Backed by the best in the ecosystem
          </h2>
          <p className="mx-auto mt-4 max-w-[46ch] font-poppins text-base leading-relaxed text-white/60">
            NitroStack works hand in hand with leading companies to build the
            future of MCP and agentic AI.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-5 sm:grid-cols-2">
          {PARTNERS.map((partner) => {
            const Card = (
              <div className="group flex h-full flex-col items-center gap-5 rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-center backdrop-blur-md transition-colors hover:border-[#05A3FD]/40 hover:bg-white/[0.05]">
                <div className="relative flex h-28 w-full items-center justify-center overflow-hidden rounded-2xl bg-black ring-1 ring-white/10">
                  <Image
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    fill
                    sizes="(max-width: 640px) 90vw, 320px"
                    className="object-contain p-6"
                  />
                </div>
                <div>
                  <p className="font-poppins text-lg font-semibold text-foreground">
                    {partner.name}
                  </p>
                  <p className="mt-2 font-poppins text-sm leading-relaxed text-white/55">
                    {partner.blurb}
                  </p>
                </div>
              </div>
            );

            return partner.href ? (
              <a
                key={partner.name}
                href={partner.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={partner.name}
                className="block h-full"
              >
                {Card}
              </a>
            ) : (
              <div key={partner.name} className="h-full">
                {Card}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
