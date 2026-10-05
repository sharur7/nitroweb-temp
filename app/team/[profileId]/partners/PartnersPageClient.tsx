'use client';

import { Handshake, Network, Calendar, Layers, Mail, Rocket, Sparkles } from 'lucide-react';
import type { TeamProfile } from '@/lib/team-profiles-api';
import { PersonaPage } from '../PersonaPage';
import { TEAM_MEETING_URL, teamMailto } from '../team-contact';

interface Props {
  profile: TeamProfile;
}

export function PartnersPageClient({ profile }: Props) {
  return (
    <PersonaPage
      profile={profile}
      persona="Partners"
      headline="Co-Build the Future of Agentic AI & MCP"
      subline="Integrate your platform into the NitroStack ecosystem, co-market to 2,500+ active MCP builders, and power enterprise agent workflows."
      gradient="from-violet-500 to-indigo-500"
      accentColor="violet"
      stats={[
        { label: 'Partners', value: '7+' },
        { label: 'Community', value: '2.5k+' },
        { label: 'Tool Calls', value: '10M+' },
      ]}
      sections={[
        {
          title: 'Strategic Partner Tracks',
          items: [
            {
              icon: <Layers className="w-4 h-4" />,
              text: 'Cloud & Infrastructure Alliances: Integrated with Google Cloud, MongoDB, Cloudflare, Pulumi, PostHog, and CircleCI to power scalable agent infrastructure.',
            },
            {
              icon: <Rocket className="w-4 h-4" />,
              text: 'Community & Co-Marketing: Joint hackathons, developer rewards, and builder campaigns with the MCP To The Moon community and the MoonPack program.',
            },
            {
              icon: <Handshake className="w-4 h-4" />,
              text: 'Enterprise System Integration: Solutions partnership with WeKan Enterprise to deliver bespoke, compliance-ready MCP agent workflows for enterprise teams.',
            },
          ],
        },
        {
          title: 'Certified Tool Registry',
          items: [
            {
              icon: <Sparkles className="w-4 h-4" />,
              text: 'Certified MCP Registry Listing: Turn your API or SaaS platform into an officially verified, 1-click installable MCP server in the NitroStack marketplace.',
            },
            {
              icon: <Network className="w-4 h-4" />,
              text: 'Dedicated Engineering Channel: Direct technical alignment with NitroStack core engineering in shared Discord/Slack for co-development.',
            },
          ],
        },
      ]}
      ctas={[
        {
          label: 'Book a 30 minute partnership call',
          href: TEAM_MEETING_URL,
          primary: true,
          icon: <Calendar className="w-4 h-4" />,
        },
        {
          label: 'Email about a partnership',
          href: teamMailto(profile, 'NitroStack partnership'),
          icon: <Mail className="w-4 h-4" />,
        },
      ]}
    />
  );
}
