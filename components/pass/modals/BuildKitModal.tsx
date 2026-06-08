'use client';

import PixelGateReveal from '../PixelGateReveal';
import GameButton from '../GameButton';
import {
  ModalContent,
  ModalHeadline,
  ModalJourneyFlow,
  ModalLead,
  ModalTopPill,
} from './ModalJourneyFlow';
import PassModalShell from './PassModalShell';

interface BuildKitModalProps {
  onClose: () => void;
  onLinkSent: () => void;
}

const DESKTOP_STEPS = [
  { icon: 'mobile' as const, label: 'Now', hint: 'You are here on mobile' },
  { icon: 'mail' as const, label: 'Email', hint: 'Starter kit lands in your inbox' },
  { icon: 'desktop' as const, label: 'Desktop', hint: 'Pick up where you left off' },
];

export default function BuildKitModal({ onClose, onLinkSent }: BuildKitModalProps) {
  const handleSend = () => {
    onLinkSent();
    onClose();
  };

  return (
    <PassModalShell onClose={onClose} ariaLabelledBy="build-kit-modal-title" maxWidthClass="max-w-md">
      <PixelGateReveal maskColor="#0A0B10" borderRadius={24}>
        <div className="relative overflow-hidden rounded-[24px] border border-white/[0.08] bg-[#0A0B10]/95">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#05A3FD]/50 to-transparent"
          />

          <ModalTopPill>Creator Pass Activated</ModalTopPill>

          <ModalJourneyFlow steps={[...DESKTOP_STEPS]} />

          <ModalContent>
            <ModalHeadline id="build-kit-modal-title">Your Starter Kit is ready</ModalHeadline>
            <ModalLead>
              We&apos;ll send 1M tokens and free deployments to your mail. Open it when you&apos;re
              back at your desk.
            </ModalLead>

            <div className="mt-8">
              <GameButton onClick={handleSend} shine>
                Send Me The Link
              </GameButton>
            </div>
          </ModalContent>
        </div>
      </PixelGateReveal>
    </PassModalShell>
  );
}
