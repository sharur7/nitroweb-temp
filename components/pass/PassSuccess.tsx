'use client';

import { useCallback, useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useDeviceMotion } from '@/lib/use-device-motion';
import { buildPassReferralUrl } from '@/lib/creators-pass-data';
import type { PassProfile } from './types';
import BuildKitModal from './modals/BuildKitModal';
import ReferralModal from './modals/ReferralModal';
import PassAvatarModal, { type PassAvatarUpdate } from './modals/PassAvatarModal';
import PassViewportGate from './layouts/PassViewportGate';
import PassSuccessDesktop from './PassSuccessDesktop';
import PassSuccessMobile from './PassSuccessMobile';

interface PassSuccessProps {
  profile: PassProfile;
  onAvatarUpdated: (update: PassAvatarUpdate) => void;
  onRestart: () => void;
}

function PassSuccessBackground() {
  const reduce = useReducedMotion();
  const { preferLightMotion } = useDeviceMotion();

  return (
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
  );
}

export default function PassSuccess({
  profile,
  onAvatarUpdated,
  onRestart,
}: PassSuccessProps) {
  const [showBuildKit, setShowBuildKit] = useState(false);
  const [linkSent, setLinkSent] = useState(false);
  const [showReferral, setShowReferral] = useState(false);
  const [showAvatarModal, setShowAvatarModal] = useState(false);
  const [isAvatarUpdating, setIsAvatarUpdating] = useState(false);

  const referralUrl = useMemo(() => {
    if (typeof window === 'undefined') {
      return buildPassReferralUrl(profile.referralId);
    }
    return buildPassReferralUrl(profile.referralId, window.location.origin);
  }, [profile.referralId]);

  const handleCopyReferral = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(referralUrl);
    } catch {
      /* clipboard unavailable */
    }
  }, [referralUrl]);

  const viewProps = {
    profile,
    linkSent,
    isAvatarUpdating,
    onEditAvatar: () => setShowAvatarModal(true),
    onGetStarted: () => setShowBuildKit(true),
    onReferral: () => setShowReferral(true),
    onRestart,
  };

  return (
    <div className="relative flex min-h-[100svh] w-full flex-col overflow-x-hidden bg-[#06070A] pb-12">
      <PassSuccessBackground />

      <PassViewportGate
        mobile={<PassSuccessMobile {...viewProps} />}
        desktop={<PassSuccessDesktop {...viewProps} />}
      />

      <AnimatePresence>
        {showBuildKit && (
          <BuildKitModal
            onClose={() => setShowBuildKit(false)}
            onLinkSent={() => setLinkSent(true)}
          />
        )}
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
            currentCustomPhotoUrl={profile.customPhotoUrl}
            onClose={() => setShowAvatarModal(false)}
            onUpdated={onAvatarUpdated}
            onSavingChange={setIsAvatarUpdating}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
