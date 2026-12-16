'use client';

import React, { useState } from 'react';
import GetDemoModal from '@/components/GetDemoModal';
import { GitHubStarLink } from '@/components/GitHubStarLink';
import { track, trackWebCtaClicked } from '@/lib/posthog';
import { SIGNUP_CTA_URL } from '@/lib/signup-cta';
import { SKY } from './GlassOrb';
import { Container, ghostBtn, primaryBtn } from './primitives';

/** Closing call to action, on a horizon that echoes the hero. */
export default function FinalCta() {
  const [demoOpen, setDemoOpen] = useState(false);
  return (
    <section className="relative w-full py-20 sm:py-28">
      <Container>
        <div className={`relative overflow-hidden rounded-lg px-4 py-16 text-center sm:px-6 sm:py-24 ${SKY}`}>
          {/* soft blue light from the corners */}
          <div className="relative mx-auto max-w-2xl rounded-md bg-background/95 px-6 py-12 sm:px-12">
            <h2 className="mx-auto max-w-2xl font-poppins text-[1.9rem]! font-normal! leading-[1.12]! tracking-[-0.03em]! text-foreground sm:text-[2.4rem]!">
              Take your MCP servers to production
            </h2>
            <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-muted-foreground sm:text-base">
              Open-source SDK. Enterprise-ready platform. Free to start, with a team behind you when you scale.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={SIGNUP_CTA_URL}
                onClick={() => {
                  track('core_product_cta_clicked', { source_page: '/', source_section: 'final_cta', cta_label: 'Start for free', destination: 'signup' });
                  try {
                    const url = new URL(SIGNUP_CTA_URL);
                    trackWebCtaClicked({ cta_id: 'final_cta_get_started', destination: `${url.origin}${url.pathname}`, source_page: '/', source_section: 'final_cta', cta_label: 'Start for free' });
                  } catch {
                    /* ignore */
                  }
                }}
                className={primaryBtn}
              >
                Start for free
              </a>
              <button
                type="button"
                onClick={() => {
                  track('get_demo_clicked', { source_page: '/', source_section: 'final_cta' });
                  setDemoOpen(true);
                }}
                className={ghostBtn}
              >
                Talk to an engineer
              </button>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
              <a
                href="https://docs.nitrostack.ai/quick-start"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('activation_docs_link_clicked', { source_page: '/', source_section: 'final_cta', link_text: 'Read the docs' })}
                className="hover:text-[#1366D6]"
              >
                Read the docs
              </a>
              <span aria-hidden className="h-4 w-px bg-foreground/15" />
              <GitHubStarLink
                className="group inline-flex items-center gap-1.5 text-muted-foreground hover:text-[#1366D6]"
                iconClassName="text-muted-foreground group-hover:text-[#1366D6]"
                labelClassName="text-muted-foreground group-hover:text-[#1366D6]"
                countClassName="text-muted-foreground group-hover:text-[#1366D6]"
                onClick={() => track('activation_github_clicked', { source_page: '/', source_section: 'final_cta' })}
              />
            </div>
          </div>
        </div>
      </Container>
      <GetDemoModal open={demoOpen} onOpenChange={setDemoOpen} sourcePage="/" sourceSection="final_cta" />
    </section>
  );
}
