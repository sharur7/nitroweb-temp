'use client';

import { Calendar, FileText, Globe, Sparkles, TrendingUp, ShieldCheck, Layers, Users } from 'lucide-react';
import type { TeamProfile } from '@/lib/team-profiles-api';
import { PersonaPage } from '../PersonaPage';

interface Props {
  profile: TeamProfile;
}

export function InvestorsPageClient({ profile }: Props) {
  const firstName = profile.name.split(' ')[0] || 'Us';
  const meetingHref = profile.website?.startsWith('http')
    ? profile.website
    : profile.email
    ? `mailto:${profile.email}?subject=${encodeURIComponent('NitroStack Investor Discussion')}&body=${encodeURIComponent(`Hi ${firstName},\n\nWould love to set up 15 minutes to discuss NitroStack's vision, traction, and the agentic infrastructure layer.\n\nBest,\n`)}`
    : 'https://nitrostack.ai';

  const deckHref = profile.email
    ? `mailto:${profile.email}?subject=${encodeURIComponent('NitroStack Deck & Metrics Request')}&body=${encodeURIComponent(`Hi ${firstName},\n\nCould you please share the NitroStack pitch deck and recent metrics? Looking forward to reviewing.\n\nBest,\n`)}`
    : 'https://nitrostack.ai';

  return (
    <PersonaPage
      profile={profile}
      persona="Investors"
      headline="The End-to-End Infrastructure Layer for Agentic AI"
      subline="NitroStack powers the Model Context Protocol (MCP) standard with a unified SDK, desktop IDE (NitroStudio), serverless hosting (NitroCloud), and white-label chat (NitroChat)."
      gradient="from-amber-500 to-orange-500"
      accentColor="amber"
      stats={[
        { label: 'Deployments', value: '20k+' },
        { label: 'Tool Calls', value: '10M+' },
        { label: 'Builders', value: '2.5k+' },
      ]}
      sections={[
        {
          title: 'The Investment Thesis',
          items: [
            {
              icon: <Sparkles className="w-4 h-4" />,
              text: 'MCP is the universal standard for AI tool calling. Every frontier model (Claude, GPT, Gemini) requires secure, real-time connectivity to production APIs and data.',
            },
            {
              icon: <Layers className="w-4 h-4" />,
              text: 'Complete full-stack platform: TypeScript SDK (@nitrostack/core), NitroStudio visual IDE, NitroCloud Knative serverless hosting, and NitroChat.',
            },
          ],
        },
        {
          title: 'Traction & Ecosystem',
          items: [
            {
              icon: <TrendingUp className="w-4 h-4" />,
              text: '20,000+ deployments and 10M+ production tool calls executed across autonomous agent workloads with sub-2s cold boot performance.',
            },
            {
              icon: <Globe className="w-4 h-4" />,
              text: 'Backed by ecosystem leaders: Strategic collaborations with Google Cloud, MongoDB, Cloudflare, PostHog, Pulumi, and WeKan Enterprise.',
            },
          ],
        },
      ]}
      ctas={[
        {
          label: `Book 15 min with ${firstName}`,
          href: meetingHref,
          primary: true,
          icon: <Calendar className="w-4 h-4" />,
        },
        {
          label: 'Request Pitch Deck',
          href: deckHref,
          icon: <FileText className="w-4 h-4" />,
        },
      ]}
    />
  );
}
