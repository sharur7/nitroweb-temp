import type {
  CreatorBuildDeploymentStatus,
  CreatorProgramIdeaType,
} from '@/sanity/lib/creator-types';

const STATUS_STYLES: Record<CreatorBuildDeploymentStatus, string> = {
  draft: 'border-border bg-muted/60 text-foreground/55',
  deploying: 'border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400',
  deployed: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  failed: 'border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400',
};

const TYPE_STYLES: Record<CreatorProgramIdeaType, string> = {
  app: 'border-signal-blue/30 bg-signal-blue/10 text-signal-blue',
  server: 'border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-400',
};

export function DeploymentStatusBadge({
  status,
}: {
  status: CreatorBuildDeploymentStatus | null | undefined;
}) {
  if (!status) return null;
  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${STATUS_STYLES[status]}`}
    >
      {status}
    </span>
  );
}

export function IdeaTypeBadge({ type }: { type: CreatorProgramIdeaType | null | undefined }) {
  if (!type) return null;
  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${TYPE_STYLES[type]}`}
    >
      {type}
    </span>
  );
}

export function DomainChip({ domain }: { domain: string | null | undefined }) {
  if (!domain) return null;
  return (
    <span className="inline-flex rounded-full border border-border bg-muted/50 px-2.5 py-0.5 text-[11px] font-medium text-foreground/60">
      {domain}
    </span>
  );
}
