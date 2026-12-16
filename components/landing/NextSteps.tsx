'use client';

import React from 'react';
import { ArrowUpRight, BookOpen, Handshake, LayoutTemplate, Scale } from 'lucide-react';
import { track } from '@/lib/posthog';
import { cn } from '@/lib/utils';
import { CardTitle, Container, Intro, Section, SmartLink, glowCard, plainCard } from './primitives';

const STEPS = [
  { key: 'docs', icon: BookOpen, title: 'Build your first server', body: 'Follow the quickstart and run a typed MCP server locally in minutes.', href: 'https://docs.nitrostack.ai/quick-start', cta: 'Open the quickstart' },
  { key: 'templates', icon: LayoutTemplate, title: 'Start from a template', body: 'Production-ready servers you can fork, point at your APIs, and deploy.', href: '/templates', cta: 'Browse templates' },
  { key: 'compare', icon: Scale, title: 'Evaluating MCP tools?', body: 'See how NitroStack compares with the other options your team is weighing.', href: '/compare', cta: 'Compare NitroStack' },
  { key: 'poc', icon: Handshake, title: 'Get a free proof of concept', body: 'Our engineers scope your use case and build a working MCP server with your team.', href: '/free-pocs', cta: 'Apply for a POC' },
];

/** "Pick your next step" nudges: docs, templates, compare, free POC. MoonPack and Discord have their own sections. */
export default function NextSteps() {
  return (
    <Section id="next-steps">
      <Container>
        <Intro title="Pick your next step" lead="Start building today, or bring your team and talk to ours." />
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <SmartLink
                key={s.key}
                href={s.href}
                onClick={() => {
                  if (s.key === 'docs') track('activation_docs_link_clicked', { source_page: '/', source_section: 'next_steps', link_text: s.cta });
                  else track('landing_next_step_clicked', { source_page: '/', source_section: 'next_steps', destination: s.href });
                }}
                className={cn(i === 0 ? glowCard : plainCard, 'group flex flex-col p-7 transition-colors hover:border-[#187CF4]/40')}
              >
                <div className="flex items-start justify-between">
                  <Icon className="h-5 w-5 text-[#1366D6] dark:text-[#9BD0FF]" />
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#1366D6]" />
                </div>
                <CardTitle className="mt-10">{s.title}</CardTitle>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                <span className="mt-auto pt-5 text-sm font-medium text-[#1366D6] dark:text-[#7FB8FF]">{s.cta}</span>
              </SmartLink>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
