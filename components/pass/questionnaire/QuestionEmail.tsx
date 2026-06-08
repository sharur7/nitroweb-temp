'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { EASE_OUT_EXPO } from '@/components/creator-pass/motion-primitives';
import GameButton from '../GameButton';
import { PassHeading, PassInput, PassStickyFooter, usePassStickyScrollPadding } from '../pass-ui';

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

interface QuestionEmailProps {
  email: string;
  isSubmitting?: boolean;
  error?: string | null;
  onChange: (email: string) => void;
  onSubmit: () => void | Promise<void>;
}

export default function QuestionEmail({
  email,
  isSubmitting = false,
  error = null,
  onChange,
  onSubmit,
}: QuestionEmailProps) {
  const valid = isValidEmail(email);
  const scrollPadding = usePassStickyScrollPadding(valid);

  return (
    <>
      <div className={`flex flex-1 flex-col px-4 pt-2 sm:px-5 ${scrollPadding}`}>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
        >
          <PassHeading title="Where do we send your Starter Kit and the free perks?" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08, ease: EASE_OUT_EXPO }}
          className="mt-8"
        >
          <PassInput
            id="pass-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={email}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && valid && !isSubmitting) onSubmit();
            }}
            placeholder="Enter Your email"
          />
        </motion.div>

        {error ? (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-[13px] leading-relaxed text-red-200"
            role="alert"
          >
            {error}
          </motion.p>
        ) : null}
      </div>

      <AnimatePresence>
        {valid ? (
          <motion.div
            key="email-continue"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
          >
            <PassStickyFooter>
              <GameButton disabled={isSubmitting} onClick={onSubmit}>
                {isSubmitting ? 'One moment…' : "You're all set"}
              </GameButton>
            </PassStickyFooter>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
