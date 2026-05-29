'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';

interface NitroLogoProps {
  size?: number;
  className?: string;
  withText?: boolean;
}

export default function NitroLogo({
  size = 24,
  className,
  withText = false,
}: NitroLogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <span
        className="relative shrink-0 overflow-hidden rounded-md"
        style={{ width: size, height: size }}
      >
        <Image
          src="/logo.png"
          alt="NitroStack"
          fill
          sizes={`${size}px`}
          className="object-contain"
        />
      </span>
      {withText && (
        <span className="font-heading text-[13px] font-bold tracking-wide text-white">
          NitroStack
        </span>
      )}
    </span>
  );
}
