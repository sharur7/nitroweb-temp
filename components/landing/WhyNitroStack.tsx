import React from 'react';
import { Activity, Code2, Github, Handshake, KeyRound, Plug, Rocket } from 'lucide-react';
import { ScrollFillText, ScrollToneSection } from './ScrollTone';
import { ArrowLink, CardTitle, Container, Heading, IconChip, Lead, glowCard } from './primitives';

const PILLARS = [
  {
    icon: Code2,
    title: 'Your APIs. Your tools.',
    body: 'Build MCP servers on your own APIs and business logic, not a rented connector catalog. You own every tool your agents call.',
  },
  {
    icon: KeyRound,
    title: 'Enterprise auth, built in',
    body: 'OAuth 2.1 with PKCE, JWT, and API keys out of the box, with guards and RBAC. Nothing custom for security to review.',
  },
  {
    icon: Activity,
    title: 'Every tool call, traced',
    body: 'Ops Canvas shows what the model decided, which tools ran, in what order, and how long each one took.',
  },
];

const MORE = [
  { icon: Rocket, title: 'Push to deploy', body: 'Connect GitHub and push. Sub-2s boots, scale to zero, instant rollback.', href: '/cloud', link: 'NitroCloud' },
  { icon: Github, title: 'Open-source core', body: 'SDK, CLI, and widgets on GitHub and npm. Run on NitroCloud or your own host.', href: 'https://github.com/nitrocloudofficial/nitrostack', link: 'GitHub' },
  { icon: Handshake, title: 'Engineers on your side', body: 'We scope your use case and build a proof of concept with you, free.', href: '/free-pocs', link: 'Get a free POC' },
  { icon: Plug, title: 'Any MCP client', body: 'One server works with ChatGPT, Claude, Cursor, and your own agents.', href: 'https://docs.nitrostack.ai/docs/guides/connect-to-clients', link: 'Connect your MCP to an LLM' },
];

/** Positioning: why production MCP needs a platform, and what makes NitroStack different. */
export default function WhyNitroStack() {
  return (
    <ScrollToneSection id="why-nitrostack">
      <Container>
        <div className="max-w-3xl">
          <Heading>
            <ScrollFillText text="A demo MCP server takes an afternoon. A production one takes a platform." />
          </Heading>
          <Lead className="mt-4 max-w-lg">Auth, validation, observability, hosting, and support in one place, so your engineers write tools, not plumbing.</Lead>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3">
          {PILLARS.map((p) => (
            <div key={p.title} className={`${glowCard} flex flex-col p-7`}>
              <IconChip icon={p.icon} />
              <CardTitle className="mt-14">{p.title}</CardTitle>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {MORE.map((m) => (
            <div key={m.title} className="flex flex-col items-start border-l border-border pl-5">
              <IconChip icon={m.icon} />
              <h3 className="mt-4 font-poppins text-[15px]! font-medium! leading-snug! text-foreground">{m.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{m.body}</p>
              {m.href ? <ArrowLink href={m.href} className="mt-3">{m.link}</ArrowLink> : null}
            </div>
          ))}
        </div>
      </Container>
    </ScrollToneSection>
  );
}
