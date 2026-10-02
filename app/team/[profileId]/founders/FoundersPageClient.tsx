'use client';

import { Rocket, Zap, Shield, Laptop, MessageSquare, Cloud, Sparkles } from 'lucide-react';
import type { TeamProfile } from '@/lib/team-profiles-api';
import { PersonaPage } from '../PersonaPage';

interface Props {
  profile: TeamProfile;
}

export function FoundersPageClient({ profile }: Props) {
  const firstName = profile.name.split(' ')[0] || 'Us';
  const chatHref = profile.email
    ? `mailto:${profile.email}?subject=${encodeURIComponent('Founder Architecture Chat — NitroStack')}&body=${encodeURIComponent(`Hi ${firstName},\n\nI'm building an AI startup and would love to discuss our agent tooling architecture and how NitroCloud can power our MCP backend.\n\nBest,\n`)}`
    : 'https://nitrostack.ai';

  return (
    <PersonaPage
      profile={profile}
      persona="Founders"
      headline="Ship Production MCP in Minutes, Not Sprints"
      subline="Turn internal APIs, databases, and workflows into enterprise-grade MCP tools. Scale to zero on serverless infrastructure without DevOps overhead."
      gradient="from-emerald-500 to-teal-500"
      accentColor="emerald"
      stats={[
        { label: 'Cold Boot', value: '< 2s' },
        { label: 'Idle Cost', value: '$0' },
        { label: 'Deploy', value: '1-Click' },
      ]}
      sections={[
        {
          title: 'Zero DevOps Agent Infrastructure',
          items: [
            {
              icon: <Cloud className="w-4 h-4" />,
              text: '1-Click GitHub Deployments: Push your TypeScript or Python MCP server. Knative container orchestration handles rollout, autoscaling, and instant rollbacks.',
            },
            {
              icon: <Shield className="w-4 h-4" />,
              text: 'Enterprise Security Out of the Box: Built-in AES-256 secrets encryption, OAuth 2.1 with PKCE, JWT rotation, and automatic Let\'s Encrypt SSL certificates.',
            },
            {
              icon: <Zap className="w-4 h-4" />,
              text: 'Scale-to-Zero Serverless Pricing: Only pay for milliseconds of compute when agents call your tools. Zero idle server costs for early startups.',
            },
          ],
        },
        {
          title: 'White-Label & Client Ready',
          items: [
            {
              icon: <Sparkles className="w-4 h-4" />,
              text: 'NitroChat Frontend: Deploy a fully branded, customizable AI chat interface connected to your MCP servers via HTTP/SSE in minutes.',
            },
            {
              icon: <Laptop className="w-4 h-4" />,
              text: 'Ecosystem Interoperability: Instant plug-and-play with Claude Desktop, Cursor, OpenAI ChatGPT, and LangChain autonomous workflows.',
            },
          ],
        },
      ]}
      ctas={[
        {
          label: 'Start Free on NitroCloud',
          href: 'https://cloud.nitrostack.ai/auth/login',
          primary: true,
          icon: <Rocket className="w-4 h-4" />,
        },
        {
          label: `Chat Architecture with ${firstName}`,
          href: chatHref,
          icon: <MessageSquare className="w-4 h-4" />,
        },
      ]}
    />
  );
}
