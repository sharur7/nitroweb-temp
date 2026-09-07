import React from 'react';
import { Lightbulb, Info, AlertTriangle, AlertOctagon, CheckCircle2 } from 'lucide-react';

export type CalloutType = 'tip' | 'info' | 'warning' | 'caution' | 'success';

interface CalloutProps {
  type?: CalloutType | string;
  title?: string;
  content: string;
}

const calloutConfig: Record<
  CalloutType,
  {
    icon: React.ComponentType<{ className?: string }>;
    defaultTitle: string;
    containerClass: string;
    iconClass: string;
    titleClass: string;
    borderClass: string;
  }
> = {
  tip: {
    icon: Lightbulb,
    defaultTitle: 'Tip',
    containerClass: 'bg-emerald-500/10 border-emerald-500/30',
    iconClass: 'text-emerald-400',
    titleClass: 'text-emerald-400',
    borderClass: 'border-l-emerald-400',
  },
  info: {
    icon: Info,
    defaultTitle: 'Note',
    containerClass: 'bg-signal-blue/10 border-signal-blue/30',
    iconClass: 'text-signal-blue',
    titleClass: 'text-signal-blue',
    borderClass: 'border-l-signal-blue',
  },
  warning: {
    icon: AlertTriangle,
    defaultTitle: 'Warning',
    containerClass: 'bg-amber-500/10 border-amber-500/30',
    iconClass: 'text-amber-400',
    titleClass: 'text-amber-400',
    borderClass: 'border-l-amber-400',
  },
  caution: {
    icon: AlertOctagon,
    defaultTitle: 'Caution',
    containerClass: 'bg-rose-500/10 border-rose-500/30',
    iconClass: 'text-rose-400',
    titleClass: 'text-rose-400',
    borderClass: 'border-l-rose-400',
  },
  success: {
    icon: CheckCircle2,
    defaultTitle: 'Success',
    containerClass: 'bg-emerald-500/10 border-emerald-500/30',
    iconClass: 'text-emerald-400',
    titleClass: 'text-emerald-400',
    borderClass: 'border-l-emerald-400',
  },
};

export function Callout({ type = 'info', title, content }: CalloutProps) {
  const normalizedType = (type?.toLowerCase() || 'info') as CalloutType;
  const config = calloutConfig[normalizedType] || calloutConfig.info;
  const Icon = config.icon;
  const displayTitle = title || config.defaultTitle;

  return (
    <aside
      className={`my-6 p-4 sm:p-5 rounded-xl border border-l-4 ${config.containerClass} ${config.borderClass} transition-all`}
      role="note"
      aria-label={displayTitle}
    >
      <div className="flex items-start gap-3.5">
        <div className={`mt-0.5 flex-shrink-0 ${config.iconClass}`}>
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          {displayTitle && (
            <h4 className={`text-sm font-semibold mb-1 tracking-wide font-poppins ${config.titleClass}`}>
              {displayTitle}
            </h4>
          )}
          <div className="text-sm text-foreground/80 leading-relaxed whitespace-pre-line">
            {content}
          </div>
        </div>
      </div>
    </aside>
  );
}
