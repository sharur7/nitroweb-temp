'use client';

import { motion } from 'framer-motion';
import { EASE_OUT_EXPO } from '@/components/creator-pass/motion-primitives';
import PassCreatorBadgeCard from './PassCreatorBadgeCard';
import PassTopBar from './PassTopBar';
import PassPartnershipBanner from './PassPartnershipBanner';
import { usePassBrand } from './PassBrandProvider';
import { type PassSuccessViewProps, PassSuccessActions } from './PassSuccessMobile';
import { CREATOR_EXTRA_CREDITS_ENABLED } from './pass-config';

export default function PassSuccessDesktop({
  profile,
  linkSent,
  isAvatarUpdating,
  onEditAvatar,
  onGetStarted,
  onReferral,
  onRestart,
}: PassSuccessViewProps) {
  const firstName = profile.name.split(' ')[0];
  const brand = usePassBrand();

  return (
    <>
      <PassTopBar onRestart={onRestart} />

      <div className="pass-page-shell relative z-10 pb-16 pt-8">
        <div className="pass-success-layout items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="mx-auto w-full max-w-[380px] justify-self-center"
          >
            <PassCreatorBadgeCard
              key={profile.creatorId}
              profile={profile}
              revealOnMount
              onEditAvatar={onEditAvatar}
              isAvatarUpdating={isAvatarUpdating}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: EASE_OUT_EXPO }}
            className="pass-success-actions flex flex-col justify-center text-left"
          >
            {brand.partner && (
              <div className="mb-4">
                <PassPartnershipBanner />
              </div>
            )}

            <h1
              className="pass-display text-[clamp(2rem,2.8vw,2.75rem)] leading-[1.06] text-white"
              style={{ textShadow: '0 0 60px rgba(5,163,253,0.35)' }}
            >
              You&apos;re in, {firstName}.
            </h1>
            <p className="pass-body mt-4 max-w-[36ch] text-[16px] leading-relaxed text-white/55">
              {CREATOR_EXTRA_CREDITS_ENABLED ? (
                <>
                  Your {brand.name} pass is live. Start building with your starter kit or share
                  your link to earn more tokens.
                </>
              ) : (
                <>
                  Your {brand.name} pass is live. Download NitroStack Studio from your email and
                  start building with your free NitroStack credits.
                </>
              )}
            </p>

            <PassSuccessActions
              className="mt-8"
              linkSent={linkSent}
              onGetStarted={onGetStarted}
              onReferral={onReferral}
            />
          </motion.div>
        </div>
      </div>
    </>
  );
}
