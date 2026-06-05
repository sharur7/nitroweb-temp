'use client';

import { useCallback, useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { EASE_OUT_EXPO } from '@/components/creator-pass/motion-primitives';
import { useDeviceMotion } from '@/lib/use-device-motion';
import { formatTokenCredits } from '@/lib/creators-api';
import { buildPassReferralUrl } from '@/lib/creators-pass-data';
import type { PassProfile } from './types';
import PassCreatorBadgeCard from './PassCreatorBadgeCard';
import BuildKitModal from './modals/BuildKitModal';
import ReferralModal from './modals/ReferralModal';
import PassAvatarModal, { type PassAvatarUpdate } from './modals/PassAvatarModal';
import PassTopBar from './PassTopBar';
import GameButton from './GameButton';

interface PassSuccessProps {
  profile: PassProfile;
  onAvatarUpdated: (update: PassAvatarUpdate) => void;
  onRestart: () => void;
}

export default function PassSuccess({
  profile,
  onAvatarUpdated,
  onRestart,
}: PassSuccessProps) {
  const reduce = useReducedMotion();
  const { preferLightMotion } = useDeviceMotion();
  const [showBuildKit, setShowBuildKit] = useState(false);
  const [showReferral, setShowReferral] = useState(false);
  const [showAvatarModal, setShowAvatarModal] = useState(false);
  const [isAvatarUpdating, setIsAvatarUpdating] = useState(false);

  const referralUrl = useMemo(() => {
    if (typeof window === 'undefined') {
      return buildPassReferralUrl(profile.referralId);
    }
    return buildPassReferralUrl(profile.referralId, window.location.origin);
  }, [profile.referralId]);

  const tokenLabel = formatTokenCredits(profile.pendingTokenCredits);

  const handleCopyReferral = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(referralUrl);
    } catch {
      /* clipboard unavailable */
    }
  }, [referralUrl]);

  return (
    <div className="relative flex min-h-[100svh] w-full flex-col overflow-x-hidden bg-[#06070A] pb-12">
      <div className="pass-success-shell flex flex-1 flex-col">
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div
          className="absolute left-1/2 top-0 h-[70vh] w-[90vw] -translate-x-1/2"
          style={{
            background:
              'radial-gradient(55% 50% at 50% 0%, rgba(5,163,253,0.22) 0%, transparent 70%)',
          }}
        />
        {!reduce && !preferLightMotion && (
          <>
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="absolute left-1/2 top-[28%] h-48 w-48 -translate-x-1/2 rounded-full border border-[#05A3FD]/20"
                animate={{ scale: [1, 2.2, 1], opacity: [0.35, 0, 0.35] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeOut',
                  delay: i * 1.4,
                }}
              />
            ))}
          </>
        )}
      </div>

      <PassTopBar />

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.06, ease: EASE_OUT_EXPO }}
        className="mx-auto mb-6 max-w-md px-4 text-center sm:px-5"
      >
        <h1
          className="pass-display text-[clamp(1.6rem,6.5vw,2.35rem)] leading-[1.05] text-white"
          style={{ textShadow: '0 0 60px rgba(5,163,253,0.35)' }}
        >
          You&apos;re in, {profile.name.split(' ')[0]}.
        </h1>
      </motion.div>

      <div className="mx-auto w-full max-w-[348px] px-4 sm:px-5">
        <PassCreatorBadgeCard
          key={profile.creatorId}
          profile={profile}
          revealOnMount
          onEditAvatar={() => setShowAvatarModal(true)}
          isAvatarUpdating={isAvatarUpdating}
        />
        <p className="pass-mono mt-3 text-center text-[11px] text-white/35">
          Tap the camera to change character or upload a photo
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.42, ease: EASE_OUT_EXPO }}
        className="mx-auto mt-8 flex w-full max-w-[348px] flex-col gap-3 px-4 sm:px-5"
      >
        <GameButton onClick={() => setShowBuildKit(true)}>Get Started</GameButton>

        <GameButton variant="secondary" onClick={() => setShowReferral(true)}>
          Get {tokenLabel} Free Tokens
        </GameButton>

        <button
          type="button"
          onClick={onRestart}
          className="mt-1 min-h-[40px] text-[12px] font-medium text-white/30 underline-offset-4 transition-colors hover:text-white/50 hover:underline"
        >
          Restart
        </button>
      </motion.div>

      <AnimatePresence>
        {showBuildKit && <BuildKitModal onClose={() => setShowBuildKit(false)} />}
        {showReferral && (
          <ReferralModal
            referralCode={profile.referralId}
            referralUrl={referralUrl}
            tokenCredits={profile.pendingTokenCredits}
            referralCount={profile.referralInvites}
            onCopyLink={handleCopyReferral}
            onClose={() => setShowReferral(false)}
          />
        )}
        {showAvatarModal && (
          <PassAvatarModal
            creatorId={profile.id}
            currentAvatarId={profile.avatarId}
            onClose={() => setShowAvatarModal(false)}
            onUpdated={onAvatarUpdated}
            onSavingChange={setIsAvatarUpdating}
          />
        )}
      </AnimatePresence>
      </div>
    </div>
  );
}
