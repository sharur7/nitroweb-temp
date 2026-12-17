import React from 'react';
import { cn } from '@/lib/utils';
import { RoutingDiagram, TileGrid, OrbitDiagram } from './diagrams';
import { Container, Eyebrow, Heading, Intro, Lead, Section, SmartLink, ghostBtn, panelBase, BLUE_WASHES } from './primitives';

const ROWS = [
  {
    label: 'For engineering teams',
    title: 'Connect your systems to every agent',
    body: 'Typed tools, schema validation, hot reload, and a visual test runner, inside the Git, review, and CI workflow your team already trusts.',
    points: ['TypeScript & Python SDKs', 'Swagger / Postman to MCP', 'GitHub push-to-deploy'],
    cta: { label: 'Read the quickstart', href: 'https://docs.nitrostack.ai' },
    visual: <RoutingDiagram />,
  },
  {
    label: 'For the enterprise',
    title: 'Governed, observable, and supported',
    body: 'Give platform and security teams what they need to say yes: dedicated infrastructure, role-based access, audit logs, and uptime SLAs.',
    points: ['Dedicated nodes & tenant isolation', 'RBAC & audit logs', '99.9% uptime SLA'],
    cta: { label: 'See the Enterprise plan', href: '/cloud/pricing' },
    visual: <TileGrid tags={['RBAC', 'Audit log']} />,
  },
  {
    label: 'For your customers',
    title: 'Your product inside every AI assistant',
    body: 'Expose your product as an MCP server or MCP app your customers use from ChatGPT, Claude, and their own agents, or ship a branded assistant with NitroChat.',
    points: ['MCP apps with UI widgets', 'White-label NitroChat', 'Works with any MCP client'],
    cta: { label: 'Explore use cases', href: '/use-cases' },
    visual: <OrbitDiagram />,
  },
];

/** Who NitroStack is for, as alternating text + diagram rows. */
export default function BuiltForTeams() {
  return (
    <Section id="built-for-teams">
      <Container>
        <Intro title="Built for the people who build, approve, and use your MCP" />
        <div className="mt-12 space-y-16 sm:mt-16 sm:space-y-24">
          {ROWS.map((r, i) => {
            // Rows alternate sides: text left, then right, then left again.
            const flip = i % 2 === 1;
            return (
              <div
                key={r.label}
                className={cn(
                  'grid grid-cols-1 items-stretch gap-8 lg:gap-0',
                  flip ? 'lg:grid-cols-[1fr_0.42fr]' : 'lg:grid-cols-[0.42fr_1fr]'
                )}
              >
                <div className={cn('flex flex-col justify-center', flip ? 'lg:order-2 lg:border-l lg:border-border lg:pl-10' : 'lg:border-r lg:border-border lg:pr-10')}>
                  <Eyebrow>{r.label}</Eyebrow>
                  <Heading as="h3" size="md" className="mt-3 text-[1.35rem]! sm:text-[1.6rem]!">{r.title}</Heading>
                  <Lead className="mt-4 max-w-md">{r.body}</Lead>
                  <ul className="mt-6 space-y-2.5">
                    {r.points.map((p) => (
                      <li key={p} className="flex items-center gap-3 text-sm text-foreground/80">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#187CF4]" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <SmartLink href={r.cta.href} className={`${ghostBtn} mt-8 self-start`}>
                    {r.cta.label}
                  </SmartLink>
                </div>
                <div
                  className={cn(
                    panelBase,
                    BLUE_WASHES[i % BLUE_WASHES.length],
                    'flex items-center justify-center rounded-2xl p-5 sm:p-10',
                    flip ? 'lg:order-1 lg:mr-10' : 'lg:ml-10'
                  )}
                >
                  {r.visual}
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
