'use client';

import { Terminal, Code, Cpu, BookOpen, Github, Monitor, Wrench } from 'lucide-react';
import type { TeamProfile } from '@/lib/team-profiles-api';
import { PersonaPage } from '../PersonaPage';

interface Props {
  profile: TeamProfile;
}

export function DevelopersPageClient({ profile }: Props) {
  const firstName = profile.name.split(' ')[0] || 'Us';
  const githubUrl = profile.socials?.github || 'https://github.com/nitrostackai';
  const devChatHref = profile.email
    ? `mailto:${profile.email}?subject=${encodeURIComponent('NitroStack SDK Technical Inquiry')}&body=${encodeURIComponent(`Hey ${firstName},\n\nI was looking into the NitroStack SDK and NitroStudio. Had a quick question regarding our MCP implementation:\n\n`)}`
    : 'https://docs.nitrostack.ai';

  return (
    <PersonaPage
      profile={profile}
      persona="Developers"
      headline="The Production TypeScript Framework & Studio for MCP"
      subline="Build type-safe Model Context Protocol servers with declarative decorators, visual debugging in NitroStudio, and 1-click cloud deployment."
      gradient="from-cyan-500 to-blue-500"
      accentColor="cyan"
      stats={[
        { label: 'Type-Safe', value: '100% Zod' },
        { label: 'Cold Boot', value: '< 2s' },
        { label: 'Packages', value: '3 Core' },
      ]}
      sections={[
        {
          title: 'Developer-First Toolchain',
          items: [
            {
              icon: <Terminal className="w-4 h-4" />,
              text: 'NitroStack SDK (@nitrostack/core): Declarative @Tool, @Resource, and @Prompt decorators with automatic JSON schema generation and Zod validation.',
            },
            {
              icon: <Monitor className="w-4 h-4" />,
              text: 'NitroStudio Desktop IDE: Visual tool inspection, live widget preview, and Ops Canvas for tracing AI agent decisions and tool call latency.',
            },
            {
              icon: <Wrench className="w-4 h-4" />,
              text: '1-Click API Conversion: Instantly convert existing Swagger/OpenAPI specifications or Postman collections into fully functional MCP servers.',
            },
          ],
        },
        {
          title: 'CLI & Runtime Reliability',
          items: [
            {
              icon: <Cpu className="w-4 h-4" />,
              text: 'Nitro CLI Workflow: Scaffold new servers in seconds, run local hot-reload with `nitro dev`, and publish with `nitro deploy`.',
            },
            {
              icon: <Code className="w-4 h-4" />,
              text: 'Enterprise Auth & Guards: Built-in OAuth 2.1 with PKCE, JWT validation, rate limiting, exception filters, and telemetry out of the box.',
            },
          ],
        },
      ]}
      ctas={[
        {
          label: 'Explore Docs & Quickstart',
          href: 'https://docs.nitrostack.ai',
          primary: true,
          icon: <BookOpen className="w-4 h-4" />,
        },
        {
          label: 'Download NitroStudio (macOS)',
          href: 'https://nitrostack.ai/studio',
          icon: <Monitor className="w-4 h-4" />,
        },
        {
          label: 'GitHub & Open Source',
          href: githubUrl,
          icon: <Github className="w-4 h-4" />,
        },
      ]}
    />
  );
}
