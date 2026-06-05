'use client';

import { motion } from 'framer-motion';
import { EASE_OUT_EXPO } from '@/components/creator-pass/motion-primitives';
import GameButton from '../GameButton';

const REFERRAL_GOAL = 2;

interface ReferralModalProps {
  invites: number;
  onInvite: () => void;
  onClose: () => void;
}

function TokensRankIllustration() {
  return (
    <div aria-hidden className="relative mx-auto h-28 w-full max-w-[240px]">
      <div className="absolute inset-x-6 top-4 h-14 rounded-full bg-[#05A3FD]/20 blur-2xl" />
      <div className="absolute left-1/2 top-2 flex -translate-x-1/2 gap-1">
        {['·', '5M', '·'].map((label, i) => (
          <div
            key={i}
            className="pass-display flex h-12 w-10 items-center justify-center rounded-lg border border-[#05A3FD]/35 bg-gradient-to-b from-[#05A3FD]/30 to-transparent text-[10px] text-[#9BD0FF]"
            style={{ transform: i === 1 ? 'translateY(-6px) scale(1.05)' : undefined }}
          >
            {label}
          </div>
        ))}
      </div>
      <svg viewBox="0 0 240 56" className="absolute bottom-0 left-0 right-0 h-14 w-full">
        <path
          d="M24 48 L24 28 L72 28 L72 18 L120 18 L120 10 L168 10 L168 6 L216 6"
          stroke="rgba(5,163,253,0.35)"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M200 14 L216 6 L208 22"
          stroke="#05A3FD"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {[24, 72, 120, 168, 216].map((x, i) => (
          <circle
            key={x}
            cx={x}
            cy={i === 4 ? 6 : 48 - i * 10}
            r="4"
            fill={i === 4 ? '#05A3FD' : 'rgba(255,255,255,0.2)'}
          />
        ))}
      </svg>
    </div>
  );
}

export default function ReferralModal({ invites, onInvite, onClose }: ReferralModalProps) {
  const complete = invites >= REFERRAL_GOAL;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end justify-center p-4 pb-6 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="referral-modal-title"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/85 backdrop-blur-lg" />

      <motion.div
        initial={{ y: 64, scale: 0.97, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        exit={{ y: 48, opacity: 0 }}
        transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md overflow-hidden rounded-[28px] border border-white/[0.1] bg-[#0A0B10] shadow-2xl"
      >
        <div className="px-6 pb-6 pt-7 sm:px-7 sm:pb-7 sm:pt-8">
          <TokensRankIllustration />

          <p className="pass-mono mt-4 text-center text-[#9BD0FF]">5M free tokens</p>
          <h2
            id="referral-modal-title"
            className="pass-display mt-1 text-center text-[22px] leading-tight text-white"
          >
            Gain the unfair edge
          </h2>
          <p className="pass-body mx-auto mt-3 max-w-[280px] text-center text-[14px] leading-relaxed text-white/60">
            Stack <span className="font-medium text-white">5 million tokens</span> to ship faster
            than other devs and{' '}
            <span className="font-medium text-[#9BD0FF]">push your rank</span> on the leaderboard.
          </p>

          <ul className="mt-4 space-y-2 text-[13px] text-white/55" role="list">
            <li className="flex items-start gap-2.5">
              <span className="mt-0.5 text-[#05A3FD]" aria-hidden>
                ↑
              </span>
              <span>More builds, more deploys — climb past the competition.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-0.5 text-[#05A3FD]" aria-hidden>
                ◆
              </span>
              <span>
                Invite <strong className="font-medium text-white">2 builders</strong> to unlock
                your allocation.
              </span>
            </li>
          </ul>

          <div className="mt-5">
            <div className="flex items-center justify-between">
              <span className="pass-mono text-white/40">Invites</span>
              <span className="pass-display text-[18px] tabular-nums text-white">
                {invites}
                <span className="text-white/35">/{REFERRAL_GOAL}</span>
              </span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.08]">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#187CF4] to-[#05A3FD]"
                animate={{ width: `${Math.min(100, (invites / REFERRAL_GOAL) * 100)}%` }}
                transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
              />
            </div>
          </div>

          {complete ? (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-5 rounded-xl border border-[#05A3FD]/25 bg-[#05A3FD]/10 px-4 py-3 text-center text-[14px] font-medium text-[#9BD0FF]"
            >
              Tokens unlock when both creators join.
            </motion.p>
          ) : (
            <div className="mt-5">
              <GameButton onClick={onInvite}>Invite builders</GameButton>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="mt-3 min-h-[40px] w-full text-[13px] font-medium text-white/40 transition-colors hover:text-white/60"
          >
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
