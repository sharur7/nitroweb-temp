'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { EASE_OUT_EXPO } from '@/components/creator-pass/motion-primitives';
import GameButton from '../GameButton';
import { PassHeading, PassInput, PassStickyFooter, usePassStickyScrollPadding } from '../pass-ui';

interface QuestionNameProps {
  name: string;
  onChange: (name: string) => void;
  onNext: () => void;
}

export default function QuestionName({ name, onChange, onNext }: QuestionNameProps) {
  const canNext = name.trim().length > 0;
  const scrollPadding = usePassStickyScrollPadding(canNext);

  return (
    <>
      <div className={`flex flex-1 flex-col px-4 pt-2 sm:px-5 ${scrollPadding}`}>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
        >
          <PassHeading title="What should we call you?" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08, ease: EASE_OUT_EXPO }}
          className="mt-8"
        >
          <PassInput
            id="pass-name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && canNext) onNext();
            }}
            placeholder="e.g. Alex Chen"
          />
        </motion.div>
      </div>

      <AnimatePresence>
        {canNext ? (
          <motion.div
            key="name-continue"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
          >
            <PassStickyFooter>
              <GameButton onClick={onNext}>Continue</GameButton>
            </PassStickyFooter>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
