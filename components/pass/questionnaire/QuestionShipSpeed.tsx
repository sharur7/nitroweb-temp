'use client';

import { motion } from 'framer-motion';
import { SHIP_MODES } from '../mock-data';
import type { ShipModeId } from '../types';
import { EASE_OUT_EXPO } from '@/components/creator-pass/motion-primitives';
import PassGlowCard from '../PassGlowCard';
import { PassCheckIcon } from '../PassIcons';
import { PassHeading } from '../pass-ui';
import OptionSelectFlash from './OptionSelectFlash';
import { useSelectThenAdvance } from './useSelectThenAdvance';

const SHIP_TIER_LABEL: Partial<Record<ShipModeId, string>> = {
  god: 'God Mode',
  legend: 'Pro',
};

interface QuestionShipSpeedProps {
  selectedId: ShipModeId | null;
  onSelect: (id: ShipModeId) => void;
}

export default function QuestionShipSpeed({ selectedId, onSelect }: QuestionShipSpeedProps) {
  const { confirming, select, isLocked } = useSelectThenAdvance(onSelect);

  return (
    <div className="flex flex-1 flex-col pb-8">
      <div className="flex-1 px-4 pt-2 sm:px-5">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
        >
          <PassHeading title="When will you ship your MCP?" />
        </motion.div>

        <div className="pass-ship-grid mt-6 flex flex-col gap-4 pb-4 sm:gap-5">
          {SHIP_MODES.map((mode, i) => {
            const selected = confirming === mode.id || selectedId === mode.id;
            const dimmed = isLocked && confirming !== mode.id;
            const tierLabel = SHIP_TIER_LABEL[mode.id];

            return (
              <motion.div
                key={mode.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{
                  opacity: dimmed ? 0.45 : 1,
                  x: 0,
                  scale: confirming === mode.id ? [1, 1.02, 1.01] : 1,
                }}
                transition={{
                  duration: confirming === mode.id ? 0.52 : 0.35,
                  delay: confirming === mode.id ? 0 : i * 0.05,
                  ease: EASE_OUT_EXPO,
                }}
                className={`relative ${isLocked && confirming !== mode.id ? 'pointer-events-none' : ''}`}
              >
                <PassGlowCard
                  as="button"
                  selected={selected}
                  onClick={() => select(mode.id)}
                  innerClassName="relative p-5 sm:p-6"
                >
                  <OptionSelectFlash active={confirming === mode.id} />
                  <div className="relative z-10 flex items-center justify-between gap-6">
                    <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-2">
                      <p className="pass-display text-[18px] leading-none text-white sm:text-[19px]">
                        {mode.time}
                      </p>
                      {tierLabel ? (
                        <span className="inline-flex shrink-0 items-center rounded-lg bg-[#05A3FD] px-2.5 py-1 font-poppins text-[12px] font-semibold leading-none text-white sm:px-3 sm:py-1.5 sm:text-[13px]">
                          {tierLabel}
                        </span>
                      ) : null}
                    </div>
                    <div className="flex shrink-0 items-center gap-6">
                      <div className="text-right">
                        <p className="pass-display text-[20px] tabular-nums leading-none text-white/85 sm:text-[21px]">
                          {mode.popularity}
                        </p>
                        <p className="pass-mono mt-1.5 text-white/35">builders</p>
                      </div>
                      <motion.span
                        className={`flex h-[22px] w-[22px] items-center justify-center rounded-[6px] border-2 ${
                          selected ? 'border-white bg-white text-[#06070A]' : 'border-white/20'
                        }`}
                        animate={
                          confirming === mode.id
                            ? { scale: [1, 1.2, 1], rotate: [0, -8, 0] }
                            : { scale: 1 }
                        }
                        transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                      >
                        {selected ? <PassCheckIcon size={11} /> : null}
                      </motion.span>
                    </div>
                  </div>
                </PassGlowCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
