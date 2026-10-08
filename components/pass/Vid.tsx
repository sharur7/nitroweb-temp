'use client';

import { motion } from 'framer-motion';
import { GlowingEffect } from '@/components/ui/glowing-effect';

export const LANDING_PAGE_VIDEO_SRC =
  'https://res.cloudinary.com/pozsrvi8/video/upload/v1791326691/NitrostackPromo_1080p.mp4';

/** Landing-page hero video with pass glow border */
export default function Vid() {
  return (
    <motion.div
      whileHover={{ scale: 1.004 }}
      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
      className="group relative w-full"
    >
      <div className="relative overflow-hidden rounded-[1.25rem] border border-white/[0.12] p-2.5 sm:rounded-[1.5rem] sm:p-3">
        <GlowingEffect
          spread={40}
          glow
          disabled={false}
          proximity={64}
          inactiveZone={0.01}
          borderWidth={4}
          variant="blue"
        />
        <div className="relative overflow-hidden rounded-xl bg-[#06070A] shadow-[0_20px_60px_-24px_rgba(5,163,253,0.35)]">
          <div className="relative aspect-video w-full">
            <video
              src={LANDING_PAGE_VIDEO_SRC}
              poster="/assets/nitrostack-banner.png"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="h-full w-full object-cover"
              aria-label="NitroStack product demo"
            >
              <source src={LANDING_PAGE_VIDEO_SRC} type="video/mp4" />
              <source src="/assets/main_page.mp4" type="video/mp4" />
            </video>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
