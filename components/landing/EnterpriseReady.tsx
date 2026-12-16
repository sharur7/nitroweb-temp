'use client';

import React, { useState } from 'react';
import { Check, FileCheck2, KeyRound, LifeBuoy, Rocket, Server, Users } from 'lucide-react';
import GetDemoModal from '@/components/GetDemoModal';
import { track } from '@/lib/posthog';
import { TileGrid } from './diagrams';
import { ArrowLink, CardTitle, Container, Intro, Section, SmartLink, ghostBtn, glowCard, plainCard, primaryBtn } from './primitives';

const AUDIT = [
  { icon: Rocket, what: 'Deployed billing-mcp v43', who: 'priya@acme.com · Admin', when: '2m' },
  { icon: Users, what: 'Granted Viewer role', who: 'sam@acme.com → support team', when: '1h' },
  { icon: KeyRound, what: 'Rotated API key', who: 'ci-bot · Service account', when: '3h' },
];

const CONTROLS: [string, 'All plans' | 'Enterprise'][] = [
  ['OAuth 2.1 + PKCE, JWT, API keys', 'All plans'],
  ['AES-256 encrypted secrets', 'All plans'],
  ['Custom domains with automatic TLS', 'All plans'],
  ['RBAC & team management', 'Enterprise'],
  ['Audit logs', 'Enterprise'],
  ['Data residency options', 'Enterprise'],
];

/** Enterprise readiness as a bento: security, governance, isolation, compliance & support. */
export default function EnterpriseReady() {
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <Section id="enterprise">
      <Container>
        <Intro
          title="Enterprise-grade MCP infrastructure"
          lead="Everything your platform, security, and procurement teams will ask about, answered before the first meeting."
        />

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-5">
          {/* Security controls */}
          <div className={`${glowCard} p-7 md:col-span-3`}>
            <CardTitle>Secure by default</CardTitle>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
              Auth, secrets, and TLS on every deployment. Governance controls on Enterprise.
            </p>
            <ul className="mt-6 divide-y divide-foreground/10 rounded-md border border-border bg-white/70 dark:bg-white/[0.02]">
              {CONTROLS.map(([label, plan]) => (
                <li key={label} className="flex items-center justify-between gap-3 px-4 py-2.5">
                  <span className="flex items-center gap-2.5 text-sm text-foreground/90">
                    <Check className="h-4 w-4 text-[#1366D6]" />
                    {label}
                  </span>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                      plan === 'Enterprise' ? 'bg-[#187CF4] text-white' : 'bg-foreground/[0.06] text-muted-foreground'
                    }`}
                  >
                    {plan}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Isolation */}
          <div className={`${plainCard} flex flex-col p-7 md:col-span-2`}>
            <CardTitle>Isolated and always on</CardTitle>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Dedicated nodes, tenant isolation, always-on instances, custom rate limits, and a 99.9% uptime SLA.
            </p>
            <div className="mt-auto pt-6">
              <TileGrid icon={Server} tags={['Dedicated', 'SLA 99.9%']} className="max-w-[320px]" />
            </div>
          </div>

          {/* Governance */}
          <div className={`${plainCard} flex flex-col p-7 md:col-span-2`}>
            <CardTitle>Know who shipped what</CardTitle>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Role-based access and team management, with audit logs of deployments and tool calls.
            </p>
            <ul className="mt-6 space-y-2">
              {AUDIT.map((a) => {
                const Icon = a.icon;
                return (
                  <li key={a.what} className="flex items-center gap-3 rounded-md border border-border bg-white/70 px-3 py-2 text-xs dark:bg-white/[0.02]">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#187CF4]/10 text-[#1366D6] dark:text-[#7FB8FF]">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-foreground/90">{a.what}</span>
                      <span className="block truncate text-muted-foreground">{a.who}</span>
                    </span>
                    <span className="shrink-0 font-mono text-[10.5px] text-muted-foreground">{a.when}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Compliance & support */}
          <div className={`${glowCard} p-7 md:col-span-3`}>
            <CardTitle>Compliance and a team behind you</CardTitle>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-md border border-border bg-white/70 dark:bg-white/[0.02] p-4">
                <FileCheck2 className="h-5 w-5 text-[#1366D6]" />
                <p className="mt-3 text-sm font-medium text-foreground">SOC 2 Type II & DPA</p>
                <p className="mt-1 text-sm text-muted-foreground">SOC 2 Type II on Enterprise. A DPA ready for procurement.</p>
                <ArrowLink href="/dpa" className="mt-3">Read the DPA</ArrowLink>
              </div>
              <div className="rounded-md border border-border bg-white/70 dark:bg-white/[0.02] p-4">
                <LifeBuoy className="h-5 w-5 text-[#1366D6]" />
                <p className="mt-3 text-sm font-medium text-foreground">Dedicated onboarding</p>
                <p className="mt-1 text-sm text-muted-foreground">A shared Slack channel with the engineers who build NitroStack.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => {
              track('get_demo_clicked', { source_page: '/', source_section: 'enterprise' });
              setDemoOpen(true);
            }}
            className={primaryBtn}
          >
            Talk to an engineer
          </button>
          <SmartLink href="/cloud/pricing" className={ghostBtn}>
            Compare plans
          </SmartLink>
        </div>
      </Container>
      <GetDemoModal open={demoOpen} onOpenChange={setDemoOpen} sourcePage="/" sourceSection="enterprise" />
    </Section>
  );
}
