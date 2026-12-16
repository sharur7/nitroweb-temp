'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

const tile = 'rounded-xl bg-foreground/[0.03] p-4 dark:bg-white/[0.03]';

/** Token use with and without Code Mode. */
export function TokenBars() {
  const reduce = useReducedMotion();
  const rows = [
    { label: 'Tool calls one by one', value: 100, tone: 'bg-foreground/20 dark:bg-white/20', note: '12 round-trips' },
    { label: 'Code Mode', value: 6, tone: 'bg-[#187CF4]', note: '1 round-trip' },
  ];
  return (
    <div className={cn(tile, 'space-y-4')}>
      {rows.map((r) => (
        <div key={r.label}>
          <div className="mb-1.5 flex justify-between text-xs text-muted-foreground">
            <span>{r.label}</span>
            <span>{r.note}</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-foreground/[0.06]">
            <motion.div
              className={cn('h-full rounded-full', r.tone)}
              initial={{ width: reduce ? `${r.value}%` : 0 }}
              whileInView={{ width: `${r.value}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>
      ))}
      <p className="text-xs text-muted-foreground">
        Up to <span className="text-foreground">98% fewer tokens</span> on multi-step tasks.
      </p>
    </div>
  );
}

/** The same tool in both languages. */
export function LanguagePair() {
  return (
    <div className="grid grid-cols-1 gap-2 font-mono text-[11.5px] leading-relaxed">
      <div className={tile}>
        <p className="mb-2 font-poppins text-[11px] text-muted-foreground">TypeScript</p>
        <p className="text-[#C2410C] dark:text-[#FFB86B]">@Tool(&#123; name &#125;)</p>
        <p className="text-foreground/80">inputSchema: z.object()</p>
      </div>
      <div className={tile}>
        <p className="mb-2 font-poppins text-[11px] text-muted-foreground">Python</p>
        <p className="text-[#C2410C] dark:text-[#FFB86B]">@tool(name=…)</p>
        <p className="text-foreground/80">input_schema=BaseModel</p>
      </div>
    </div>
  );
}

/** Guard chain that runs before a tool. */
export function GuardChain({ steps = ['OAuth 2.1', 'Scopes', 'Rate limit', 'Tool'] }: { steps?: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs">
      {steps.map((s, i) => (
        <React.Fragment key={s}>
          <span className={cn('rounded-full px-3 py-1.5', i === steps.length - 1 ? 'bg-[#187CF4] text-white' : 'bg-foreground/[0.05] text-foreground/80 dark:bg-white/[0.06]')}>{s}</span>
          {i < steps.length - 1 ? <span className="h-px w-4 bg-[#187CF4]/50" /> : null}
        </React.Fragment>
      ))}
    </div>
  );
}

/** Ops Canvas in miniature: a prompt fanning out to tool calls. */
export function MiniCanvas() {
  const nodes = [
    { x: 14, y: 50, label: 'Prompt', main: true },
    { x: 52, y: 22, label: 'search_orders' },
    { x: 52, y: 78, label: 'get_customer' },
    { x: 88, y: 50, label: 'Answer', main: true },
  ];
  return (
    <div className={cn(tile, 'relative h-36')}>
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden>
        {[
          [14, 50, 52, 22],
          [14, 50, 52, 78],
          [52, 22, 88, 50],
          [52, 78, 88, 50],
        ].map(([x1, y1, x2, y2], i) => (
          <path key={i} d={`M${x1} ${y1} C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}`} stroke="#187CF4" strokeOpacity="0.5" strokeWidth="0.6" fill="none" vectorEffect="non-scaling-stroke" strokeDasharray="3 3" className="landing-pulse" pathLength={100} />
        ))}
      </svg>
      {nodes.map((n) => (
        <span
          key={n.label}
          className={cn(
            'absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px]',
            n.main ? 'bg-[#187CF4] text-white' : 'bg-white text-foreground dark:bg-muted'
          )}
          style={{ left: `${n.x}%`, top: `${n.y}%` }}
        >
          {n.label}
        </span>
      ))}
    </div>
  );
}

/** Voice mode waveform. */
export function Waveform() {
  const reduce = useReducedMotion();
  const bars = [6, 14, 22, 12, 28, 18, 9, 24, 30, 16, 10, 20, 26, 12, 7, 18, 24, 11];
  return (
    <div className={cn(tile, 'flex h-20 items-center justify-center gap-1')}>
      {bars.map((h, i) => (
        <motion.span
          key={i}
          className="w-1 rounded-full bg-[#187CF4]/70"
          style={{ height: h }}
          animate={reduce ? undefined : { scaleY: [1, 0.45, 1] }}
          transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.06, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}

/** Server tabs. */
export function ServerTabs() {
  const tabs = ['billing-mcp', 'crm-mcp', 'search-mcp', 'All'];
  return (
    <div className="flex flex-wrap gap-1.5 text-xs">
      {tabs.map((t, i) => (
        <span key={t} className={cn('flex items-center gap-1.5 rounded-lg px-3 py-1.5', i === 0 ? 'bg-[#187CF4]/10 text-[#1366D6] dark:text-[#9BD0FF]' : 'bg-foreground/[0.04] text-muted-foreground dark:bg-white/[0.05]')}>
          {t !== 'All' ? <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> : null}
          {t}
        </span>
      ))}
    </div>
  );
}

/** Request traffic with scale to zero. */
export function TrafficSpark() {
  const pts = [2, 2, 3, 10, 26, 40, 34, 46, 30, 18, 8, 2, 0, 0, 4, 16, 30, 22, 12, 4];
  const w = 100 / (pts.length - 1);
  const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${(i * w).toFixed(1)} ${(50 - p).toFixed(1)}`).join(' ');
  return (
    <div className={tile}>
      <div className="mb-2 flex justify-between text-xs text-muted-foreground">
        <span>Requests / min</span>
        <span>Instances 0 → 6 → 0</span>
      </div>
      <svg viewBox="0 0 100 52" className="h-20 w-full" preserveAspectRatio="none" aria-hidden>
        <defs>
          <linearGradient id="spark-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#187CF4" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#187CF4" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`${d} L100 52 L0 52 Z`} fill="url(#spark-fill)" />
        <path d={d} fill="none" stroke="#187CF4" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}

/** Deploy history with a rollback. */
export function DeployList() {
  const rows = [
    { sha: 'a41c9e2', msg: 'Add refund tool', state: 'Live', live: true },
    { sha: '7be03d1', msg: 'Tighten scopes', state: 'Ready' },
    { sha: '19fd5aa', msg: 'Initial server', state: 'Ready' },
  ];
  return (
    <ul className={cn(tile, 'space-y-2 text-xs')}>
      {rows.map((r) => (
        <li key={r.sha} className="flex items-center gap-3">
          <span className={cn('h-1.5 w-1.5 rounded-full', r.live ? 'bg-emerald-500' : 'bg-foreground/25')} />
          <span className="font-mono text-muted-foreground">{r.sha}</span>
          <span className="flex-1 truncate text-foreground/85">{r.msg}</span>
          <span className={cn('rounded-full px-2 py-0.5', r.live ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'text-muted-foreground')}>{r.live ? r.state : 'Roll back'}</span>
        </li>
      ))}
    </ul>
  );
}

/** Brand tokens for the chat client. */
export function BrandSwatches() {
  const colors = ['#187CF4', '#0B1220', '#F4F7FC', '#16A37B', '#F2762E', '#6D5CFF', '#E11D48', '#0EA5B7', '#FACC15', '#64748B', '#FFFFFF'];
  return (
    <div className={tile}>
      <div className="flex flex-wrap gap-1.5">
        {colors.map((c) => (
          <span key={c} className="h-6 w-6 rounded-md shadow-[inset_0_0_0_1px_rgba(0,0,0,0.08)]" style={{ background: c }} />
        ))}
      </div>
      <p className="mt-3 text-xs text-muted-foreground">11 color tokens, your logo, your domain.</p>
    </div>
  );
}

/** Streaming answer with a tool call. */
export function StreamingReply() {
  return (
    <div className={cn(tile, 'space-y-2 text-xs')}>
      <p className="ml-auto w-fit rounded-2xl rounded-br-md bg-[#187CF4] px-3 py-1.5 text-white">Where is order #4821?</p>
      <p className="w-fit rounded-full bg-foreground/[0.05] px-2.5 py-1 font-mono text-[11px] text-muted-foreground dark:bg-white/[0.06]">↳ track_order · 182 ms</p>
      <p className="w-fit max-w-[90%] rounded-2xl rounded-bl-md bg-white px-3 py-1.5 text-foreground/85 dark:bg-muted">
        It shipped yesterday and arrives Thursday
        <span className="ml-0.5 landing-caret inline-block h-3 w-1 translate-y-0.5 bg-[#187CF4]" />
      </p>
    </div>
  );
}
