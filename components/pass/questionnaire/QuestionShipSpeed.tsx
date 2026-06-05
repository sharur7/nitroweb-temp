'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { SHIP_MODES } from '../mock-data';
import type { ShipModeId } from '../types';
import { EASE_OUT_EXPO } from '@/components/creator-pass/motion-primitives';
import GameButton from '../GameButton';
import { ShipModeIcon, PassCheckIcon } from '../PassIcons';
import { PassHeading, PassStickyFooter } from '../pass-ui';

interface QuestionShipSpeedProps {
  selectedId: ShipModeId | null;
  onSelect: (id: ShipModeId) => void;
  onNext: () => void;
}

export default function QuestionShipSpeed({ selectedId, onSelect, onNext }: QuestionShipSpeedProps) {
  return (
    <div className="flex flex-1 flex-col pb-28">
      <div className="flex-1 px-4 pt-2 sm:px-5">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
        >
          <PassHeading
            title="How fast will you ship?"
            subtitle="This sets your builder tier on the pass."
          />
        </motion.div>

        <div className="pass-ship-grid mt-5 flex flex-col gap-2">
          {SHIP_MODES.map((mode, i) => {
            const selected = selectedId === mode.id;
            return (
              <motion.button
                key={mode.id}
                type="button"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: i * 0.05, ease: EASE_OUT_EXPO }}
                onClick={() => onSelect(mode.id)}
                whileTap={{ scale: 0.99 }}
                className={`pass-panel flex items-center gap-4 p-4 text-left transition-colors ${
                  selected ? 'border-[#05A3FD]/45' : ''
                }`}
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] border border-white/8 bg-black/35">
                  <ShipModeIcon id={mode.id} size={26} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="pass-mono text-white/40">{mode.time}</p>
                  <p className="pass-display mt-0.5 text-[17px] text-white">{mode.mode}</p>
                </div>
                <div className="text-right">
                  <p className="pass-display text-[20px] tabular-nums text-[#9BD0FF]">
                    {mode.popularity}
                  </p>
                  <p className="pass-mono mt-0.5 text-white/35">builders</p>
                </div>
                <span
                  className={`flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-[6px] border-2 ${
                    selected ? 'border-[#05A3FD] bg-[#05A3FD] text-[#07080c]' : 'border-white/15'
                  }`}
                >
                  {selected && <PassCheckIcon size={11} />}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      <PassStickyFooter>
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedId ? 'go' : 'wait'}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <GameButton disabled={!selectedId} onClick={onNext}>
              Continue
            </GameButton>
          </motion.div>
        </AnimatePresence>
      </PassStickyFooter>
    </div>
  );
}
