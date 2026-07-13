'use client';

import { motion } from 'framer-motion';
import { EASE_OUT_EXPO } from '@/components/creator-pass/motion-primitives';
import type { PassProfile } from './types';
import PassCreatorBadgeCard from './PassCreatorBadgeCard';
import PassTopBar from './PassTopBar';
import GameButton from './GameButton';
import { CREATOR_EXTRA_CREDITS_ENABLED } from './pass-config';

export interface PassSuccessViewProps {
  profile: PassProfile;
  linkSent: boolean;
  isAvatarUpdating: boolean;
  onEditAvatar: () => void;
  onGetStarted: () => void;
  onReferral: () => void;
  onRestart: () => void;
}

export default function PassSuccessMobile({
  profile,
  linkSent,
  isAvatarUpdating,
  onEditAvatar,
  onGetStarted,
  onReferral,
  onRestart,
}: PassSuccessViewProps) {
  const firstName = profile.name.split(' ')[0];

  return (
    <>
      <PassTopBar onRestart={onRestart} />

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.06, ease: EASE_OUT_EXPO }}
        className="mx-auto mb-8 mt-8 max-w-md px-4 pt-2 text-center sm:mb-10 sm:mt-10 sm:px-5 sm:pt-3"
      >
        <h1
          className="pass-display text-[clamp(1.6rem,6.5vw,2.35rem)] leading-[1.05] text-white"
          style={{ textShadow: '0 0 60px rgba(5,163,253,0.35)' }}
        >
          You&apos;re in, {firstName}.
        </h1>
      </motion.div>

      <div className="mx-auto w-full max-w-[348px] px-4 sm:px-5">
        <PassCreatorBadgeCard
          key={profile.creatorId}
          profile={profile}
          revealOnMount
          onEditAvatar={onEditAvatar}
          isAvatarUpdating={isAvatarUpdating}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.42, ease: EASE_OUT_EXPO }}
        className="mx-auto mt-8 w-full px-4 sm:px-5"
      >
        <PassSuccessActions
          linkSent={linkSent}
          onGetStarted={onGetStarted}
          onReferral={onReferral}
        />
      </motion.div>
    </>
  );
}

export function PassSuccessActions({
  linkSent,
  onGetStarted,
  onReferral,
  className = '',
}: {
  linkSent: boolean;
  onGetStarted: () => void;
  onReferral: () => void;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="pass-desktop-footer-inner mx-auto flex w-full flex-col gap-3">
        {linkSent ? (
          <div
            className="flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-[12px] border border-white/20 bg-white/[0.06] font-poppins text-[16px] font-semibold text-white sm:text-[17px]"
            aria-live="polite"
          >
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path
                d="M3 8L6.5 11.5L13 4.5"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
            Link sent to email
          </div>
        ) : (
          <GameButton shine onClick={onGetStarted}>
            Get Started
          </GameButton>
        )}

        {CREATOR_EXTRA_CREDITS_ENABLED ? (
          <GameButton variant="secondary" onClick={onReferral}>
            Get 100M free tokens
          </GameButton>
        ) : (
          <p className="mt-1 rounded-[12px] border border-white/10 bg-white/[0.03] px-4 py-3 text-center font-poppins text-[13px] leading-relaxed text-white/55">
            Extra creator credits are paused for now. Download NitroStack Studio from your email
            and build with your free NitroStack credits.
          </p>
        )}
      </div>
    </div>
  );
}
