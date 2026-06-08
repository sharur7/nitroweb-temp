'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThumbsDown, ThumbsUp, X } from 'lucide-react';
import { EASE_OUT_EXPO } from '@/components/creator-pass/motion-primitives';
import type { LeaderboardEntry } from './types';
import LeaderboardAvatar from './LeaderboardAvatar';
import PixelGateReveal from './PixelGateReveal';
import {
  getLeaderboardVote,
  setLeaderboardVote,
  voteKeyForEntry,
  type LeaderboardVote,
} from '@/lib/pass-leaderboard-votes';

interface LeaderboardProfileModalProps {
  entry: LeaderboardEntry | null;
  onClose: () => void;
}

function VoteBurst({ active, color }: { active: boolean; color: string }) {
  if (!active) return null;
  return (
    <motion.span
      initial={{ scale: 0.6, opacity: 0.8 }}
      animate={{ scale: 2.2, opacity: 0 }}
      transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
      className="pointer-events-none absolute inset-0 rounded-2xl"
      style={{ backgroundColor: color }}
    />
  );
}

export default function LeaderboardProfileModal({
  entry,
  onClose,
}: LeaderboardProfileModalProps) {
  const [vote, setVote] = useState<LeaderboardVote | null>(null);
  const [burst, setBurst] = useState<LeaderboardVote | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!entry) return;
    const key = voteKeyForEntry(entry.creatorId, entry.buildId);
    setVote(getLeaderboardVote(key));
    setNotice(null);
  }, [entry]);

  useEffect(() => {
    if (!entry) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [entry, onClose]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 3200);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const handleVote = (next: LeaderboardVote) => {
    if (!entry) return;
    const key = voteKeyForEntry(entry.creatorId, entry.buildId);
    const resolved = vote === next ? null : next;
    setLeaderboardVote(key, resolved);
    setVote(resolved);
    if (resolved) {
      setBurst(next);
      window.setTimeout(() => setBurst(null), 450);
      setNotice(
        resolved === 'up'
          ? 'You upvoted this MCP project'
          : 'You downvoted this MCP project',
      );
    } else {
      setNotice(null);
    }
  };

  return (
    <AnimatePresence>
      {entry && (
        <motion.div
          key={entry.creatorId}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-end justify-center p-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="leaderboard-profile-title"
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-black/80 backdrop-blur-xl" />

          <motion.div
            initial={{ y: 56, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md"
          >
            <PixelGateReveal maskColor="#06070A" borderRadius={28}>
              <div className="relative overflow-hidden rounded-[28px] border border-white/[0.14] bg-[#0c0e14]/95 shadow-[0_40px_120px_-40px_rgba(5,163,253,0.45)] backdrop-blur-2xl">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-[#05A3FD]/[0.06]"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
                />

                <button
                  type="button"
                  onClick={onClose}
                  className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/30 text-white/70 backdrop-blur-sm transition-colors hover:text-white sm:right-5 sm:top-5"
                  aria-label="Close profile"
                >
                  <X className="h-4 w-4" />
                </button>

                <AnimatePresence>
                  {notice ? (
                    <motion.div
                      key={notice}
                      initial={{ opacity: 0, y: 10, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                      role="status"
                      className="absolute left-1/2 top-5 z-20 w-[calc(100%-2.5rem)] max-w-xs -translate-x-1/2 rounded-2xl border border-[#05A3FD]/35 bg-[#05A3FD]/12 px-4 py-3 text-center text-[13px] font-semibold text-[#9BD0FF] shadow-[0_12px_40px_-12px_rgba(5,163,253,0.45)] backdrop-blur-md sm:text-sm"
                    >
                      {notice}
                    </motion.div>
                  ) : null}
                </AnimatePresence>

                <div className="relative px-6 pb-10 pt-8 sm:px-8 sm:pb-12 sm:pt-10">
                  <div className="flex flex-col items-center text-center">
                    <div className="relative rounded-[28px] border border-white/25 bg-white/[0.06] p-2.5 shadow-[0_0_48px_-10px_rgba(5,163,253,0.5)] backdrop-blur-md">
                      <div
                        aria-hidden
                        className="pointer-events-none absolute -inset-px rounded-[28px] bg-gradient-to-br from-[#05A3FD]/45 via-white/5 to-[#187CF4]/30"
                      />
                      <div className="relative overflow-hidden rounded-[22px] ring-1 ring-white/20">
                        <LeaderboardAvatar
                          avatarId={entry.avatarId}
                          imageUrl={entry.imageUrl}
                          name={entry.fullName}
                          isTop3={entry.rank <= 3}
                          size="modal"
                        />
                      </div>
                    </div>

                    <h2
                      id="leaderboard-profile-title"
                      className="pass-display mt-6 text-[clamp(1.4rem,5vw,1.85rem)] font-bold leading-tight text-white"
                    >
                      {entry.fullName}
                    </h2>

                    <span className="mt-4 inline-flex rounded-full border border-[#05A3FD]/35 bg-[#05A3FD]/10 px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.1em] text-[#9BD0FF]">
                      {entry.ideaLabel}
                    </span>

                    <p className="pass-body mt-6 max-w-sm text-[16px] leading-[1.7] text-white/75 sm:text-[17px]">
                      {entry.ideaDetail}
                    </p>
                  </div>

                  <div className="mt-10 flex items-center justify-center gap-5">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.92 }}
                      onClick={() => handleVote('up')}
                      className={`relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border-2 transition-colors ${
                        vote === 'up'
                          ? 'border-[#05A3FD] bg-[#05A3FD] text-[#06070A] shadow-[0_0_28px_rgba(5,163,253,0.35)]'
                          : 'border-white/12 bg-white/[0.04] text-white/55 hover:border-[#05A3FD]/40 hover:text-[#9BD0FF]'
                      }`}
                      aria-label="Upvote this build"
                      aria-pressed={vote === 'up'}
                    >
                      <VoteBurst active={burst === 'up'} color="rgba(5,163,253,0.35)" />
                      <motion.span
                        animate={burst === 'up' ? { scale: [1, 1.35, 1] } : { scale: 1 }}
                        transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                        className="relative z-[1]"
                      >
                        <ThumbsUp
                          className="h-5 w-5"
                          strokeWidth={vote === 'up' ? 0 : 1.75}
                          fill={vote === 'up' ? 'currentColor' : 'none'}
                        />
                      </motion.span>
                    </motion.button>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.92 }}
                      onClick={() => handleVote('down')}
                      className={`relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border-2 transition-colors ${
                        vote === 'down'
                          ? 'border-[#FF4B4B] bg-[#FF4B4B] text-white shadow-[0_0_24px_rgba(255,75,75,0.35)]'
                          : 'border-white/12 bg-white/[0.04] text-white/55 hover:border-[#FF4B4B]/40 hover:text-[#FF8A8A]'
                      }`}
                      aria-label="Downvote this build"
                      aria-pressed={vote === 'down'}
                    >
                      <VoteBurst active={burst === 'down'} color="rgba(255,75,75,0.35)" />
                      <motion.span
                        animate={burst === 'down' ? { scale: [1, 1.35, 1] } : { scale: 1 }}
                        transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                        className="relative z-[1]"
                      >
                        <ThumbsDown
                          className="h-5 w-5"
                          strokeWidth={vote === 'down' ? 0 : 1.75}
                          fill={vote === 'down' ? 'currentColor' : 'none'}
                        />
                      </motion.span>
                    </motion.button>
                  </div>
                </div>
              </div>
            </PixelGateReveal>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
