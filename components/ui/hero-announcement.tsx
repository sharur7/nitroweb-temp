'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AnimatedShinyText } from '@/components/ui/animated-shiny-text';
import { track } from '@/lib/posthog';

interface HeroAnnouncementProps {
  href?: string;
  label?: string;
  className?: string;
}

export function HeroAnnouncement({
  href = '/pass',
  label = 'Join Creator program',
  className,
}: HeroAnnouncementProps) {
  return (
    <Link
      href={href}
      onClick={() =>
        track('activation_creator_program_clicked', {
          source_page: '/',
          source_section: 'hero_announcement',
        })
      }
      className={cn(
        'group relative mx-auto grid max-w-full cursor-pointer overflow-hidden rounded-full px-[2px] py-[2px] shadow-[0_1000px_0_0_hsl(0_0%_8%)_inset] transition-colors duration-200',
        className,
      )}
    >
      <span aria-hidden className="pointer-events-none absolute inset-0">
        <span className="absolute inset-0 h-full w-full animate-flip overflow-hidden rounded-full [mask:linear-gradient(white,_transparent_50%)]">
          <span className="absolute aspect-square w-[200%] animate-rotate bg-[conic-gradient(from_0deg,transparent_0_300deg,#187CF4_320deg,#05A3FD_340deg,transparent_360deg)] [inset:0_auto_auto_50%] [translate:-50%_-15%]" />
        </span>
      </span>

      <span
        aria-hidden
        className="absolute inset-[1px] rounded-full bg-background transition-colors duration-200 group-hover:bg-neutral-900"
      />

      <AnimatedShinyText
        shimmerWidth={160}
        className="relative z-10 mx-0 inline-flex items-center justify-center whitespace-nowrap px-4 py-1.5 text-sm font-medium text-foreground transition ease-out hover:duration-300 dark:text-neutral-200"
      >
        <span>{label}</span>
        <ArrowRight className="ml-1.5 size-3.5 shrink-0 transition-transform duration-300 ease-in-out group-hover:translate-x-0.5" />
      </AnimatedShinyText>
    </Link>
  );
}
