'use client';

import { useState } from 'react';
import PixelGateReveal from '../PixelGateReveal';
import GameButton from '../GameButton';
import { usePassBrand } from '../PassBrandProvider';
import {
  ModalContent,
  ModalDescription,
  ModalHeadline,
  ModalJourneyFlow,
  ModalTopPill,
} from './ModalJourneyFlow';
import PassModalShell from './PassModalShell';

interface ReferralModalProps {
  referralCode: string;
  referralUrl: string;
  tokenCredits: number;
  referralCount: number;
  onCopyLink: () => void | Promise<void>;
  onClose: () => void;
}

const REFERRAL_STEPS = [
  { icon: 'share' as const, label: 'Share', hint: 'Send your invite link' },
  { icon: 'users' as const, label: 'Join', hint: 'Builders sign up through you' },
  { icon: 'tokens' as const, label: 'Earn 1M', hint: 'Earn 1M tokens' },
];

export default function ReferralModal({
  referralUrl,
  onCopyLink,
  onClose,
}: ReferralModalProps) {
  const [copied, setCopied] = useState(false);
  const brand = usePassBrand();
  const canNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const handleCopy = async () => {
    await onCopyLink();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    if (canNativeShare) {
      try {
        await navigator.share({
          title: brand.name,
          text: `Join me on ${brand.name} and build MCP apps.`,
          url: referralUrl,
        });
        return;
      } catch {
        /* user cancelled or share failed */
      }
    }
    await handleCopy();
  };

  return (
    <PassModalShell onClose={onClose} ariaLabelledBy="referral-modal-title" maxWidthClass="max-w-md">
      <PixelGateReveal maskColor="#0A0B10" borderRadius={24}>
        <div className="relative overflow-hidden rounded-[24px] border border-white/[0.08] bg-[#0A0B10]/95">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#05A3FD]/50 to-transparent"
          />

          <ModalTopPill>Free 100M Tokens</ModalTopPill>

          <ModalJourneyFlow steps={[...REFERRAL_STEPS]} />

          <ModalContent>
            <ModalHeadline id="referral-modal-title">
              Get unfair advantage for your MCP
            </ModalHeadline>

            <ModalDescription>Earn 1M tokens</ModalDescription>

            <div className="mt-8">
              {canNativeShare ? (
                <GameButton onClick={handleShare} shine>
                  Share My Link
                </GameButton>
              ) : (
                <GameButton onClick={handleCopy} shine>
                  {copied ? 'Copied!' : 'Copy Invite Link'}
                </GameButton>
              )}

              <button
                type="button"
                onClick={onClose}
                className="mt-[1.23rem] min-h-[33px] w-full font-poppins text-[12.65px] font-medium text-white/35 transition-colors hover:text-white/55"
              >
                Close
              </button>
            </div>
          </ModalContent>
        </div>
      </PixelGateReveal>
    </PassModalShell>
  );
}
