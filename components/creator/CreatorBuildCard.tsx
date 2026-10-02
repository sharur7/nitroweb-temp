import Link from 'next/link';
import { ArrowUpRight, ThumbsUp } from 'lucide-react';
import type { SanityCreatorBuild } from '@/sanity/lib/creator-types';
import CreatorAvatar from '@/components/creator/CreatorAvatar';
import {
  DeploymentStatusBadge,
  DomainChip,
  IdeaTypeBadge,
} from '@/components/creator/CreatorBadges';

interface CreatorBuildCardProps {
  creatorId: string;
  build: SanityCreatorBuild;
  showCreator?: boolean;
}

export default function CreatorBuildCard({
  creatorId,
  build,
  showCreator = false,
}: CreatorBuildCardProps) {
  const cover = build.images?.[0] ?? null;
  const title = build.ideaText ?? 'Untitled build';

  return (
    <Link
      href={`/creator/${creatorId}/builds/${build.mongoId}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-muted/20 transition-all hover:border-signal-blue/40 hover:bg-muted/40"
    >
      <div className="relative aspect-[1200/630] overflow-hidden bg-muted/40">
        {cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={cover}
            alt=""
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-signal-blue/10 to-muted/30">
            <span className="font-poppins text-sm font-medium text-foreground/35">No preview</span>
          </div>
        )}
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <IdeaTypeBadge type={build.ideaType} />
          <DeploymentStatusBadge status={build.deploymentStatus} />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap items-center gap-2">
          <DomainChip domain={build.domain} />
          {typeof build.upvoteCount === 'number' && (
            <span className="inline-flex items-center gap-1 text-xs text-foreground/45">
              <ThumbsUp className="h-3.5 w-3.5" aria-hidden />
              {build.upvoteCount}
            </span>
          )}
        </div>

        <h3 className="font-poppins text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-signal-blue">
          {title}
        </h3>

        {build.descriptionMd && (
          <p className="line-clamp-2 text-sm leading-relaxed text-foreground/50">
            {build.descriptionMd.replace(/[#*`_[\]()>-]/g, ' ').slice(0, 160)}
          </p>
        )}

        {showCreator && build.creatorName && (
          <div className="flex items-center gap-2 border-t border-border/60 pt-3">
            <CreatorAvatar
              src={build.creatorPictureUrl}
              name={build.creatorName}
              size={28}
            />
            <div className="min-w-0">
              <p className="truncate text-xs text-foreground/40">Built by</p>
              <p className="truncate text-sm font-medium text-foreground/75">{build.creatorName}</p>
            </div>
          </div>
        )}

        <span className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-signal-blue">
          View build
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}
