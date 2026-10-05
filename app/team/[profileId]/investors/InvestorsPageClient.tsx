'use client';

import { Calendar, Mail, Globe, Sparkles, TrendingUp, Layers } from 'lucide-react';
import type { TeamProfile } from '@/lib/team-profiles-api';
import { PersonaPage } from '../PersonaPage';
import { TEAM_MEETING_URL, teamMailto } from '../team-contact';

interface Props {
  profile: TeamProfile;
}

export function InvestorsPageClient({ profile }: Props) {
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
          label: 'Book a 30 minute meeting',
          href: TEAM_MEETING_URL,
          primary: true,
          icon: <Calendar className="w-4 h-4" />,
        },
        {
          label: 'Email for the deck',
          href: teamMailto(profile, 'NitroStack deck request'),
          icon: <Mail className="w-4 h-4" />,
        },
      ]}
    />
  );
}
