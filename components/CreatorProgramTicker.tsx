'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { track } from '@/lib/posthog';

const TICKER_MESSAGES = [
  'Free 100M Token. Join Now',
  'Get Free Deployments for MCP. Join Now',
  'Get $10,000 for Your MCP. Join Now',
] as const;

function TickerSegment({ message }: { message: string }) {
  const dot = message.lastIndexOf('. Join Now');
  const lead = dot >= 0 ? message.slice(0, dot + 1) : message;
  const hasCta = dot >= 0;

  return (
    <span className="flex shrink-0 items-center gap-5 px-5 text-[13px] font-medium tracking-wide text-white">
      <span>
        {lead}
        {hasCta ? (
          <>
            {' '}
            <span className="font-semibold">Join Now</span>
          </>
        ) : null}
      </span>
      <Plus className="size-3.5 shrink-0 opacity-70" strokeWidth={2.5} aria-hidden />
    </span>
  );
}

function buildTrack() {
  const repeats = 4;
  const items: ReactNode[] = [];

  for (let r = 0; r < repeats; r += 1) {
    TICKER_MESSAGES.forEach((message, i) => {
      items.push(<TickerSegment key={`${r}-${i}`} message={message} />);
    });
  }

  return items;
}

const trackItems = buildTrack();

export default function CreatorProgramTicker() {
  return (
    <Link
      href="/pass"
      onClick={() =>
        track('activation_creator_program_clicked', {
          source_page: '/',
          source_section: 'top_ticker',
        })
      }
      className="fixed inset-x-0 top-0 z-[70] flex h-9 cursor-pointer items-center overflow-hidden bg-[#1565D8] transition-colors hover:bg-[#1255B8]"
      aria-label="Join the NitroStack Creator program"
    >
      <div className="creator-ticker-track flex w-max items-center">
        {trackItems}
        <div aria-hidden="true" className="contents">
          {trackItems}
        </div>
      </div>
    </Link>
  );
}
