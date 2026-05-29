'use client';

import React, { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useInView,
} from 'framer-motion';
import { EASE_OUT_EXPO } from './motion-primitives';

/* ──────────────────────────────────────────────────────────
   10 hand-picked, developer-resonating capabilities
   Two tracks of 5, alternating scroll direction
   ────────────────────────────────────────────────────────── */

type Capability = {
  id: string;
  label: string;
  title: string;
  desc: string;
  stat: string;
  visual: React.FC<{ reduce: boolean }>;
};

/* ─── Inline visuals ─── */

function CodeVisual({ reduce }: { reduce: boolean }) {
  return (
    <div className="flex h-full flex-col justify-between rounded-xl bg-black/80 p-3 font-mono text-[10px] sm:text-[11px]">
      <div className="mb-2 flex gap-1">
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/30" />
        <span className="h-2 w-2 rounded-full bg-[#05A3FD]/70" />
      </div>
      <div className="space-y-1 leading-snug">
        <div><span className="text-[#9BD0FF]">@tool</span><span className="text-white/40">(</span><span className="text-white/65">&quot;search&quot;</span><span className="text-white/40">)</span></div>
        <div><span className="text-white/50">async</span> <span className="text-white/80">search</span><span className="text-white/40">(q: </span><span className="text-[#05A3FD]">string</span><span className="text-white/40">)</span> <span className="text-white/40">{"{"}</span></div>
        <div className="pl-3 text-white/55">return db.find(q);</div>
        <div className="text-white/40">{"}"}</div>
      </div>
      <motion.div
        className="mt-2 h-[2px] w-[2px] rounded-full bg-[#05A3FD]"
        animate={reduce ? undefined : { opacity: [1, 0, 1] }}
        transition={{ duration: 0.9, repeat: Infinity }}
      />
    </div>
  );
}

function AgentVisual({ reduce }: { reduce: boolean }) {
  const nodes = [
    { x: 18, y: 20, label: 'web' },
    { x: 82, y: 20, label: 'db' },
    { x: 18, y: 80, label: 'fs' },
    { x: 82, y: 80, label: 'api' },
  ];
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden>
      <motion.circle
        cx="50" cy="50" r="11"
        fill="rgba(5,163,253,0.15)"
        stroke="#05A3FD"
        strokeWidth="1"
        animate={reduce ? undefined : { r: [9, 13, 9] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      />
      <text x="50" y="54" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="white" fontWeight="bold">ai</text>
      {nodes.map((n, i) => (
        <g key={n.label}>
          <motion.line
            x1="50" y1="50" x2={n.x} y2={n.y}
            stroke="rgba(5,163,253,0.5)"
            strokeWidth="0.7"
            strokeDasharray="2 2"
            animate={reduce ? undefined : { strokeDashoffset: [0, -8] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'linear', delay: i * 0.2 }}
          />
          <circle cx={n.x} cy={n.y} r="8" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.2)" />
          <text x={n.x} y={n.y + 3} textAnchor="middle" fontSize="6" fontFamily="monospace" fill="rgba(255,255,255,0.7)">{n.label}</text>
        </g>
      ))}
    </svg>
  );
}

function EditorVisual({ reduce }: { reduce: boolean }) {
  const rows = [
    { label: 'embed  ', t: '380ms', hot: true },
    { label: 'search ', t: '12ms', hot: false },
    { label: 'rerank ', t: '24ms', hot: false },
  ];
  return (
    <div className="flex h-full flex-col rounded-xl bg-black/80 p-3 font-mono text-[9px] sm:text-[10px]">
      <div className="mb-2 flex gap-1.5 text-white/30">
        <span className="rounded bg-white/10 px-1.5 py-0.5 text-white/60">ops</span>
        <span className="rounded bg-white/5 px-1.5 py-0.5">logs</span>
      </div>
      <div className="space-y-1">
        {rows.map((r, i) => (
          <motion.div
            key={r.label}
            className="flex items-center justify-between rounded border border-white/8 bg-white/[0.03] px-2 py-1"
            animate={reduce ? undefined : { opacity: [0.65, 1, 0.65] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
          >
            <span className="text-white/60">{r.label}</span>
            <span className={r.hot ? 'text-white/85' : 'text-[#9BD0FF]/70'}>{r.t}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function TerminalVisual({ reduce }: { reduce: boolean }) {
  const lines = [
    { text: 'nitro init my-agent', color: 'text-white/80' },
    { text: '✓ MCP server scaffolded', color: 'text-[#9BD0FF]' },
    { text: 'nitro dev', color: 'text-white/80' },
    { text: '✓ Live on :3000', color: 'text-[#05A3FD]' },
  ];
  return (
    <div className="flex h-full flex-col rounded-xl bg-black/80 p-3 font-mono text-[9px] sm:text-[10px]">
      <div className="mb-2 flex gap-1">
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/30" />
        <span className="h-2 w-2 rounded-full bg-[#05A3FD]/70" />
      </div>
      {lines.map((l, i) => (
        <motion.div
          key={i}
          className={`leading-snug ${l.color}`}
          initial={{ opacity: 0, x: -4 }}
          animate={reduce ? { opacity: 1 } : { opacity: [0, 1, 1, 0.5, 1], x: 0 }}
          transition={{ duration: 3.5, repeat: Infinity, delay: i * 0.35, ease: 'easeOut' }}
        >
          <span className="text-[#05A3FD]/60">›</span> {l.text}
        </motion.div>
      ))}
    </div>
  );
}

function DeployVisual({ reduce }: { reduce: boolean }) {
  return (
    <div className="flex h-full flex-col justify-between rounded-xl bg-black/80 p-3">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[9px] uppercase tracking-widest text-white/35">deploying</span>
        <motion.span
          className="font-mono text-[9px] text-[#05A3FD]"
          animate={reduce ? undefined : { opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.4, repeat: Infinity }}
        >
          live
        </motion.span>
      </div>
      <div className="relative mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/8">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#187CF4] to-[#05A3FD]"
          style={{ boxShadow: '0 0 8px rgba(5,163,253,0.7)' }}
          initial={{ width: '0%' }}
          animate={reduce ? { width: '100%' } : { width: ['0%', '100%'] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
      <div className="mt-2 grid grid-cols-3 gap-1">
        {['US', 'EU', 'AP'].map((r, i) => (
          <motion.div
            key={r}
            className="rounded border border-white/10 bg-white/[0.04] py-1 text-center font-mono text-[9px] text-white/60"
            animate={reduce ? undefined : { opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.3 }}
          >
            {r}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function McpVisual({ reduce }: { reduce: boolean }) {
  return (
    <div className="flex h-full items-center justify-center rounded-xl bg-black/80 p-3">
      <div className="grid grid-cols-3 gap-1.5">
        {Array.from({ length: 9 }).map((_, i) => (
          <motion.div
            key={i}
            className="h-6 w-6 rounded-md border border-white/10 bg-white/[0.04] sm:h-7 sm:w-7"
            animate={
              reduce
                ? undefined
                : {
                    borderColor: ['rgba(255,255,255,0.1)', 'rgba(5,163,253,0.7)', 'rgba(255,255,255,0.1)'],
                    backgroundColor: ['rgba(255,255,255,0.02)', 'rgba(5,163,253,0.18)', 'rgba(255,255,255,0.02)'],
                  }
            }
            transition={{ duration: 2.4, repeat: Infinity, delay: (i * 0.18) % 2, ease: 'easeInOut' }}
          />
        ))}
      </div>
    </div>
  );
}

function GraphVisual({ reduce }: { reduce: boolean }) {
  const bars = [42, 68, 38, 85, 55, 92, 70];
  return (
    <div className="flex h-full flex-col rounded-xl bg-black/80 p-3">
      <div className="mb-2 flex items-baseline justify-between">
        <span className="font-mono text-[9px] uppercase tracking-widest text-white/35">tokens / day</span>
        <span className="font-mono text-[10px] font-bold text-[#05A3FD]">+24%</span>
      </div>
      <div className="flex flex-1 items-end gap-1">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            className="flex-1 rounded-sm bg-gradient-to-t from-[#187CF4] to-[#9BD0FF]"
            style={{ height: `${h}%` }}
            animate={reduce ? undefined : { height: [`${h * 0.5}%`, `${h}%`, `${h * 0.75}%`] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.1, ease: 'easeInOut' }}
          />
        ))}
      </div>
    </div>
  );
}

function BrowserVisual({ reduce }: { reduce: boolean }) {
  const rows = ['Tools (8)', 'Resources (3)', 'Prompts (12)'];
  return (
    <div className="flex h-full flex-col rounded-xl bg-black/80 p-3">
      <div className="mb-2 flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2 py-1">
        <span className="font-mono text-[8px] text-white/35">mcp://nitro/my-server</span>
      </div>
      <div className="flex flex-1 flex-col justify-around">
        {rows.map((t, i) => (
          <motion.div
            key={t}
            className="flex items-center justify-between rounded border border-white/8 bg-white/[0.03] px-2 py-1.5"
            animate={reduce ? undefined : { x: [0, 2, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.35 }}
          >
            <span className="font-mono text-[9px] text-white/65">{t}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#05A3FD] shadow-[0_0_6px_rgba(5,163,253,0.8)]" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function ChatVisual({ reduce }: { reduce: boolean }) {
  return (
    <div className="flex h-full flex-col justify-center gap-2 rounded-xl bg-black/80 p-3">
      <div className="ml-auto max-w-[75%] rounded-2xl rounded-tr-sm bg-[#05A3FD]/20 px-2.5 py-2">
        <p className="font-mono text-[9px] text-white/80">Plan my launch strategy.</p>
      </div>
      <div className="max-w-[80%] rounded-2xl rounded-tl-sm border border-white/10 bg-white/[0.04] px-2.5 py-2">
        <div className="flex items-center gap-1">
          {[0, 0.2, 0.4].map((d, i) => (
            <motion.span
              key={i}
              className="h-1.5 w-1.5 rounded-full bg-white/55"
              animate={reduce ? undefined : { opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: d }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function StreamingVisual({ reduce }: { reduce: boolean }) {
  return (
    <div className="flex h-full flex-col rounded-xl bg-black/80 p-3 font-mono text-[9px] sm:text-[10px]">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-white/35 uppercase tracking-widest text-[8px]">SSE stream</span>
        <motion.div
          className="h-2 w-2 rounded-full bg-[#05A3FD] shadow-[0_0_6px_rgba(5,163,253,0.8)]"
          animate={reduce ? undefined : { opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 0.8, repeat: Infinity }}
        />
      </div>
      <div className="space-y-0.5">
        {['data: {"chunk": "Analyzing"}', 'data: {"chunk": " your"}', 'data: {"chunk": " codebase"}', 'data: [DONE]'].map((l, i) => (
          <motion.div
            key={i}
            className="text-white/50 leading-snug"
            initial={{ opacity: 0, x: -4 }}
            animate={reduce ? { opacity: 1 } : { opacity: [0, 0.8, 0.8, 0.3], x: 0 }}
            transition={{ duration: 3, repeat: Infinity, delay: i * 0.4, ease: 'easeOut' }}
          >
            <span className="text-[#05A3FD]/60">›</span> {l}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ─── 10 curated capabilities — 2 tracks of 5 ─── */

const TRACK_A: Capability[] = [
  {
    id: 'mcp-server',
    label: 'MCP Server',
    title: 'Build an MCP server in 60 seconds',
    desc: 'Decorators + Zod = zero boilerplate. Type-safe from day one.',
    stat: '60s',
    visual: CodeVisual,
  },
  {
    id: 'agent',
    label: 'AI Agent',
    title: 'Ship a production AI agent',
    desc: 'Tool calling, memory, retry logic, and observability — all wired in.',
    stat: 'Production-grade',
    visual: AgentVisual,
  },
  {
    id: 'debug',
    label: 'NitroStudio',
    title: 'Find that 400ms tool call instantly',
    desc: 'Visual ops canvas. Click any trace. Pinpoint the bottleneck.',
    stat: '<30s to find',
    visual: EditorVisual,
  },
  {
    id: 'scaffold',
    label: 'NitroCLI',
    title: 'Scaffold anything from your terminal',
    desc: 'One command generates a full server, SDK, or app with best-practice structure.',
    stat: '1 command',
    visual: TerminalVisual,
  },
  {
    id: 'deploy',
    label: 'NitroCloud',
    title: 'Live in 90 seconds. All regions.',
    desc: 'Custom domains, scale-to-zero, 30+ edge regions — no infra work.',
    stat: '90s deploys',
    visual: DeployVisual,
  },
];

const TRACK_B: Capability[] = [
  {
    id: 'mcp-app',
    label: 'MCP App',
    title: 'Ship to ChatGPT, Claude, anywhere',
    desc: 'One config file. Your server becomes discoverable from any MCP client.',
    stat: 'Any LLM client',
    visual: McpVisual,
  },
  {
    id: 'insights',
    label: 'Insights',
    title: 'Watch token spend and latency live',
    desc: 'Real-time dashboard. No dashboarding fatigue — just the signal.',
    stat: 'Real-time',
    visual: GraphVisual,
  },
  {
    id: 'browser',
    label: 'MCP Browser',
    title: 'Inspect every tool and prompt live',
    desc: 'Browse your server like a website. Test tools in one click.',
    stat: 'Fully inspectable',
    visual: BrowserVisual,
  },
  {
    id: 'chat',
    label: 'NitroChat',
    title: 'Branded AI chat app in 4 days',
    desc: 'SSE streaming, rate-limiting, security headers — production-ready.',
    stat: '4-day ship',
    visual: ChatVisual,
  },
  {
    id: 'streaming',
    label: 'Streaming',
    title: 'Real-time SSE out of the box',
    desc: 'Streaming responses, token-by-token, with backpressure handled for you.',
    stat: 'Built-in SSE',
    visual: StreamingVisual,
  },
];

/* ─── Single card ─── */

function CapabilityCard({ cap }: { cap: Capability }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(-200);
  const my = useMotionValue(-200);
  const spot = useMotionTemplate`radial-gradient(180px circle at ${mx}px ${my}px, rgba(5,163,253,0.18), transparent 65%)`;

  const Visual = cap.visual;

  return (
    <motion.div
      ref={ref}
      onPointerMove={(e) => {
        if (reduce || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        mx.set(e.clientX - r.left);
        my.set(e.clientY - r.top);
      }}
      onPointerLeave={() => { mx.set(-200); my.set(-200); }}
      whileHover={reduce ? undefined : { y: -4, scale: 1.015 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="group relative flex w-[240px] flex-shrink-0 flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-br from-white/[0.05] to-white/[0.01] backdrop-blur-xl sm:w-[285px]"
      style={{ height: 260 }}
    >
      {/* spotlight */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: spot }}
      />
      {/* top accent */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(5,163,253,0.7), transparent)' }}
      />

      {/* Visual */}
      <div className="relative mx-3 mt-3 h-[112px] overflow-hidden rounded-xl border border-white/[0.08] bg-black/60 sm:h-[118px]">
        <Visual reduce={!!reduce} />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-3 sm:p-4">
        <div>
          <div className="mb-1.5 flex items-center gap-2">
            <span className="rounded-full border border-[#05A3FD]/30 bg-[#05A3FD]/10 px-2 py-0.5 font-mono text-[8px] font-semibold uppercase tracking-[0.18em] text-[#9BD0FF]">
              {cap.label}
            </span>
            <span className="font-mono text-[9px] text-white/30">{cap.stat}</span>
          </div>
          <p className="font-heading text-[13px] font-semibold leading-tight text-white sm:text-[14px]">
            {cap.title}
          </p>
        </div>
        <p className="mt-1.5 text-[11px] leading-relaxed text-white/45 sm:text-[12px]">
          {cap.desc}
        </p>
      </div>
    </motion.div>
  );
}

/* ─── Marquee track ─── */

function Track({
  items,
  direction = 'left',
  duration = 52,
  name,
}: {
  items: Capability[];
  direction?: 'left' | 'right';
  duration?: number;
  name: string;
}) {
  const reduce = useReducedMotion();
  // triplicate for seamless loop
  const cells = [...items, ...items, ...items];

  return (
    <div className="group relative w-full overflow-hidden">
      <div
        className="flex w-max"
        style={{
          gap: '12px',
          animationName: reduce ? undefined : name,
          animationDuration: `${duration}s`,
          animationTimingFunction: 'linear',
          animationIterationCount: 'infinite',
          animationDirection: direction === 'right' ? 'reverse' : 'normal',
        }}
        onPointerEnter={(e) => {
          if (!reduce) (e.currentTarget as HTMLDivElement).style.animationPlayState = 'paused';
        }}
        onPointerLeave={(e) => {
          if (!reduce) (e.currentTarget as HTMLDivElement).style.animationPlayState = 'running';
        }}
      >
        {cells.map((c, i) => (
          <CapabilityCard key={`${c.id}-${i}`} cap={c} />
        ))}
      </div>

      {/* fade edges — narrower on mobile */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#06070A] to-transparent sm:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#06070A] to-transparent sm:w-24" />

      <style jsx>{`
        @keyframes ${name} {
          from { transform: translateX(0); }
          to   { transform: translateX(-33.3333%); }
        }
      `}</style>
    </div>
  );
}

/* ─── Section ─── */

export default function CapabilitiesShowcase() {
  const reduce = useReducedMotion();
  const headRef = useRef<HTMLDivElement>(null);
  const inView = useInView(headRef, { once: true, margin: '-80px' });

  return (
    <section className="relative w-full overflow-hidden py-16 sm:py-24">
      {/* subtle grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-20 h-64 w-64 -translate-x-1/2 rounded-full bg-[#187CF4]/12 blur-3xl sm:h-80 sm:w-80"
      />

      {/* Heading — contained */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
          className="mx-auto mb-10 max-w-xl text-center sm:mb-14"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
            <motion.span
              className="h-1.5 w-1.5 rounded-full bg-[#05A3FD]"
              animate={reduce ? undefined : { opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            />
            Capabilities
          </span>
          <h2 className="mt-4 font-heading text-[clamp(1.6rem,5.5vw,2.75rem)] font-bold leading-[1.06] tracking-[-0.025em] text-white">
            What can you build with{' '}
            <span className="relative inline-block">
              NitroStack?
              <motion.span
                aria-hidden
                className="absolute -bottom-1 left-0 h-[3px] w-full origin-left rounded-full bg-gradient-to-r from-[#05A3FD] to-[#9BD0FF]"
                initial={{ scaleX: 0 }}
                animate={inView ? { scaleX: 1 } : undefined}
                transition={{ duration: 0.85, delay: 0.35, ease: EASE_OUT_EXPO }}
              />
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-sm text-[13px] leading-relaxed text-white/50 sm:max-w-md sm:text-[14px]">
            From first MCP server to hundredth deployment — everything to build, ship, and scale agentic AI.
          </p>
        </motion.div>
      </div>

      {/* Tracks — full bleed with left padding buffer for mobile */}
      <div className="flex flex-col gap-3 sm:gap-4">
        <div className="pl-4 sm:pl-0">
          <Track items={TRACK_A} direction="left" duration={46} name="caps-track-a" />
        </div>
        <div className="pl-4 sm:pl-0">
          <Track items={TRACK_B} direction="right" duration={54} name="caps-track-b" />
        </div>
      </div>
    </section>
  );
}
