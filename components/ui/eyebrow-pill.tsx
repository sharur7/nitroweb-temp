import React from 'react';
import { cn } from '@/lib/utils';

/**
 * Section eyebrow pill — the same treatment used by existing homepage sections
 * (StartupPartners, "NitroStack in production", FAQ) so /sdk headers match them.
 */
export function EyebrowPill({
    children,
    icon,
    className,
}: {
    children: React.ReactNode;
    icon?: React.ReactNode;
    className?: string;
}) {
    return (
        <div
            className={cn(
                'inline-flex max-w-full items-center gap-2 rounded-full border border-foreground/10 bg-foreground/[0.03] px-3.5 py-1.5 backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04]',
                className
            )}
        >
            {icon ? (
                <span className="inline-flex shrink-0 text-[#187CF4] dark:text-[#9BD0FF] [&_svg]:h-3.5 [&_svg]:w-3.5" aria-hidden>
                    {icon}
                </span>
            ) : (
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#05A3FD]" aria-hidden />
            )}
            <span className="font-poppins text-[11px] font-semibold uppercase leading-snug tracking-[0.16em] text-[#187CF4] dark:text-[#9BD0FF]">
                {children}
            </span>
        </div>
    );
}
