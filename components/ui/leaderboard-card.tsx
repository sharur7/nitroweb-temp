"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import {
  LeaderboardPodium,
  type LeaderboardRanking as LeaderboardPodiumRanking,
} from "@/components/ui/leaderboard-podium"
import {
  LeaderboardRankings,
  type LeaderboardRankingItem,
} from "@/components/ui/leaderboard-rankings"

interface LeaderboardRunOption {
  id: string
  label: string
}

interface LeaderboardCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  heroTitle?: boolean
  fromDate?: string | Date
  toDate?: string | Date
  showDateRange?: boolean
  podiumRankings: LeaderboardPodiumRanking[]
  rankings: LeaderboardRankingItem[]
  currentUserId?: string
  runOptions?: LeaderboardRunOption[]
  selectedRunId?: string
  onRunChange?: (runId: string) => void
  onItemClick?: (item: LeaderboardRankingItem) => void
  showPagination?: boolean
  defaultPageSize?: number
}

function formatRangeDate(date: string | Date) {
  const parsed = date instanceof Date ? date : new Date(date)
  if (Number.isNaN(parsed.getTime())) return ""

  return parsed.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

const LeaderboardCard = React.forwardRef<HTMLDivElement, LeaderboardCardProps>(
  (
    {
      className,
      title = "Leaderboard",
      heroTitle = false,
      fromDate,
      toDate,
      showDateRange = false,
      podiumRankings,
      rankings,
      currentUserId,
      runOptions,
      selectedRunId,
      onRunChange,
      onItemClick,
      showPagination = true,
      defaultPageSize = 10,
      ...props
    },
    ref
  ) => {
    const fromLabel = fromDate ? formatRangeDate(fromDate) : ""
    const toLabel = toDate ? formatRangeDate(toDate) : ""
    const resolvedRunId = selectedRunId ?? runOptions?.[0]?.id ?? ""
    const hasOnRunChange = Boolean(onRunChange)
    const [localRunId, setLocalRunId] = React.useState(resolvedRunId)

    React.useEffect(() => {
      if (hasOnRunChange) return
      setLocalRunId(resolvedRunId)
    }, [hasOnRunChange, resolvedRunId])

    const activeRunId = hasOnRunChange ? resolvedRunId : localRunId

    return (
      <div ref={ref} className={cn("p-0", className)} {...props}>
        <div
          className={cn(
            "mb-[calc(2.25rem*1.07)] flex items-start gap-4 sm:mb-[calc(2.75rem*1.07)]",
            heroTitle ? "justify-center" : "justify-between"
          )}
        >
          <div className={heroTitle ? "w-full text-center" : undefined}>
            <h3
              className={cn(
                heroTitle
                  ? "pass-display text-center text-[clamp(2rem,8vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.04em] pass-hero-gradient"
                  : "text-xl font-bold text-white sm:text-2xl"
              )}
            >
              {title}
            </h3>
            {showDateRange && fromLabel && toLabel ? (
              <p className="mt-1 text-sm text-white/50">
                {fromLabel} - {toLabel}
              </p>
            ) : null}
          </div>

          {runOptions && runOptions.length > 0 ? (
            <select
              aria-label="Select leaderboard run"
              value={activeRunId}
              onChange={(e) => {
                if (onRunChange) {
                  onRunChange(e.target.value)
                  return
                }
                setLocalRunId(e.target.value)
              }}
              className="rounded-md border border-white/10 bg-[#0f1a1e] px-3 py-1.5 text-sm text-white"
            >
              {runOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          ) : null}
        </div>

        <LeaderboardPodium rankings={podiumRankings} className="mb-[calc(1.25rem*1.21)] sm:mb-[calc(1.5rem*1.21)]" />

        <LeaderboardRankings
          rankings={rankings}
          currentUserId={currentUserId}
          showPagination={showPagination}
          defaultPageSize={defaultPageSize}
          onItemClick={onItemClick}
        />
      </div>
    )
  }
)

LeaderboardCard.displayName = "LeaderboardCard"

export { LeaderboardCard }
export type { LeaderboardCardProps, LeaderboardRunOption }
