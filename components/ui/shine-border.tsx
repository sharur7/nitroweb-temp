"use client";

import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { DIcons, type ValidIcon } from "dicons";

type TColorProp = string | string[];

interface ShineBorderProps {
  borderRadius?: number;
  borderWidth?: number;
  duration?: number;
  color?: TColorProp;
  className?: string;
  children: ReactNode;
}

export interface TimelineEntry {
  label: string;
  message: ReactNode;
  icon: {
    name: ValidIcon;
    textColor: string;
    borderColor: string;
  };
}

export function ShineBorder({
  borderRadius = 24,
  borderWidth = 1,
  duration = 14,
  color = "#187CF4",
  className,
  children,
}: ShineBorderProps) {
  return (
    <div
      style={
        {
          "--border-radius": `${borderRadius}px`,
        } as React.CSSProperties
      }
      className={cn(
        "relative grid h-full w-full place-items-center rounded-[var(--border-radius)] bg-background/55 p-3 text-foreground backdrop-blur-xl",
        className,
      )}
    >
      <div
        style={
          {
            "--border-width": `${borderWidth}px`,
            "--border-radius": `${borderRadius}px`,
            "--shine-pulse-duration": `${duration}s`,
            "--mask-linear-gradient":
              "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            "--background-radial-gradient": `radial-gradient(transparent,transparent, ${
              color instanceof Array ? color.join(",") : color
            },transparent,transparent)`,
          } as React.CSSProperties
        }
        className='before:absolute before:inset-0 before:size-full before:rounded-[var(--border-radius)] before:p-[--border-width] before:content-[""] before:[background-image:--background-radial-gradient] before:[background-size:300%_300%] before:[animation:shine-pulse_var(--shine-pulse-duration)_infinite_linear] before:[mask:--mask-linear-gradient] before:[mask-composite:exclude] before:![-webkit-mask-composite:xor]'
      />
      {children}
    </div>
  );
}

export function TimelineContainer({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("mx-auto flex w-full max-w-md flex-col justify-center gap-3", className)}>
      {children}
    </div>
  );
}

export function TimelineEvent({
  label,
  message,
  icon,
  isLast = false,
}: TimelineEntry & {
  isLast?: boolean;
}) {
  const Icon = DIcons[icon.name];

  return (
    <div className="group relative flex gap-4 rounded-2xl border border-white/8 bg-white/[0.03] p-3 transition-colors hover:border-border hover:bg-white/[0.05]">
      <div className="relative shrink-0">
        <div
          className={cn(
            "rounded-full border bg-background/80 p-2 shadow-[0_0_20px_rgba(24,124,244,0.12)]",
            icon.borderColor,
          )}
        >
          <Icon className={cn("h-4 w-4", icon.textColor)} />
        </div>
        {!isLast ? (
          <div className="absolute inset-x-0 top-10 mx-auto h-[calc(100%+16px)] w-px bg-gradient-to-b from-white/20 via-[#187CF4]/50 to-transparent" />
        ) : null}
      </div>

      <div className="mt-0.5 flex flex-1 flex-col gap-1.5">
        <p className="text-sm font-semibold text-foreground md:text-base">{label}</p>
        <div className="text-xs leading-relaxed text-foreground/60 md:text-sm">{message}</div>
      </div>
    </div>
  );
}

export function Timeline({
  events,
  className,
}: {
  events: TimelineEntry[];
  className?: string;
}) {
  return (
    <TimelineContainer className={className}>
      {events.map((event, i) => (
        <TimelineEvent
          key={`${event.label}-${i}`}
          isLast={i === events.length - 1}
          {...event}
        />
      ))}
    </TimelineContainer>
  );
}
