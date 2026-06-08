"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export interface LeaderboardRanking {
  userId: string
  userName: string
  rank: number
  value: number
  avatarUrl?: string | null
  byline?: string
  avatar?: React.ReactNode
}

interface LeaderboardPodiumProps extends React.HTMLAttributes<HTMLDivElement> {
  rankings: LeaderboardRanking[]
}

const PODIUM_ORDER = [2, 1, 3] as const

const PODIUM_HEIGHT: Record<number, string> = {
  1: "h-28 sm:h-32",
  2: "h-20 sm:h-24",
  3: "h-16 sm:h-20",
}

/** NitroStack blue family — extreme lightness spread (bright / deep / ice) */
const PODIUM_TONE: Record<number, string> = {
  1: "from-[#38D4FF] to-[#05A3FD] shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]",
  2: "from-[#1E3A8A] to-[#0B1F3F] shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]",
  3: "from-[#E8F7FF] to-[#93D5F8] shadow-[inset_0_1px_0_rgba(255,255,255,0.55)]",
}

const PODIUM_RANK_COLOR: Record<number, string> = {
  1: "text-[#042033]",
  2: "text-white",
  3: "text-[#0C3A5C]",
}

function PodiumAvatar({
  name,
  avatarUrl,
  avatar,
  rank,
}: {
  name: string
  avatarUrl?: string | null
  avatar?: React.ReactNode
  rank: number
}) {
  if (avatar) return <>{avatar}</>

  return (
    <div
      className={cn(
        "relative flex shrink-0 items-center justify-center overflow-hidden rounded-full ring-2 ring-[#05A3FD]/35",
        rank === 1 ? "h-16 w-16 sm:h-[4.5rem] sm:w-[4.5rem]" : "h-12 w-12 sm:h-14 sm:w-14"
      )}
    >
      {avatarUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={avatarUrl} alt="" className="h-full w-full object-cover" />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-[#187CF4]/20 text-sm font-bold text-white">
          {name.charAt(0).toUpperCase()}
        </div>
      )}
    </div>
  )
}

export function LeaderboardPodium({
  rankings,
  className,
  ...props
}: LeaderboardPodiumProps) {
  const byRank = React.useMemo(() => {
    const map = new Map<number, LeaderboardRanking>()
    rankings.forEach((entry) => map.set(entry.rank, entry))
    return map
  }, [rankings])

  if (rankings.length === 0) return null

  return (
    <div
      className={cn(
        "grid grid-cols-3 items-end gap-2 sm:gap-4",
        className
      )}
      {...props}
    >
      {PODIUM_ORDER.map((rank) => {
        const entry = byRank.get(rank)
        if (!entry) {
          return <div key={rank} className="min-h-[8rem]" aria-hidden />
        }

        return (
          <div key={entry.userId} className="flex flex-col items-center text-center">
            <div className="flex flex-col items-center gap-2.5">
              <PodiumAvatar
                name={entry.userName}
                avatarUrl={entry.avatarUrl}
                avatar={entry.avatar}
                rank={entry.rank}
              />
              <div className="min-w-0 px-1">
                <p className="truncate text-sm font-bold text-white sm:text-[15px]">
                  {entry.userName}
                </p>
              </div>
            </div>
            <div
              className={cn(
                "mt-[calc(0.625rem*1.07)] flex w-full flex-col items-center justify-end rounded-t-2xl bg-gradient-to-b px-2 pb-2.5 pt-3 text-center sm:mt-[calc(0.75rem*1.07)]",
                PODIUM_HEIGHT[entry.rank],
                PODIUM_TONE[entry.rank]
              )}
            >
              <span
                className={cn(
                  "text-lg font-extrabold sm:text-xl",
                  PODIUM_RANK_COLOR[entry.rank]
                )}
              >
                #{entry.rank}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
