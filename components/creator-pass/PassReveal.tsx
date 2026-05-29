'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion, useInView } from 'framer-motion';
import { CreatorPassCard } from '@/components/ui/creator-pass-card';
import TierProgression from './TierProgression';
import ConfettiBurst from './ConfettiBurst';
import NitroLogo from './NitroLogo';
import {
  type PassProfile,
  type Tier,
  getTierForInvites,
  INVITE_GOAL,
} from './types';
import { useDeviceMotion } from '@/lib/use-device-motion';
import { EASE_OUT_EXPO, Magnetic } from './motion-primitives';

interface PassRevealProps {
  profile: PassProfile;
  onTierChange: (tier: Tier, invites: number) => void;
}

/* ─────────────────── Studio Modal ─────────────────── */
function StudioModal({ email, onClose }: { email: string; onClose: () => void }) {
  const [sent, setSent] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/75 backdrop-blur-md" />

      <motion.div
        initial={{ y: 64, scale: 0.96, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        exit={{ y: 48, scale: 0.97, opacity: 0 }}
        transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-sm overflow-hidden rounded-3xl border border-white/10 bg-[#0C0D12] p-7 shadow-2xl"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(5,163,253,0.8), transparent)' }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 h-36 w-48 -translate-x-1/2"
          style={{ background: 'radial-gradient(circle, rgba(5,163,253,0.22) 0%, transparent 70%)' }}
        />

        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06]">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <rect x="2" y="3" width="20" height="14" rx="2" />
            <path d="M8 21h8M12 17v4" />
          </svg>
        </div>

        <h2 className="font-heading text-[22px] font-bold leading-tight tracking-tight text-white">
          Studio Requires<br />A Computer
        </h2>
        <p className="mt-3 text-[13px] leading-relaxed text-white/55">
          NitroStack Studio can only be installed on desktop devices. Use this same email on your computer to unlock your creator perks and credits.
        </p>

        <div className="mt-4 flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" className="shrink-0 text-white/50" aria-hidden>
            <rect x="2.5" y="4" width="11" height="8" rx="1.5" />
            <path d="M3 4.5l5 4 5-4" />
          </svg>
          <span className="truncate font-mono text-[12px] text-white/70">{email}</span>
        </div>

        <div className="mt-5 flex flex-col gap-3">
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="sent"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center justify-center gap-2 rounded-2xl border border-[#05A3FD]/35 bg-[#05A3FD]/12 px-4 py-3 text-[14px] font-semibold text-[#9BD0FF]"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                  <path d="M3 8L6.5 11.5L13 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Link sent to your email
              </motion.div>
            ) : (
              <motion.button
                key="send"
                type="button"
                onClick={() => setSent(true)}
                whileTap={{ scale: 0.97 }}
                className="min-h-[48px] w-full rounded-2xl bg-white font-heading text-[14px] font-semibold text-[#07080C] shadow-[0_12px_36px_-8px_rgba(5,163,253,0.55)]"
              >
                Send Download Link
              </motion.button>
            )}
          </AnimatePresence>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] w-full rounded-2xl border border-white/10 text-[13px] font-medium text-white/55 transition-colors hover:bg-white/[0.05] hover:text-white"
          >
            Continue on mobile
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─────────────────── Action Card (brand blue + white only) ─────────────────── */
function ActionCard({
  icon,
  title,
  desc,
  onClick,
  delay = 0,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  onClick?: () => void;
  delay?: number;
}) {
  const [done, setDone] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);
  const inView = useInView(ref, { once: true, margin: '-20px' });

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={() => {
        onClick?.();
        setDone(true);
        setTimeout(() => setDone(false), 1800);
      }}
      initial={{ opacity: 0, y: 18, scale: 0.97 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : undefined}
      transition={{ duration: 0.5, delay, ease: EASE_OUT_EXPO }}
      whileTap={{ scale: 0.97 }}
      className="group relative flex w-full items-start gap-4 overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 text-left transition-colors hover:border-white/[0.18] hover:bg-white/[0.06]"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(5,163,253,0.55), transparent)' }}
      />
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#05A3FD]/35 bg-[#05A3FD]/15 text-[#05A3FD]">
        <AnimatePresence mode="wait" initial={false}>
          {done ? (
            <motion.svg
              key="check"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 360, damping: 22 }}
              width="18" height="18" viewBox="0 0 16 16" fill="none"
            >
              <path d="M3 8L6.5 11.5L13 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </motion.svg>
          ) : (
            <motion.span
              key="icon"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {icon}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-heading text-[14px] font-semibold text-white">{title}</p>
        <p className="mt-0.5 text-[12px] text-white/45">{desc}</p>
      </div>
      <svg
        className="ml-auto mt-1 shrink-0 text-white/20 transition-colors group-hover:text-white/55"
        width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden
      >
        <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </motion.button>
  );
}

/* ─────────────────── Main ─────────────────── */
export default function PassReveal({ profile, onTierChange }: PassRevealProps) {
  const reduce = useReducedMotion();
  const { preferLightMotion, passCardWidth, isMobile } = useDeviceMotion();

  const [invites, setInvites] = useState(profile.invites);
  const [revealConfetti, setRevealConfetti] = useState(false);
  const [upgradeBurst, setUpgradeBurst] = useState(false);
  const [showStudioModal, setShowStudioModal] = useState(false);
  const studioCTARef = useRef<HTMLDivElement>(null);
  const studioCTAInView = useInView(studioCTARef, { once: true, margin: '-40px' });
  const inviteRef = useRef<HTMLDivElement>(null);
  const inviteInView = useInView(inviteRef, { once: true, margin: '-30px' });

  const tier = getTierForInvites(invites);
  const isPremium = tier.id === 'premium';

  /* Initial confetti */
  useEffect(() => {
    const t = setTimeout(() => setRevealConfetti(true), 500);
    return () => clearTimeout(t);
  }, []);

  const handleSimulateInvite = () => {
    setInvites((prev) => {
      const next = prev + 1;
      const nextTier = getTierForInvites(next);
      onTierChange(nextTier, next);
      if (nextTier.id !== tier.id) {
        setUpgradeBurst(true);
        setTimeout(() => setUpgradeBurst(false), 2400);
      }
      return next;
    });
  };

  const handleShare = async () => {
    const url = `${typeof window !== 'undefined' ? window.location.origin : 'https://nitrostack.ai'}/creator-pass?ref=${encodeURIComponent(profile.uniqueId)}`;
    const text = `Just activated my @NitroStack ${tier.name} — ${profile.uniqueId}\nClaim yours:`;
    try {
      if (navigator.share) {
        await navigator.share({ title: 'NitroStack Creator Pass', text, url });
        return;
      }
    } catch {}
    try {
      await navigator.clipboard.writeText(`${text} ${url}`);
    } catch {}
  };

  const handleStudioClick = () => {
    if (isMobile) {
      setShowStudioModal(true);
    } else {
      window.open('https://nitrostack.ai/studio', '_blank');
    }
  };

  const cardSize = Math.min(passCardWidth, 300);

  return (
    <div className="relative flex min-h-[100svh] w-full flex-col items-center overflow-x-hidden bg-[#06070A] pb-16 pt-10">
      {/* Background */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage: 'radial-gradient(ellipse 80% 80% at 50% 30%, black 10%, transparent 80%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 30%, black 10%, transparent 80%)',
          }}
        />
        <motion.div
          className="absolute left-1/2 top-0 h-[55vh] w-[80vw] -translate-x-1/2"
          animate={{
            background: isPremium
              ? 'radial-gradient(55% 65% at 50% 0%, rgba(155,208,255,0.30) 0%, transparent 70%)'
              : 'radial-gradient(55% 65% at 50% 0%, rgba(24,124,244,0.22) 0%, transparent 70%)',
          }}
          transition={{ duration: 1.2 }}
        />
      </div>

      <div className="relative z-10 flex w-full max-w-md flex-col items-center gap-7 px-5">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
        >
          <NitroLogo size={26} withText />
        </motion.div>

        {/* Status badge — morphs label on upgrade */}
        <AnimatePresence mode="wait">
          <motion.div
            key={isPremium ? 'premium-badge' : 'creator-badge'}
            initial={{ opacity: 0, scale: 0.85, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: -6 }}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            className="inline-flex items-center gap-2 rounded-full border border-[#05A3FD]/35 bg-[#05A3FD]/10 px-4 py-1.5"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#05A3FD] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#05A3FD]" />
            </span>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9BD0FF]">
              {isPremium ? 'Premium Pass Unlocked' : 'Builder Access Unlocked'}
            </span>
          </motion.div>
        </AnimatePresence>

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: EASE_OUT_EXPO }}
          className="text-center"
        >
          <h1 className="font-heading text-[clamp(1.75rem,8vw,2.75rem)] font-bold leading-[1.05] tracking-[-0.025em] text-white">
            Welcome, {profile.name.split(' ')[0]}.
          </h1>
          <AnimatePresence mode="wait">
            <motion.p
              key={tier.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.35 }}
              className="mt-2 text-[13px] text-white/55"
            >
              Your {tier.name} is now active.
            </motion.p>
          </AnimatePresence>
        </motion.div>

        {/* Pass card — morphs in place on upgrade */}
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.88 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.22, ease: EASE_OUT_EXPO }}
          className="relative"
        >
          {/* Glow behind card */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 rounded-[36px] blur-3xl"
            animate={{
              background: isPremium ? 'rgba(155,208,255,0.55)' : 'rgba(5,163,253,0.45)',
              transform: 'scale(0.92) translateY(14px)',
            }}
            transition={{ duration: 0.7 }}
          />

          {/* Upgrade glow burst */}
          <AnimatePresence>
            {upgradeBurst && (
              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1.45 }}
                exit={{ opacity: 0, scale: 1.8 }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-[36px]"
                style={{
                  background:
                    'radial-gradient(circle, rgba(155,208,255,0.7) 0%, rgba(5,163,253,0.35) 40%, transparent 70%)',
                  filter: 'blur(28px)',
                }}
              />
            )}
          </AnimatePresence>

          <motion.div
            animate={
              upgradeBurst
                ? { scale: [1, 1.06, 1], rotate: [0, -1.5, 1.5, 0] }
                : undefined
            }
            transition={{ duration: 1, ease: EASE_OUT_EXPO }}
          >
            <CreatorPassCard
              tier={tier}
              name={profile.name}
              uniqueId={profile.uniqueId}
              avatarId={profile.avatarId}
              photoDataUrl={profile.photoDataUrl}
              sizePx={cardSize}
              interactive={!preferLightMotion}
            />
          </motion.div>

          <ConfettiBurst show={revealConfetti} count={preferLightMotion ? 18 : 28} spread={200} />
          <ConfettiBurst show={upgradeBurst} count={preferLightMotion ? 26 : 44} spread={280} />
        </motion.div>

        {/* Primary CTA — Studio */}
        <motion.div
          ref={studioCTARef}
          initial={{ opacity: 0, y: 22 }}
          animate={studioCTAInView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          className="w-full"
        >
          <div
            className="relative overflow-hidden rounded-3xl border border-white/[0.08] p-5"
            style={{
              background: 'linear-gradient(145deg, rgba(5,163,253,0.14) 0%, rgba(24,124,244,0.06) 100%)',
            }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-px"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(5,163,253,0.75), transparent)' }}
            />
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9BD0FF]">
              Primary Action
            </p>
            <h2 className="mt-2 font-heading text-[20px] font-bold text-white">
              Download NitroStack Studio
            </h2>
            <p className="mt-1 text-[13px] text-white/55">
              Build AI-native apps with your {tier.tokensLabel.toLowerCase()} credits.
            </p>
            <Magnetic strength={preferLightMotion ? 0 : 0.15} className="mt-4 block w-full">
              <motion.button
                type="button"
                onClick={handleStudioClick}
                whileTap={{ scale: 0.97 }}
                className="group relative inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 overflow-hidden rounded-full bg-white font-heading text-[15px] font-semibold text-[#07080C] shadow-[0_16px_48px_-10px_rgba(5,163,253,0.65)]"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-black/10 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="relative z-10" aria-hidden>
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
                </svg>
                <span className="relative z-10">Download Studio</span>
                {isMobile && (
                  <span className="relative z-10 ml-1 rounded-full bg-[#07080C]/15 px-2 py-0.5 text-[10px] font-medium text-[#07080C]/65">
                    Desktop required
                  </span>
                )}
              </motion.button>
            </Magnetic>
          </div>
        </motion.div>

        {/* Invite tracker — disappears once premium */}
        <div ref={inviteRef} className="w-full">
        <AnimatePresence>
          {!isPremium && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={inviteInView ? { opacity: 1, y: 0 } : undefined}
              exit={{ opacity: 0, y: -14, height: 0, marginTop: 0 }}
              transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
              className="w-full overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.03] p-5"
            >
              <div className="mb-1 flex items-center justify-between">
                <p className="font-heading text-[14px] font-semibold text-white">Invite Builders</p>
                <span className="rounded-full border border-white/20 bg-white/5 px-2.5 py-0.5 text-[10px] font-semibold text-white/80">
                  Unlock Premium
                </span>
              </div>
              <p className="mb-4 text-[12px] text-white/40">
                Invite {INVITE_GOAL} builders to upgrade your pass to <span className="font-semibold text-white/70">5M tokens / mo</span>.
              </p>
              <TierProgression
                invites={invites}
                isPremium={isPremium}
                onSimulateInvite={handleSimulateInvite}
              />
            </motion.div>
          )}
        </AnimatePresence>
        </div>

        {/* Premium-active summary (after upgrade) */}
        {isPremium && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: EASE_OUT_EXPO }}
            className="w-full overflow-hidden rounded-2xl border border-white/15 bg-white/[0.04] p-5 backdrop-blur-md"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/30 bg-white/10 text-white shadow-[0_0_24px_rgba(155,208,255,0.55)]">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </div>
              <div>
                <p className="font-heading text-[14px] font-semibold text-white">Premium active</p>
                <p className="text-[12px] text-white/55">5× the credits · Priority support · Earliest access</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Action cards */}
        <div className="w-full">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-white/30"
          >
            Your Pass
          </motion.p>
          <div className="flex flex-col gap-3">
            <ActionCard
              icon={
                <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden>
                  <circle cx="12" cy="3.5" r="2" />
                  <circle cx="4" cy="8" r="2" />
                  <circle cx="12" cy="12.5" r="2" />
                  <path d="M5.8 7L10.2 4.5M5.8 9L10.2 11.5" />
                </svg>
              }
              title="Share Your Pass"
              desc="Invite builders and unlock premium tiers."
              onClick={handleShare}
              delay={0.72}
            />
            <ActionCard
              icon={
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <rect x="3" y="3" width="18" height="18" rx="3" />
                  <path d="M9 9h6M9 13h4" />
                </svg>
              }
              title="Add Badge Widget"
              desc="Save your badge as a homescreen widget."
              delay={0.78}
            />
            <ActionCard
              icon={
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
                </svg>
              }
              title="Save Pass"
              desc="Download a screenshot of your collectible pass."
              delay={0.84}
            />
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.35 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="text-center text-[11px] text-white"
        >
          Works across Studio · CLI · Cloud
        </motion.p>
      </div>

      <AnimatePresence>
        {showStudioModal && (
          <StudioModal email={profile.email} onClose={() => setShowStudioModal(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
