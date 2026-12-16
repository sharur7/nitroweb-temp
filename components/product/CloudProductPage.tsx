'use client';

import React from 'react';
import { Activity, Cloud, GitBranch, Globe, KeyRound, RotateCcw, Zap } from 'lucide-react';
import Testimonials from '@/components/Testimonials';
import LogoRow from '@/components/landing/LogoRow';
import { CloudPanel } from '@/components/landing/panels';
import { Container, Eyebrow, Heading, Lead, Section, SmartLink, contrastBtn, glowCard, plainCard, primaryBtn } from '@/components/landing/primitives';
import { SIGNUP_CTA_URL } from '@/lib/signup-cta';
import { cn } from '@/lib/utils';
import ProductPage, { type ProductPageData } from './ProductPage';
import { DeployList, GuardChain, TrafficSpark } from './visuals';

const DATA: ProductPageData = {
  key: 'cloud',
  name: 'Cloud',
  icon: Cloud,
  title: (
    <>
      Push to deploy. <span className="text-[#1366D6]">MCP at scale.</span>
    </>
  ),
  lead: 'NitroCloud runs your MCP servers so your team does not have to. Connect a GitHub repo, push, and get a secure endpoint that scales with traffic and down to zero when it is quiet.',
  primary: { label: 'Deploy for free', href: SIGNUP_CTA_URL },
  secondary: { label: 'See pricing', href: '/cloud/pricing' },
  heroVisual: <CloudPanel />,
  heroLabel: 'NitroCloud · billing-mcp',
  stats: [
    { value: '<2s', label: 'Cold boot' },
    { value: '0 → N', label: 'Scale to zero and back' },
    { value: '1 click', label: 'Instant rollback' },
    { value: 'TLS', label: 'On every custom domain' },
  ],
  statement: 'Your engineers should spend their time on tools your agents use, not on clusters, certificates, and pager rotations for a server that idles most of the day.',
  featuresTitle: 'Hosting designed for MCP traffic',
  featuresLead: 'Bursty, agent-driven, and long-running. NitroCloud is built for how MCP servers are actually called.',
  features: [
    {
      icon: Zap,
      title: 'Scale with every agent',
      body: 'Instances start in under two seconds when traffic arrives and scale back to zero when it stops, so you pay for work, not idle time.',
      span: 4,
      highlight: true,
      visual: <TrafficSpark />,
    },
    {
      icon: GitBranch,
      title: 'Push to deploy',
      body: 'Connect GitHub and pick a branch. Every push to it builds and ships.',
      span: 2,
    },
    {
      icon: RotateCcw,
      title: 'Instant rollback',
      body: 'Every deploy is kept. Roll back to any earlier version in one click, with no rebuild.',
      span: 3,
      visual: <DeployList />,
    },
    {
      icon: KeyRound,
      title: 'Auth at the edge',
      body: 'JWT rotation, API keys, and OAuth checked before your code runs. Secrets are encrypted at rest.',
      span: 3,
      visual: <GuardChain steps={['TLS', 'JWT', 'RBAC', 'Your server']} />,
    },
    { icon: Globe, title: 'Custom domains', body: 'Bring your own domain. HTTPS certificates are issued and renewed for you.', span: 2 },
    { icon: Activity, title: 'Usage and latency', body: 'See requests, errors, and the slowest tools per server, without setting up monitoring.', span: 2 },
    { icon: Cloud, title: 'Studio included', body: 'Open any deployed server in NitroStudio to run tools and trace calls against the live endpoint.', span: 2 },
  ],
  stepsTitle: 'Live in three steps',
  steps: [
    {
      title: 'Connect your repository',
      body: 'Sign in with GitHub and pick the repo. NitroCloud detects a NitroStack project automatically.',
      file: 'nitrocloud',
      code: `# cloud.nitrostack.ai
New server → GitHub → acme/billing-mcp
Branch: main
Detected: NitroStack (TypeScript)`,
    },
    {
      title: 'Push',
      body: 'Each push builds an image and rolls it out with zero downtime. Secrets come from encrypted environment variables.',
      file: 'terminal',
      code: `$ git push origin main

build    ✓  38s
deploy   ✓  1.8s
live     https://billing-mcp.nitrocloud.ai/mcp`,
    },
    {
      title: 'Connect any client',
      body: 'Add the endpoint to Claude, ChatGPT, Cursor, or your own agent. Auth and rate limits are already on.',
      file: 'mcp.json',
      code: `{
  "mcpServers": {
    "billing": {
      "url": "https://billing-mcp.nitrocloud.ai/mcp",
      "headers": { "Authorization": "Bearer $NITRO_KEY" }
    }
  }
}`,
    },
  ],
  enterpriseTitle: 'Run MCP with the controls your company expects',
  enterpriseLead: 'Dedicated capacity, isolation, and a team on call for the servers your business depends on.',
  enterprisePoints: [
    'Always-on instances, no cold starts',
    'RBAC and permissions',
    'Encrypted secrets and key rotation',
    'Audit logs',
    'Tenant isolation on dedicated nodes',
    'Uptime SLA on Enterprise',
  ],
  faq: [
    { q: 'How much does NitroCloud cost?', a: 'Hobby is free with 30k requests a month. Pro is $30 per organization per month with 300k requests. Enterprise is priced on usage. See the pricing page for details.' },
    { q: 'What happens when my server gets no traffic?', a: 'On Hobby and Pro it scales to zero, and the next request starts it in under two seconds. Pro and Enterprise can keep an instance always on.' },
    { q: 'Can I deploy servers not built with NitroStack?', a: 'NitroCloud is optimized for NitroStack projects. Talk to us about running other MCP servers.' },
    { q: 'How do I roll back a bad deploy?', a: 'Open the deploy history and pick an earlier version. Traffic switches over immediately, without a rebuild.' },
    { q: 'Do I get a custom domain?', a: 'Yes. Add your domain and NitroCloud issues and renews the TLS certificate.' },
  ],
  cta: { title: 'Your MCP server, live in seconds', body: 'Start free with 30k requests a month. Upgrade when your agents need more.' },
  docsHref: 'https://docs.nitrostack.ai',
};

function PricingTeaser() {
  const plans = [
    { name: 'Hobby', price: '$0', note: '30k requests / month, scale to zero', main: false },
    { name: 'Pro', price: '$30', note: 'per org / month, 300k requests, always-on option', main: true },
    { name: 'Enterprise', price: 'Custom', note: 'Dedicated capacity, SLA, and support', main: false },
  ];
  return (
    <Section id="pricing">
      <Container>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <Eyebrow>Pricing</Eyebrow>
            <Heading className="mt-3">Start free, pay as your agents grow</Heading>
            <Lead className="mt-3">Every plan includes NitroStudio and GitHub deploys.</Lead>
          </div>
          <SmartLink href="/cloud/pricing" className={contrastBtn}>
            Compare plans
          </SmartLink>
        </div>
        <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {plans.map((p) => (
            <li key={p.name} className={cn(p.main ? glowCard : plainCard, 'flex flex-col p-7', p.main ? 'border-[#187CF4]/40' : '')}>
              <span className="text-sm text-muted-foreground">{p.name}</span>
              <span className="mt-3 font-poppins text-[2.2rem] font-normal leading-none tracking-[-0.03em] text-foreground">{p.price}</span>
              <span className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.note}</span>
              {p.main ? (
                <SmartLink href={SIGNUP_CTA_URL} className={cn(primaryBtn, 'mt-6 self-start')}>
                  Start with Pro
                </SmartLink>
              ) : null}
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

export default function CloudProductPage({
  logos,
  testimonials,
}: {
  logos?: Array<{ src: string; alt: string }>;
  testimonials?: Array<{ author: { name: string; handle: string; avatar: string }; text: string; href?: string }>;
}) {
  return (
    <ProductPage
      data={DATA}
      afterFeatures={
        <>
          <LogoRow logos={logos} />
          <Testimonials testimonials={testimonials} />
        </>
      }
    >
      <PricingTeaser />
    </ProductPage>
  );
}
