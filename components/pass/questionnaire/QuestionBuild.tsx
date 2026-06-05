'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { BUILD_IDEAS } from '../mock-data';
import { EASE_OUT_EXPO } from '@/components/creator-pass/motion-primitives';
import GameButton from '../GameButton';
import { PassIdeaIcon, PassCheckIcon } from '../PassIcons';
import { PassHeading, PassStickyFooter } from '../pass-ui';

const INITIAL_COUNT = 6;

interface QuestionBuildProps {
  selectedId: string | null;
  showMore: boolean;
  onSelect: (id: string) => void;
  onToggleMore: () => void;
  onNext: () => void;
}

export default function QuestionBuild({
  selectedId,
  showMore,
  onSelect,
  onToggleMore,
  onNext,
}: QuestionBuildProps) {
  const visible = showMore ? BUILD_IDEAS : BUILD_IDEAS.slice(0, INITIAL_COUNT);

  return (
    <div className="flex flex-1 flex-col pb-28">
      <div className="flex-1 px-4 pt-2 sm:px-5">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
        >
          <PassHeading
            title="What would you build first?"
            subtitle="Pick one idea for your pass — you can change it later."
          />
        </motion.div>

        <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {visible.map((idea, i) => {
            const selected = selectedId === idea.id;
            return (
              <motion.button
                key={idea.id}
                type="button"
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, delay: i * 0.03, ease: EASE_OUT_EXPO }}
                onClick={() => onSelect(idea.id)}
                whileTap={{ scale: 0.98 }}
                className={`pass-panel relative overflow-hidden p-3.5 text-left transition-[border-color,box-shadow] duration-200 sm:p-4 ${
                  selected
                    ? 'border-[#05A3FD]/50 shadow-[0_0_0_1px_rgba(5,163,253,0.4),inset_0_1px_0_rgba(155,208,255,0.12)]'
                    : 'hover:border-white/14'
                }`}
              >
                {selected && (
                  <motion.div
                    layoutId="idea-select"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#05A3FD]/18 to-transparent"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <div className="relative flex items-center gap-3">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] border ${
                      selected
                        ? 'border-[#05A3FD]/35 bg-[#05A3FD]/12'
                        : 'border-white/8 bg-black/40'
                    }`}
                  >
                    <PassIdeaIcon id={idea.id} size={24} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="pass-display block text-[14px] text-white">{idea.title}</span>
                    <span className="pass-body mt-0.5 block text-[12px] text-white/45">
                      {idea.desc}
                    </span>
                  </span>
                  <span
                    className={`flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-[6px] border-2 transition-colors ${
                      selected
                        ? 'border-[#05A3FD] bg-[#05A3FD] text-[#07080c]'
                        : 'border-white/15 bg-transparent'
                    }`}
                  >
                    {selected && <PassCheckIcon size={11} />}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {!showMore && BUILD_IDEAS.length > INITIAL_COUNT && (
          <button
            type="button"
            onClick={onToggleMore}
            className="pass-body mt-4 w-full py-2 text-center text-[13px] text-[#9BD0FF]/80 hover:text-[#9BD0FF]"
          >
            Show {BUILD_IDEAS.length - INITIAL_COUNT} more ideas →
          </button>
        )}
      </div>

      <PassStickyFooter>
        <GameButton disabled={!selectedId} onClick={onNext}>
          Continue
        </GameButton>
      </PassStickyFooter>
    </div>
  );
}
