'use client';

import Image from 'next/image';

interface PassBrandProps {
  size?: number;
}

export default function PassBrand({ size = 28 }: PassBrandProps) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        className="relative shrink-0 overflow-hidden rounded-[9px] ring-1 ring-[#05A3FD]/30"
        style={{ width: size, height: size }}
      >
        <Image src="/logo.png" alt="" fill sizes={`${size}px`} className="object-contain" />
      </span>
      <span className="pass-display text-[15px] leading-none tracking-[-0.04em] text-white">
        Nitro<span className="text-[#05A3FD]">Stack</span>
      </span>
    </span>
  );
}
