'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import {
  ArrowUp,
  Check,
  CircleDot,
  GitBranch,
  GitCommitHorizontal,
  Globe,
  KeyRound,
  Loader2,
  Play,
  RotateCcw,
  Server,
  ShieldCheck,
  Wrench,
  Zap,
} from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * Landing-only product panels for the Platform section. They replace the shared
 * MacCodeWindow / StudioDiagram / CloudPin / ChatPreview here so those stay
 * untouched on the product pages. Every panel fits its box: no scrollbars.
 */

/* ------------------------------------------------------------------ SDK */

const CODE = `import { Tool, z } from '@nitrostack/core';

export class BillingTools {
  @Tool({
    name: 'list_invoices',
    description: 'Open invoices for a customer',
    inputSchema: z.object({
      customerId: z.string(),
      status: z.enum(['open', 'paid']),
    }),
    auth: 'oauth',
  })
  async listInvoices({ customerId, status }) {
    return this.billing.invoices(customerId, status);
  }
}`;

const KEYWORDS = new Set(['import', 'from', 'export', 'class', 'async', 'return', 'const', 'await']);

function highlight(line: string) {
  return line.split(/(\s+|'[^']*'?|@\w+|\w+(?=\()|[{}()[\],.:;])/).map((part, j) => {
    if (!part) return null;
    if (KEYWORDS.has(part)) return <span key={j} className="text-[#A626A4] dark:text-[#C792EA]">{part}</span>;
    if (part.startsWith('@')) return <span key={j} className="text-[#B76B01] dark:text-[#FFCB6B]">{part}</span>;
    if (part.startsWith("'")) return <span key={j} className="text-[#2F8A3B] dark:text-[#C3E88D]">{part}</span>;
    if (/^\w+$/.test(part) && /^(z|this)$/.test(part)) return <span key={j} className="text-[#1366D6] dark:text-[#82AAFF]">{part}</span>;
    if (/^[{}()[\],.:;]$/.test(part)) return <span key={j} className="text-foreground/45">{part}</span>;
    return <span key={j} className="text-foreground/85">{part}</span>;
  });
}

export function CodePanel() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduce = useReducedMotion();
  const [count, setCount] = useState(reduce ? CODE.length : 0);
  const done = count >= CODE.length;

  useEffect(() => {
    if (reduce || !inView || done) return;
    const id = setTimeout(() => setCount((c) => Math.min(CODE.length, c + 3)), 16);
    return () => clearTimeout(id);
  }, [count, inView, reduce, done]);

  const lines = CODE.slice(0, count).split('\n');

  return (
    <div ref={ref} className="flex h-full flex-col bg-[#FBFCFE] dark:bg-card">
      <div className="flex items-center gap-1 border-b border-border px-3 pt-2">
        <span className="rounded-t-lg border border-b-0 border-border bg-white px-3 py-1.5 font-mono text-[11px] text-foreground/80 dark:bg-white/[0.04]">billing.tools.ts</span>
        <span className="px-3 py-1.5 font-mono text-[11px] text-muted-foreground">app.module.ts</span>
      </div>
      <div className="relative flex-1 overflow-hidden px-2 py-4 font-mono text-[10px] leading-[1.75] sm:text-[12.5px]">
        {lines.map((l, i) => (
          <div key={i} className="flex whitespace-pre">
            <span className="w-8 shrink-0 select-none pr-3 text-right text-foreground/25">{i + 1}</span>
            <span>
              {highlight(l)}
              {i === lines.length - 1 && !done ? <span className="landing-caret ml-px inline-block h-[1.1em] w-[2px] translate-y-[2px] bg-[#187CF4]" /> : null}
            </span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-border bg-white/60 px-4 py-2.5 font-mono text-[11px] dark:bg-white/[0.02]">
        <span className="hidden text-muted-foreground sm:inline">$ nitrostack dev</span>
        <AnimatePresence>
          {done ? (
            <motion.span initial={{ opacity: 0, x: 6 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-1.5 text-[#2F8A3B] dark:text-[#7EE2A8]">
              <Check className="h-3.5 w-3.5" /> list_invoices registered<span className="hidden sm:inline"> · typed · auth: oauth</span>
            </motion.span>
          ) : (
            <span className="text-muted-foreground">compiling…</span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- Studio */

const TOOLS = [
  { name: 'list_invoices', args: [['customerId', 'cus_4821'], ['status', 'open']], result: '3 invoices · $12,480', ms: 128 },
  { name: 'get_customer', args: [['customerId', 'cus_4821']], result: 'Acme Corp · Enterprise', ms: 64 },
  { name: 'create_ticket', args: [['title', 'Refund request'], ['priority', 'high']], result: 'TCK-2291 created', ms: 212 },
] as const;

export function StudioPanel() {
  const reduce = useReducedMotion();
  const [tool, setTool] = useState(0);
  const [step, setStep] = useState(-1); // -1 idle, 0..3 trace steps
  const [runs, setRuns] = useState(0);
  const t = TOOLS[tool];

  const trace = useMemo(
    () => [
      { icon: CircleDot, label: `Model chose ${t.name}`, meta: 'claude' },
      { icon: KeyRound, label: 'OAuth token verified', meta: '4 ms' },
      { icon: ShieldCheck, label: 'Input validated against schema', meta: '1 ms' },
      { icon: Zap, label: t.result, meta: `${t.ms} ms` },
    ],
    [t]
  );

  // Auto-run once when the panel mounts, and whenever "Run" is pressed.
  useEffect(() => {
    if (reduce) {
      setStep(trace.length - 1);
      return;
    }
    setStep(-1);
    const timers = trace.map((_, i) => setTimeout(() => setStep(i), 500 + i * 450));
    return () => timers.forEach(clearTimeout);
  }, [tool, runs, reduce, trace]);

  const running = step >= 0 && step < trace.length - 1;

  return (
    <div className="flex h-full bg-[#FBFCFE] text-foreground dark:bg-card">
      {/* tool list */}
      <aside className="hidden w-[168px] shrink-0 flex-col border-r border-border p-3 sm:flex">
        <p className="px-2 text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground">Tools</p>
        <div className="mt-2 space-y-0.5">
          {TOOLS.map((x, i) => (
            <button
              key={x.name}
              type="button"
              onClick={() => setTool(i)}
              className={cn(
                'flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-left font-mono text-[11.5px] transition-colors',
                i === tool ? 'bg-[#187CF4]/10 text-[#1366D6] dark:text-[#7FB8FF]' : 'text-foreground/70 hover:bg-foreground/[0.04]'
              )}
            >
              <Wrench className="h-3.5 w-3.5 shrink-0" />
              {x.name}
            </button>
          ))}
        </div>
        <div className="mt-auto rounded-lg border border-border bg-white p-2.5 text-[11px] dark:bg-white/[0.03]">
          <p className="flex items-center gap-1.5 text-foreground/80">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> billing-mcp
          </p>
          <p className="mt-1 text-muted-foreground">localhost:3000 · 3 tools</p>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
        {/* mobile tool switcher */}
        <div className="mb-3 flex gap-1.5 sm:hidden">
          {TOOLS.map((x, i) => (
            <button
              key={x.name}
              type="button"
              onClick={() => setTool(i)}
              className={cn('rounded-full px-2.5 py-1 font-mono text-[10.5px]', i === tool ? 'bg-[#187CF4] text-white' : 'bg-foreground/[0.06] text-foreground/70')}
            >
              {x.name}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between gap-3">
          <p className="truncate font-mono text-[13px] text-foreground">{t.name}</p>
          <button
            type="button"
            onClick={() => setRuns((r) => r + 1)}
            className="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[#187CF4] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#1565D8]"
          >
            {running ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Play className="h-3.5 w-3.5" />}
            Run tool
          </button>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
          {t.args.map(([k, v]) => (
            <label key={k} className="rounded-lg border border-border bg-white px-3 py-2 dark:bg-white/[0.03]">
              <span className="block text-[10px] uppercase tracking-[0.1em] text-muted-foreground">{k}</span>
              <span className="mt-0.5 block truncate font-mono text-xs text-foreground/90">{v}</span>
            </label>
          ))}
        </div>

        <p className="mt-5 text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground">Ops Canvas trace</p>
        <ol className="relative mt-3">
          {/* connecting line down the trace */}
          <span className="absolute bottom-3 left-[13px] top-3 w-px bg-foreground/10" />
          <motion.span
            className="absolute left-[13px] top-3 w-px origin-top bg-[#187CF4]"
            initial={false}
            animate={{ height: step < 0 ? 0 : `${(step / (trace.length - 1)) * 82}%` }}
            transition={{ duration: 0.4 }}
          />
          {trace.map((s, i) => {
            const Icon = s.icon;
            const on = i <= step;
            return (
              <li key={s.label} className="relative flex items-center gap-3 py-1.5">
                <span
                  className={cn(
                    'relative z-10 flex h-[27px] w-[27px] shrink-0 items-center justify-center rounded-full border transition-colors duration-300',
                    on ? 'border-[#187CF4] bg-[#187CF4] text-white' : 'border-foreground/15 bg-[#FBFCFE] text-foreground/40 dark:bg-card'
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <span
                  className={cn(
                    'flex min-w-0 flex-1 items-center justify-between gap-3 rounded-lg border px-3 py-2 text-xs transition-all duration-300',
                    on ? 'border-border bg-white text-foreground dark:bg-white/[0.04]' : 'border-transparent text-foreground/35'
                  )}
                >
                  <span className="truncate">{s.label}</span>
                  <span className="shrink-0 font-mono text-[11px] text-muted-foreground">{s.meta}</span>
                </span>
              </li>
            );
          })}
        </ol>

        <AnimatePresence>
          {step === trace.length - 1 ? (
            <motion.pre
              key={`${t.name}-${runs}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-auto hidden overflow-hidden rounded-lg border border-border bg-white px-3 py-2.5 font-mono text-[11px] leading-relaxed text-foreground/75 sm:block dark:bg-white/[0.03]"
            >
              <span className="text-muted-foreground">{'// response · '}{t.ms} ms</span>
              {'\n'}
              {`{ "ok": true, "result": "${t.result}" }`}
            </motion.pre>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Cloud */

const PIPELINE = [
  { icon: GitBranch, label: 'Push' },
  { icon: Wrench, label: 'Build' },
  { icon: Server, label: 'Deploy' },
  { icon: Globe, label: 'Live' },
];

export function CloudPanel() {
  const reduce = useReducedMotion();
  const [stage, setStage] = useState(reduce ? PIPELINE.length - 1 : 0);
  const [version, setVersion] = useState(42);
  const [load, setLoad] = useState<'normal' | 'spike'>('normal');
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (reduce) return;
    setStage(0);
    const timers = [1, 2, 3].map((s) => setTimeout(() => setStage(s), s * 700));
    return () => timers.forEach(clearTimeout);
  }, [cycle, reduce]);

  const live = stage === PIPELINE.length - 1;
  const instances = load === 'spike' ? 4 : 1;
  const bars = load === 'spike' ? [22, 30, 38, 52, 70, 84, 92, 88, 76, 64, 58, 50] : [18, 22, 20, 26, 24, 22, 28, 25, 23, 27, 24, 22];

  return (
    <div className="flex h-full flex-col gap-3 bg-[#FBFCFE] p-4 text-foreground sm:p-5 dark:bg-card">
      {/* deployment header */}
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-sm text-foreground">
            billing-mcp
            <span className={cn('rounded-full px-2 py-0.5 text-[10.5px] font-medium', live ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-amber-500/10 text-amber-600 dark:text-amber-400')}>
              {live ? 'Live' : 'Deploying'}
            </span>
          </p>
          <p className="mt-0.5 flex items-center gap-1.5 truncate font-mono text-[11px] text-muted-foreground">
            <GitCommitHorizontal className="h-3.5 w-3.5 shrink-0" /> main · v{version} · billing.acme.com
          </p>
        </div>
        <div className="flex shrink-0 gap-1.5">
          <button
            type="button"
            onClick={() => {
              setVersion((v) => v + 1);
              setCycle((c) => c + 1);
            }}
            className="flex cursor-pointer items-center gap-1.5 rounded-full bg-[#187CF4] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#1565D8]"
          >
            <ArrowUp className="h-3.5 w-3.5" /> Push
          </button>
          <button
            type="button"
            onClick={() => {
              setVersion((v) => Math.max(1, v - 1));
              setCycle((c) => c + 1);
            }}
            className="flex cursor-pointer items-center gap-1.5 rounded-full bg-foreground/[0.06] px-3 py-1.5 text-xs text-foreground/80 transition-colors hover:bg-[#187CF4]/10 hover:text-[#1366D6]"
          >
            <RotateCcw className="h-3.5 w-3.5" /> <span className="hidden sm:inline">Rollback</span>
          </button>
        </div>
      </div>

      {/* pipeline */}
      <div className="rounded-xl border border-border bg-white p-4 dark:bg-white/[0.03]">
        <div className="relative flex items-center justify-between">
          <span className="absolute inset-x-4 top-1/2 h-px -translate-y-1/2 bg-foreground/10" />
          <motion.span
            className="absolute left-4 top-1/2 h-px -translate-y-1/2 bg-[#187CF4]"
            initial={false}
            animate={{ width: `calc(${(stage / (PIPELINE.length - 1)) * 100}% - ${(stage / (PIPELINE.length - 1)) * 32}px)` }}
            transition={{ duration: 0.5 }}
          />
          {PIPELINE.map((p, i) => {
            const Icon = p.icon;
            const on = i <= stage;
            return (
              <span key={p.label} className="relative z-10 flex flex-col items-center gap-1.5">
                <span
                  className={cn(
                    'flex h-8 w-8 items-center justify-center rounded-full border transition-colors duration-300',
                    on ? 'border-[#187CF4] bg-[#187CF4] text-white' : 'border-foreground/15 bg-white text-foreground/40 dark:bg-card'
                  )}
                >
                  {i === stage && !live ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Icon className="h-3.5 w-3.5" />}
                </span>
                <span className="text-[10.5px] text-muted-foreground">{p.label}</span>
              </span>
            );
          })}
        </div>
        <p className="mt-3 text-center font-mono text-[11px] text-muted-foreground">{live ? 'Booted in 1.4s · zero-downtime swap' : 'Building image…'}</p>
      </div>

      {/* scaling */}
      <div className="flex min-h-0 flex-1 flex-col rounded-xl border border-border bg-white p-4 dark:bg-white/[0.03]">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs text-foreground/80">Requests / min</p>
          <div className="flex rounded-full bg-foreground/[0.05] p-0.5 text-[11px]">
            {(['normal', 'spike'] as const).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setLoad(k)}
                className={cn('cursor-pointer rounded-full px-2.5 py-1 transition-colors', load === k ? 'bg-white text-foreground dark:bg-white/10' : 'text-muted-foreground')}
              >
                {k === 'normal' ? 'Normal' : 'Traffic spike'}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-3 flex min-h-[56px] flex-1 items-end gap-1.5">
          {bars.map((h, i) => (
            <motion.span key={i} className="flex-1 rounded-t-[3px] bg-[#187CF4]/70" initial={false} animate={{ height: `${h}%` }} transition={{ duration: 0.5, delay: i * 0.02 }} />
          ))}
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-[11px]">
          <div>
            <p className="text-muted-foreground">Instances</p>
            <p className="mt-0.5 flex gap-1">
              {Array.from({ length: 4 }).map((_, i) => (
                <span key={i} className={cn('h-2.5 w-2.5 rounded-[3px] transition-colors', i < instances ? 'bg-[#187CF4]' : 'bg-foreground/10')} />
              ))}
            </p>
          </div>
          <div>
            <p className="text-muted-foreground">p95 latency</p>
            <p className="mt-0.5 font-mono text-foreground">{load === 'spike' ? '142 ms' : '96 ms'}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Uptime</p>
            <p className="mt-0.5 font-mono text-foreground">99.99%</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- Chat */

const ANSWER = 'Acme Corp has 3 open invoices totalling $12,480. The oldest, INV-1182, is 12 days overdue. Want me to send a reminder?';

export function ChatPanel() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState(reduce ? 3 : 0); // 0 user, 1 tool, 2 streaming, 3 done
  const [chars, setChars] = useState(reduce ? ANSWER.length : 0);

  useEffect(() => {
    if (reduce || !inView) return;
    const a = setTimeout(() => setPhase(1), 700);
    const b = setTimeout(() => setPhase(2), 1700);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [inView, reduce]);

  useEffect(() => {
    if (phase !== 2) return;
    if (chars >= ANSWER.length) {
      setPhase(3);
      return;
    }
    const id = setTimeout(() => setChars((c) => Math.min(ANSWER.length, c + 2)), 18);
    return () => clearTimeout(id);
  }, [phase, chars]);

  return (
    <div ref={ref} className="flex h-full flex-col bg-gradient-to-b from-white to-[#F3F6FB] text-[#0F172A] dark:from-[#17181F] dark:to-[#0E0F14] dark:text-white">
      <div className="flex items-center justify-between border-b border-[#0F172A]/[0.07] dark:border-white/[0.07] px-5 py-3">
        <p className="flex items-center gap-2 text-sm">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0F172A] text-[10px] font-medium text-white dark:bg-white dark:text-[#0F172A]">A</span>
          Acme Assistant
        </p>
        <span className="rounded-full bg-[#0F172A]/[0.05] px-2.5 py-0.5 text-[10.5px] text-[#0F172A]/55 dark:bg-white/[0.06] dark:text-white/55">Powered by NitroChat</span>
      </div>

      <div className="flex flex-1 flex-col gap-3 overflow-hidden px-5 py-5">
        <div className="ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-[#187CF4] px-4 py-2.5 text-[13px] leading-relaxed text-white">
          Which invoices are still open for Acme Corp?
        </div>

        <AnimatePresence>
          {phase >= 1 ? (
            <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex w-fit items-center gap-2 rounded-full bg-[#0F172A]/[0.05] px-3 py-1.5 font-mono text-[11px] text-[#0F172A]/70 dark:bg-white/[0.06] dark:text-white/70">
              {phase === 1 ? <Loader2 className="h-3.5 w-3.5 animate-spin text-[#1366D6]" /> : <Check className="h-3.5 w-3.5 text-emerald-600" />}
              list_invoices
              <span className="text-[#0F172A]/40 dark:text-white/40">{phase === 1 ? 'running' : '128 ms'}</span>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {phase >= 2 ? (
          <div className="max-w-[88%] rounded-2xl rounded-bl-md border border-[#0F172A]/[0.07] bg-white px-4 py-3 text-[13px] leading-relaxed text-[#0F172A]/85 dark:border-white/[0.07] dark:bg-white/[0.05] dark:text-white/85 dark:shadow-none">
            {ANSWER.slice(0, chars)}
            {phase === 2 ? <span className="landing-caret ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] bg-[#187CF4]" /> : null}
          </div>
        ) : null}

        <AnimatePresence>
          {phase === 3 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-wrap gap-2">
              {['Send reminder', 'Show INV-1182'].map((s) => (
                <span key={s} className="rounded-full bg-[#187CF4]/10 px-3 py-1 text-[11.5px] text-[#1366D6] dark:text-[#9BD0FF]">
                  {s}
                </span>
              ))}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      <div className="px-5 pb-5">
        <div className="flex items-center gap-2 rounded-full border border-[#0F172A]/10 bg-white py-1.5 pl-4 pr-1.5 dark:border-white/10 dark:bg-white/[0.04]">
          <span className="flex-1 text-[13px] text-[#0F172A]/40 dark:text-white/40">Ask Acme Assistant…</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#187CF4] text-white">
            <ArrowUp className="h-4 w-4" />
          </span>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- Govern */

const ROLES = [
  { role: 'Admin', who: 'priya@acme.com', perms: [true, true, true] },
  { role: 'Developer', who: 'sam@acme.com', perms: [true, true, false] },
  { role: 'Support agent', who: 'agent:support', perms: [true, false, false] },
];

const AUDIT_LOG = [
  { what: 'list_invoices called', who: 'agent:support', when: '09:41:12' },
  { what: 'Deployed billing-mcp v43', who: 'priya@acme.com', when: '09:40:03' },
  { what: 'Role changed to Developer', who: 'sam@acme.com', when: '09:38:47' },
  
];

/** RBAC matrix and a live audit log: what an Enterprise admin sees. */
export function GovernPanel() {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(reduce ? AUDIT_LOG.length : 0);
  useEffect(() => {
    if (reduce || shown >= AUDIT_LOG.length) return;
    const id = setTimeout(() => setShown((n) => n + 1), shown === 0 ? 500 : 900);
    return () => clearTimeout(id);
  }, [shown, reduce]);

  return (
    <div className="flex h-full flex-col gap-3 bg-[#FBFCFE] p-4 text-foreground sm:p-5 dark:bg-card">
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-2 text-sm">
          <ShieldCheck className="h-4 w-4 text-[#1366D6]" /> Access control
        </p>
        <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[10.5px] font-medium text-emerald-600 dark:text-emerald-400">SSO · OAuth 2.1</span>
      </div>
      <div className="overflow-hidden rounded-xl border border-border bg-white dark:bg-white/[0.03]">
        <div className="grid grid-cols-[1.4fr_repeat(3,0.6fr)] gap-2 border-b border-border px-4 py-2 text-[10.5px] uppercase tracking-[0.1em] text-muted-foreground">
          <span>Role</span>
          <span className="text-center">Call</span>
          <span className="text-center">Deploy</span>
          <span className="text-center">Admin</span>
        </div>
        {ROLES.map((r) => (
          <div key={r.role} className="grid grid-cols-[1.4fr_repeat(3,0.6fr)] items-center gap-2 border-b border-foreground/[0.06] px-4 py-2.5 last:border-b-0">
            <span className="min-w-0">
              <span className="block text-xs text-foreground">{r.role}</span>
              <span className="block truncate font-mono text-[10.5px] text-muted-foreground">{r.who}</span>
            </span>
            {r.perms.map((p, i) => (
              <span key={i} className="flex justify-center">
                <span className={cn('flex h-5 w-9 items-center rounded-full p-0.5 transition-colors', p ? 'justify-end bg-[#187CF4]' : 'justify-start bg-foreground/15')}>
                  <span className="h-4 w-4 rounded-full bg-white" />
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="flex min-h-0 flex-1 flex-col rounded-xl border border-border bg-white p-4 dark:bg-white/[0.03]">
        <p className="text-xs text-foreground/80">Audit log</p>
        <ul className="mt-2 space-y-1.5">
          <AnimatePresence initial={false}>
            {AUDIT_LOG.slice(0, shown).map((a) => (
              <motion.li
                key={a.what}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between gap-3 rounded-lg bg-foreground/[0.03] px-3 py-1.5 text-xs"
              >
                <span className="min-w-0 truncate">
                  <span className="text-foreground/90">{a.what}</span>
                  <span className="text-muted-foreground"> · {a.who}</span>
                </span>
                <span className="shrink-0 font-mono text-[10.5px] text-muted-foreground">{a.when}</span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </div>
  );
}
