'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EASE_OUT_EXPO } from '@/components/creator-pass/motion-primitives';
import PixelGateReveal from '../PixelGateReveal';
import GameButton from '../GameButton';

interface BuildKitModalProps {
  onClose: () => void;
}

const UNLOCK_TAGS = ['Build Kit', 'Templates', 'Creator perks'] as const;

function LockBadge() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.55, duration: 0.4, ease: EASE_OUT_EXPO }}
      className="flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1.5 shadow-[0_0_24px_-4px_rgba(251,191,36,0.4)] backdrop-blur-md"
    >
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-400/20" aria-hidden>
        <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
          <rect x="2.5" y="5" width="7" height="5.5" rx="1" stroke="#FCD34D" strokeWidth="1.2" />
          <path
            d="M4 5V3.5a2 2 0 114 0V5"
            stroke="#FCD34D"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="pass-mono text-[9px] font-bold uppercase tracking-[0.14em] text-amber-200">
        Locked on mobile
      </span>
    </motion.div>
  );
}

export default function BuildKitModal({ onClose }: BuildKitModalProps) {
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!sent) return;
    const t = setTimeout(() => onClose(), 1800);
    return () => clearTimeout(t);
  }, [sent, onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end justify-center p-4 pb-6 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="build-kit-modal-title"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/75 backdrop-blur-md" />

      {/* Glass morphic shell */}
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 48, opacity: 0 }}
        transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-[32px] border border-white/[0.14] bg-white/[0.06] p-2 shadow-[0_40px_120px_-30px_rgba(5,163,253,0.45)] backdrop-blur-2xl sm:p-2.5"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[32px] bg-gradient-to-br from-white/[0.12] via-transparent to-[#05A3FD]/[0.06]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
        />

        <PixelGateReveal maskColor="#0A0B10" borderRadius={24}>
          <div className="relative overflow-hidden rounded-[24px] border border-white/[0.08] bg-[#0A0B10]/95 shadow-inner">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-[#05A3FD]/80 to-transparent"
            />

            <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
              <video
                className="h-full w-full object-cover object-top"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="NitroStudio product recording"
              >
                <source src="/assets/studio_canvas.mp4" type="video/mp4" />
              </video>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0B10] via-transparent to-[#0A0B10]/35" />

              <div className="absolute left-0 right-0 top-3 flex justify-center px-4">
                <LockBadge />
              </div>

              <div className="pointer-events-none absolute bottom-3 left-0 right-0 flex flex-wrap justify-center gap-1.5 px-3">
                {UNLOCK_TAGS.map((tag, i) => (
                  <motion.span
                    key={tag}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 + i * 0.05, duration: 0.35, ease: EASE_OUT_EXPO }}
                    className="rounded-full border border-[#05A3FD]/40 bg-[#0A0B10]/90 px-2.5 py-1 pass-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-[#9BD0FF] backdrop-blur-sm"
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </div>

            <div className="relative px-6 pb-6 pt-5 sm:px-7 sm:pb-7">
              <p className="pass-mono text-[#9BD0FF]">NitroStudio</p>

              <h2
                id="build-kit-modal-title"
                className="pass-display mt-2 text-[clamp(1.2rem,5vw,1.45rem)] leading-[1.12] text-white"
              >
                <span className="block">Your Build Kit</span>
                <span className="block">Unlocks When You Get Back</span>
                <span className="block text-[#05A3FD]">To Your Computer</span>
              </h2>

              <p className="pass-body mt-3 text-[14px] leading-relaxed text-white/60">
                Starter resources, templates, and creator perks unlock on desktop only.
                We&apos;ll remind you when it&apos;s ready.
              </p>

              <div className="mt-5">
                <AnimatePresence mode="wait">
                  {sent ? (
                    <motion.div
                      key="sent"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-2"
                    >
                      <p className="flex min-h-[50px] items-center justify-center gap-2 rounded-2xl border border-[#05A3FD]/35 bg-[#05A3FD]/12 text-[15px] font-semibold text-[#9BD0FF]">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                          <path
                            d="M3 8L6.5 11.5L13 4.5"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                          />
                        </svg>
                        Reminder set
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="send"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2, duration: 0.35, ease: EASE_OUT_EXPO }}
                    >
                      <GameButton onClick={() => setSent(true)}>Send Me A Reminder</GameButton>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </PixelGateReveal>
      </motion.div>
    </motion.div>
  );
}
