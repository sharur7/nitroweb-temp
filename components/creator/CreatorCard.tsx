import Link from 'next/link';
import { ArrowUpRight, Hammer, Users } from 'lucide-react';
import type { SanityCreatorListItem } from '@/sanity/lib/creator-types';
import CreatorAvatar from '@/components/creator/CreatorAvatar';

interface CreatorCardProps {
  creator: SanityCreatorListItem;
}

export default function CreatorCard({ creator }: CreatorCardProps) {
  const name = creator.name ?? 'Creator';

  return (
    <Link
      href={`/creator/${creator.mongoId}`}
      className="group flex items-center gap-4 rounded-2xl border border-border bg-muted/20 p-4 transition-all hover:border-signal-blue/40 hover:bg-muted/40 sm:p-5"
    >
      <CreatorAvatar src={creator.pictureUrl} name={name} size={56} />
      <div className="min-w-0 flex-1">
        <h3 className="truncate font-poppins text-lg font-semibold text-foreground transition-colors group-hover:text-signal-blue">
          {name}
        </h3>
        <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-foreground/45">
          {typeof creator.referralCount === 'number' && (
            <span className="inline-flex items-center gap-1">
              <Users className="h-3.5 w-3.5" aria-hidden />
              {creator.referralCount} referral{creator.referralCount === 1 ? '' : 's'}
            </span>
          )}
          {typeof creator.buildCount === 'number' && (
            <span className="inline-flex items-center gap-1">
              <Hammer className="h-3.5 w-3.5" aria-hidden />
              {creator.buildCount} build{creator.buildCount === 1 ? '' : 's'}
            </span>
          )}
        </div>
        {creator.referralId && (
          <p className="mt-2 font-mono text-[11px] tracking-wide text-foreground/35">
            {creator.referralId}
          </p>
        )}
      </div>
      <ArrowUpRight className="h-5 w-5 shrink-0 text-foreground/25 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal-blue" />
    </Link>
  );
}
