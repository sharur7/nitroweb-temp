'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Copy, Search } from 'lucide-react';
import { SiGithub, SiPostgresql, SiSlack, SiStripe } from 'react-icons/si';
import { cn } from '@/lib/utils';

/*
 * Hero visuals for the program and directory pages. Each one tells the page's
 * own story in the product's language (cards, configs, tool calls) instead of
 * a generic illustration. Built from HTML so they stay crisp and themeable.
 */

const card = 'rounded-xl bg-white shadow-[0_10px_30px_-18px_rgba(19,102,214,0.55)] dark:bg-[oklch(0.24_0.02_260)]';

/** Templates: find a server, copy its config, connect it in NitroStudio. */
export function TemplatesVisual({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const rows = [
    { icon: SiStripe, color: 'text-[#635BFF]', name: 'Stripe MCP', tag: 'Payments' },
    { icon: SiGithub, color: 'text-foreground', name: 'GitHub MCP', tag: 'Dev tools', active: true },
    { icon: SiPostgresql, color: 'text-[#336791] dark:text-[#6FA4D6]', name: 'Postgres MCP', tag: 'Databases' },
    { icon: SiSlack, color: 'text-[#E01E5A]', name: 'Slack MCP', tag: 'Messaging' },
  ];
  return (
    <div className={cn('relative grid grid-cols-1 gap-3 sm:grid-cols-[1.05fr_1fr] sm:items-center', className)}>
      {/* directory */}
      <div className={cn(card, 'p-3')}>
        <div className="flex h-8 items-center gap-2 rounded-full bg-[#187CF4]/[0.07] px-3 text-[11px] text-muted-foreground dark:bg-white/[0.06]">
          <Search className="h-3.5 w-3.5 text-[#1366D6] dark:text-[#7FB8FF]" />
          github
        </div>
        <ul className="mt-2.5 space-y-1.5">
          {rows.map((r) => (
            <li
              key={r.name}
              className={cn(
                'flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12px]',
                r.active ? 'bg-[#187CF4]/10 ring-1 ring-[#187CF4]/40 dark:bg-[#187CF4]/20' : 'opacity-70'
              )}
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-foreground/[0.05]">
                <r.icon className={cn('h-3.5 w-3.5', r.color)} />
              </span>
              <span className="flex-1 truncate font-medium text-foreground">{r.name}</span>
              <span className="hidden rounded-full bg-[#187CF4]/[0.08] px-2 py-0.5 text-[10px] text-[#1366D6] sm:inline dark:text-[#9BD0FF]">{r.tag}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* config + connected */}
      <div className="space-y-3">
        <div className="overflow-hidden rounded-xl bg-[#0F172A] shadow-[0_10px_30px_-18px_rgba(19,102,214,0.7)]">
          <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
            <span className="font-mono text-[10.5px] text-white/60">mcp.json</span>
            <motion.span
              className="inline-flex items-center gap-1 rounded-full bg-[#187CF4] px-2 py-0.5 text-[10px] font-medium text-white"
              animate={reduce ? undefined : { scale: [1, 1.06, 1] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Copy className="h-2.5 w-2.5" /> Copied
            </motion.span>
          </div>
          <pre className="overflow-hidden px-3 py-2.5 font-mono text-[10.5px] leading-[1.7] text-[#C9D4E5]">
            {'{\n  "github": {\n    '}
            <span className="text-[#8FB8FF]">&quot;url&quot;</span>
            {': '}
            <span className="text-[#9FE3B5]">&quot;mcp.github.com&quot;</span>
            {'\n  }\n}'}
          </pre>
        </div>
        <div className={cn(card, 'flex items-center gap-2.5 px-3 py-2.5')}>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#187CF4] text-white">
            <Check className="h-4 w-4" />
          </span>
          <span className="min-w-0">
            <span className="block text-[12px] font-medium text-foreground">Connected in NitroStudio</span>
            <span className="block text-[10.5px] text-muted-foreground">24 tools ready to test</span>
          </span>
        </div>
      </div>
    </div>
  );
}

/** Startups: a POC measured in days, ending in an agent driving the product. */
export function StartupPocVisual({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const steps = [
    { day: 'Day 1', label: 'Scope one workflow' },
    { day: 'Day 3', label: 'Build the MCP server' },
    { day: 'Day 5', label: 'Live agent demo' },
  ];
  return (
    <div className={cn('relative space-y-3', className)}>
      {/* timeline */}
      <div className={cn(card, 'px-4 pb-4 pt-3.5')}>
        <p className="text-[11px] font-medium text-muted-foreground">Your POC</p>
        <div className="relative mt-4">
          <div className="absolute left-[6%] right-[6%] top-[7px] h-[3px] rounded-full bg-[#187CF4]/15" />
          <motion.div
            className="absolute left-[6%] top-[7px] h-[3px] rounded-full bg-gradient-to-r from-[#1366D6] to-[#05A3FD]"
            initial={{ width: reduce ? '88%' : '0%' }}
            animate={{ width: '88%' }}
            transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          />
          <ol className="relative grid grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.day} className="flex flex-col items-center text-center">
                <span className={cn('h-[17px] w-[17px] rounded-full border-[3px] border-white dark:border-[oklch(0.24_0.02_260)]', i === 2 ? 'bg-[#05A3FD]' : 'bg-[#1366D6]')} />
                <span className="mt-2 text-[12px] font-medium text-foreground">{s.day}</span>
                <span className="mt-0.5 text-[10.5px] leading-snug text-muted-foreground">{s.label}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* the demo: an agent using the startup's API */}
      <div className={cn(card, 'space-y-2.5 p-3.5')}>
        <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-[#187CF4] px-3 py-2 text-[12px] text-white">
          Open a support ticket for Acme and summarize their last 3 issues
        </div>
        <div className="flex flex-wrap gap-1.5">
          {['search_customers', 'create_ticket'].map((t, i) => (
            <motion.span
              key={t}
              initial={reduce ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 + i * 0.5, duration: 0.35 }}
              className="inline-flex items-center gap-1 rounded-full bg-[#187CF4]/10 px-2.5 py-1 font-mono text-[10.5px] text-[#1366D6] dark:text-[#9BD0FF]"
            >
              <Check className="h-3 w-3" /> {t}
            </motion.span>
          ))}
          <span className="inline-flex items-center rounded-full bg-foreground/[0.05] px-2.5 py-1 text-[10.5px] text-muted-foreground">via your SaaS API</span>
        </div>
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.4 }}
          className="w-fit max-w-[90%] rounded-2xl rounded-bl-md bg-foreground/[0.05] px-3 py-2 text-[12px] text-foreground"
        >
          Ticket <span className="font-medium">#4821</span> created. Acme&apos;s last issues were billing sync, SSO setup, and an export timeout.
        </motion.div>
      </div>
    </div>
  );
}
