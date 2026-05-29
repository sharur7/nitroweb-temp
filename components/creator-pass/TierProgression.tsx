'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { INVITE_GOAL } from './types';
import { Counter, SPRING_BOUNCY } from './motion-primitives';

interface TierProgressionProps {
  invites: number;
  isPremium: boolean;
  onSimulateInvite?: () => void;
}

export default function TierProgression({
  invites,
  isPremium,
  onSimulateInvite,
}: TierProgressionProps) {
  const reduce = useReducedMotion();
  const progress = Math.min(1, invites / INVITE_GOAL);

  return (
    <div className="w-full">
      <div className="mb-3 flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.18em] text-white/50">
        <span>Invite friends</span>
        <span>
          <Counter value={invites} className="font-semibold text-white" /> / {INVITE_GOAL}
        </span>
      </div>

      {/* Track with milestone markers */}
      <div className="relative h-2 w-full overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="relative h-full rounded-full"
          style={{
            background: 'linear-gradient(90deg, #187CF4, #05A3FD)',
            boxShadow: isPremium
              ? '0 0 18px rgba(5,163,253,0.85)'
              : '0 0 12px rgba(5,163,253,0.6)',
          }}
          initial={{ width: 0 }}
          animate={{ width: `${progress * 100}%` }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Shimmer */}
          {!reduce && progress > 0 && (
            <motion.div
              aria-hidden
              className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/60 to-transparent"
              animate={{ x: ['-100%', '400%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}
        </motion.div>

        {/* Milestone dots */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-between px-0.5">
          {Array.from({ length: INVITE_GOAL + 1 }).map((_, i) => {
            const passed = invites >= i;
            return (
              <motion.span
                key={i}
                className="h-1.5 w-1.5 rounded-full border border-white/30"
                animate={
                  passed
                    ? {
                        background: '#05A3FD',
                        boxShadow: '0 0 8px #05A3FD',
                        scale: 1,
                      }
                    : { background: 'transparent', boxShadow: 'none', scale: 1 }
                }
                transition={SPRING_BOUNCY}
              />
            );
          })}
        </div>
      </div>

      {/* Status */}
      <div className="mt-4 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          {isPremium ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={SPRING_BOUNCY}
              className="flex items-center gap-2"
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ background: '#05A3FD', boxShadow: '0 0 10px #05A3FD' }}
              />
              <span className="font-heading text-sm font-semibold text-white">
                NitroStack Premium Pass Unlocked
              </span>
            </motion.div>
          ) : (
            <p className="text-[12px] text-white/50">
              Invite{' '}
              <span className="font-semibold text-white/80">
                <Counter value={INVITE_GOAL - invites} />
              </span>{' '}
              more friend{INVITE_GOAL - invites === 1 ? '' : 's'} to unlock{' '}
              <span className="font-semibold text-[#05A3FD]">NitroStack Premium Pass</span>
            </p>
          )}
        </div>
        {onSimulateInvite && invites < INVITE_GOAL ? (
          <motion.button
            type="button"
            onClick={onSimulateInvite}
            whileHover={reduce ? undefined : { scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 360, damping: 20 }}
            className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white/80 backdrop-blur-md hover:border-white/25 hover:bg-white/[0.08]"
          >
            Simulate invite +1
          </motion.button>
        ) : null}
      </div>
    </div>
  );
}
