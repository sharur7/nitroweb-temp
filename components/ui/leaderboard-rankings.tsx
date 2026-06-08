"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"

export interface LeaderboardRankingItem {
  userId: string
  rank: number
  userName: string
  byline: string
  value: number
  displayed: boolean
  avatarUrl?: string | null
  avatar?: React.ReactNode
  categoryLabel?: string
  ideaText?: string
}

interface LeaderboardRankingsProps extends React.HTMLAttributes<HTMLDivElement> {
  rankings: LeaderboardRankingItem[]
  currentUserId?: string
  showPagination?: boolean
  defaultPageSize?: number
  onItemClick?: (item: LeaderboardRankingItem) => void
}

function RankingAvatar({
  name,
  avatarUrl,
  avatar,
}: {
  name: string
  avatarUrl?: string | null
  avatar?: React.ReactNode
}) {
  if (avatar) return <>{avatar}</>

  return (
    <div className="flex h-[4.5rem] w-[4.5rem] shrink-0 items-center justify-center overflow-hidden rounded-2xl sm:h-[4.75rem] sm:w-[4.75rem]">
      {avatarUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={avatarUrl} alt="" className="h-full w-full object-cover" />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-[#187CF4]/15 text-base font-bold text-white">
          {name.charAt(0).toUpperCase()}
        </div>
      )}
    </div>
  )
}

export function LeaderboardRankings({
  rankings,
  currentUserId,
  showPagination = false,
  defaultPageSize = 10,
  onItemClick,
  className,
  ...props
}: LeaderboardRankingsProps) {
  const visible = rankings.filter((item) => item.displayed)
  const [page, setPage] = React.useState(1)
  const pageSize = defaultPageSize
  const totalPages = Math.max(1, Math.ceil(visible.length / pageSize))
  const safePage = Math.min(page, totalPages)
  const start = (safePage - 1) * pageSize
  const pageItems = visible.slice(start, start + pageSize)

  React.useEffect(() => {
    setPage((current) => Math.min(current, totalPages))
  }, [totalPages])

  return (
    <div className={cn("space-y-0", className)} {...props}>
      <ul className="divide-y divide-white/[0.06] [&>li:first-child_button]:!pt-[calc(0.75rem*1.21)] sm:[&>li:first-child_button]:!pt-[calc(0.875rem*1.21)]" role="list">
        {pageItems.map((item, i) => {
          const isCurrent = currentUserId === item.userId
          const label = item.categoryLabel ?? item.byline
          const idea = item.ideaText ?? item.byline

          return (
            <motion.li
              key={`${item.userId}-${item.rank}`}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-16px" }}
              transition={{ duration: 0.35, delay: i * 0.025 }}
            >
              <button
                type="button"
                onClick={() => onItemClick?.(item)}
                className={cn(
                  "flex w-full items-start gap-4 pb-5 pt-5 text-left transition-colors sm:gap-5 sm:pb-6 sm:pt-6",
                  onItemClick ? "cursor-pointer hover:bg-white/[0.025]" : "cursor-default",
                  isCurrent && "bg-[#05A3FD]/[0.04]"
                )}
              >
                <RankingAvatar
                  name={item.userName}
                  avatarUrl={item.avatarUrl}
                  avatar={item.avatar}
                />

                <div className="min-w-0 flex-1 self-center">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="min-w-0 truncate text-[21px] font-bold leading-tight text-white sm:text-[22px]">
                      {item.userName}
                    </p>
                    <span className="shrink-0 text-[21px] font-bold tabular-nums leading-none text-white/40 sm:text-[22px]">
                      #{item.rank}
                    </span>
                  </div>
                  <p className="mt-2.5 flex min-w-0 items-center gap-2 text-[16.5px] leading-snug sm:mt-3 sm:text-[17.5px]">
                    <span className="shrink-0 font-semibold text-[#9BD0FF]">{label}</span>
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-white/40"
                      aria-hidden
                    />
                    <span className="min-w-0 truncate text-white/65">{idea}</span>
                  </p>
                </div>
              </button>
            </motion.li>
          )
        })}
      </ul>

      {showPagination && totalPages > 1 ? (
        <div className="flex items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={safePage <= 1}
            className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-white/10 px-3 text-sm text-white/70 transition-colors hover:bg-white/5 disabled:opacity-40"
            aria-label="Previous page"
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Previous</span>
          </button>
          <span className="text-xs text-white/45">
            Page {safePage} of {totalPages}
          </span>
          <button
            type="button"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={safePage >= totalPages}
            className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-white/10 px-3 text-sm text-white/70 transition-colors hover:bg-white/5 disabled:opacity-40"
            aria-label="Next page"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      ) : null}
    </div>
  )
}
