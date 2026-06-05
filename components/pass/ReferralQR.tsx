'use client';

import { motion } from 'framer-motion';
import { EASE_OUT_EXPO } from '@/components/creator-pass/motion-primitives';

interface ReferralQRProps {
  url: string;
  invites: number;
}

export default function ReferralQR({ url, invites }: ReferralQRProps) {
  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&margin=8&color=05A3FD&bgcolor=0A0B10&data=${encodeURIComponent(url)}`;

  return (
    <motion.div
      key={invites}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
      className="flex flex-col items-center gap-4"
    >
      <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={qrSrc}
          alt="QR code for your referral link"
          width={148}
          height={148}
          className="block size-[148px] rounded-lg"
        />
      </div>
      <p className="max-w-[260px] truncate pass-mono text-[10px] text-white/35">{url}</p>
    </motion.div>
  );
}
