'use client';

import { motion } from 'framer-motion';
import { SHIP_MODES } from '../mock-data';
import type { ShipModeId } from '../types';
import { EASE_OUT_EXPO } from '@/components/creator-pass/motion-primitives';
import GameButton from '../GameButton';
import { PassHeading, PassInput } from '../pass-ui';

interface QuestionNameProps {
  name: string;
  shipModeId: ShipModeId | null;
  onChange: (name: string) => void;
  onNext: () => void;
}

export default function QuestionName({ name, shipModeId, onChange, onNext }: QuestionNameProps) {
  const mode = SHIP_MODES.find((m) => m.id === shipModeId);
  const subtitle = mode
    ? `You're on ${mode.mode} pace — add the name for your pass.`
    : 'This goes on your Creator Pass.';

  const canNext = name.trim().length > 0;

  return (
    <div className="flex flex-1 flex-col px-4 pb-8 pt-2 sm:px-5">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
      >
        <PassHeading title="Your builder name" subtitle={subtitle} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.08, ease: EASE_OUT_EXPO }}
        className="mt-8"
      >
        <label htmlFor="pass-name" className="pass-mono mb-2 block text-white/40">
          Full name
        </label>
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

      {canNext && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6"
        >
          <GameButton onClick={onNext}>Next</GameButton>
        </motion.div>
      )}
    </div>
  );
}
