'use client';

import { motion, useReducedMotion } from 'framer-motion';
import GameButton from './GameButton';
import { usePassBrand } from './PassBrandProvider';

interface StickyPassCTAProps {
  onClaim: () => void;
}

export default function StickyPassCTA({ onClaim }: StickyPassCTAProps) {
  const reduce = useReducedMotion();
  const brand = usePassBrand();

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.08] bg-[#06070A]/92 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl sm:px-5"
      role="region"
      aria-label={`Claim ${brand.name} pass`}
    >
      <div className="pass-desktop-footer-inner mx-auto w-full">
        <motion.div
          animate={
            reduce
              ? undefined
              : {
                  scale: [1, 1.008, 1],
                }
          }
          transition={{
            duration: 2.8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="rounded-[14px]"
        >
          <GameButton type="button" variant="primary" shine onClick={onClaim}>
            {brand.ctaLabel}
          </GameButton>
        </motion.div>
      </div>
    </div>
  );
}
