'use client';

import Image from 'next/image';
import Link from 'next/link';

import { usePassBrand } from './PassBrandProvider';

interface PassPartnershipBannerProps {
  /** Style: full pill on landing, compact micro-line on inner steps. */
  variant?: 'pill' | 'inline';
  className?: string;
}

/**
 * Co-brand banner that highlights the NitroStack × MCP To The Moon
 * partnership and the MoonPack community offer.
 *
 * - On /pass (brand = nitrostack) it surfaces the MoonPack community via the
 *   MCP To The Moon logo.
 * - On /moonpack (brand = moonpack) it surfaces the NitroStack co-brand and
 *   reinforces that the MoonPack is powered by NitroStack.
 *
 * Internal partner URLs are routed via Next `<Link>`, external URLs open in a
 * new tab.
 */
export default function PassPartnershipBanner({
  variant = 'pill',
  className = '',
}: PassPartnershipBannerProps) {
  const brand = usePassBrand();
  const partner = brand.partner;

  if (!partner) return null;

  const isPill = variant === 'pill';
  const isExternal = /^https?:\/\//.test(partner.url);

  const classes = [
    'group inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-md transition-colors hover:border-[#05A3FD]/40 hover:bg-white/[0.06]',
    isPill ? 'px-3 py-1.5 sm:px-3.5 sm:py-2' : 'px-2.5 py-1',
    className,
  ].join(' ');

  const ariaLabel = `${brand.name} × ${partner.name} partnership`;

  const inner = (
    <>
      <span className="flex items-center -space-x-1.5">
        <span
          className={[
            'relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-black ring-1 ring-white/20',
            isPill ? 'h-5 w-5' : 'h-4 w-4',
          ].join(' ')}
        >
          <Image
            src={brand.logoUrl}
            alt={brand.name}
            fill
            sizes="20px"
            className="object-contain p-0.5"
            unoptimized={brand.logoUrl.startsWith('http')}
          />
        </span>
        <span
          className={[
            'relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-black ring-1 ring-white/20',
            isPill ? 'h-5 w-5' : 'h-4 w-4',
          ].join(' ')}
        >
          <Image
            src={partner.logoUrl}
            alt={partner.name}
            fill
            sizes="20px"
            className="object-contain p-0.5"
            unoptimized={partner.logoUrl.startsWith('http')}
          />
        </span>
      </span>
      <span className="flex min-w-0 items-center gap-1.5">
        <span
          className={[
            'whitespace-nowrap font-poppins font-semibold uppercase tracking-[0.14em] text-[#9BD0FF]',
            isPill ? 'text-[10px] sm:text-[11px]' : 'text-[9.5px]',
          ].join(' ')}
        >
          Exclusive partnership
        </span>
        <span
          aria-hidden
          className={[
            'rounded-full bg-white/10',
            isPill ? 'h-1 w-1' : 'hidden h-[3px] w-[3px] sm:inline-block',
          ].join(' ')}
        />
        <span
          className={[
            'whitespace-nowrap font-poppins font-medium text-white/70 group-hover:text-white',
            isPill ? 'text-[11px] sm:text-[12px]' : 'text-[10.5px]',
          ].join(' ')}
        >
          {brand.name} × {partner.name}
        </span>
      </span>
    </>
  );

  if (isExternal) {
    return (
      <a
        href={partner.url}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        aria-label={ariaLabel}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={partner.url} className={classes} aria-label={ariaLabel}>
      {inner}
    </Link>
  );
}
