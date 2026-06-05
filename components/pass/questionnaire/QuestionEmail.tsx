'use client';

import { motion } from 'framer-motion';
import { EASE_OUT_EXPO } from '@/components/creator-pass/motion-primitives';
import GameButton from '../GameButton';
import { PassHeading, PassInput } from '../pass-ui';

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

interface QuestionEmailProps {
  email: string;
  onChange: (email: string) => void;
  onSubmit: () => void;
}

export default function QuestionEmail({ email, onChange, onSubmit }: QuestionEmailProps) {
  const valid = isValidEmail(email);

  return (
    <div className="flex flex-1 flex-col px-4 pb-8 pt-2 sm:px-5">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
      >
        <PassHeading
          title="Where should we send your kit?"
          subtitle="Build resources, perks, and your pass receipt."
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.08, ease: EASE_OUT_EXPO }}
        className="mt-8"
      >
        <label htmlFor="pass-email" className="pass-mono mb-2 block text-white/40">
          Work email
        </label>
        <PassInput
          id="pass-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          value={email}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && valid) onSubmit();
          }}
          placeholder="you@company.com"
        />
      </motion.div>

      {valid && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6"
        >
          <GameButton onClick={onSubmit}>Mint my pass</GameButton>
        </motion.div>
      )}
    </div>
  );
}
