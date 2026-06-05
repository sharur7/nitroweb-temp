'use client';

import { useMemo } from 'react';
import { pickDisclaimer } from './mock-data';
import GameButton from './GameButton';

interface StickyPassCTAProps {
  onClaim: () => void;
}

export default function StickyPassCTA({ onClaim }: StickyPassCTAProps) {
  const disclaimer = useMemo(() => pickDisclaimer(), []);

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.08] bg-[#06070A]/92 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl sm:px-5"
      role="region"
      aria-label="Claim creator pass"
    >
      <div className="pass-desktop-footer-inner">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 -top-8 h-8 bg-gradient-to-t from-[#06070A] to-transparent"
        />
        <GameButton onClick={onClaim}>Claim Your Creator Pass</GameButton>
        <p className="mt-2 text-center text-[11px] leading-snug text-white/40">{disclaimer}</p>
      </div>
    </div>
  );
}
