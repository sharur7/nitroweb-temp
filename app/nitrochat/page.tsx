'use client';

import React from 'react';
import PageShell from '@/components/PageShell';
import Community from '@/components/Community';
import { Globe, Zap, Shield, Palette } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { GlowingEffect } from '@/components/ui/glowing-effect';
import { NitroChatFeatures } from '@/components/ui/nitrochat-features';
import MinimalModernHero from '@/components/ui/minimal';
import { AnimatedAIChat } from '@/components/ui/animated-ai-chat';
import { CallToAction } from '@/components/ui/cta-3';
import { cn } from '@/lib/utils';

/* ─── WHY CHOOSE NITROCHAT ─── */
const whyUseData = [
  {
    icon: <Globe className="h-4 w-4 text-foreground" />,
    title: 'Skip Building a Chat UI',
    description: 'A complete Next.js app that connects to your MCP server via HTTP/SSE. Tool execution, streaming, responsive design — the frontend you\'d build if you had three more engineers.',
    area: 'md:[grid-area:1/1/2/7] xl:[grid-area:1/1/2/7]',
  },
  {
    icon: <Palette className="h-4 w-4 text-foreground" />,
    title: 'Your Brand, Not Ours',
    description: '11 color tokens, custom CSS, logo, favicon, and layout. Enterprise clients see your identity. Customer-facing deployments look professional from day one — no design system rewrite.',
    area: 'md:[grid-area:1/7/2/13] xl:[grid-area:1/7/2/13]',
  },
  {
    icon: <Shield className="h-4 w-4 text-foreground" />,
    title: 'Security Your Users Never See',
    description: 'Rate limiting, XSS prevention, input sanitization, server-side API keys. Security headers baked in. Users interact with AI — they never see or input credentials.',
    area: 'md:[grid-area:2/1/3/7] xl:[grid-area:2/1/3/7]',
  },
  {
    icon: <Zap className="h-4 w-4 text-foreground" />,
    title: 'One Click to Production',
    description: 'Deploy via NitroCloud with auto-scaling Knative, HTTPS, and custom domains. Scale from a demo to millions of users without changing a line of code.',
    area: 'md:[grid-area:2/7/3/13] xl:[grid-area:2/7/3/13]',
  },
];

interface GridItemProps {
  area: string;
  icon: React.ReactNode;
  title: string;
  description: React.ReactNode;
}

function GridItem({ area, icon, title, description }: GridItemProps) {
  return (
    <li className={cn("min-h-[14rem] list-none", area)}>
      <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-border p-2 md:rounded-[1.5rem] md:p-3">
        <GlowingEffect spread={40} glow disabled={false} proximity={64} inactiveZone={0.01} borderWidth={3} variant="blue" />
        <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl border-[0.75px] border-border/50 bg-card p-6 shadow-sm md:p-8">
          <div className="relative flex flex-1 flex-col justify-between gap-3">
            <div className="w-fit rounded-lg border-[0.75px] border-border bg-muted/70 p-2">{icon}</div>
            <div className="space-y-3">
              <h3 className="pt-0.5 text-xl leading-[1.375rem] font-bold tracking-tight md:text-2xl text-foreground">{title}</h3>
              <p className="text-sm leading-[1.125rem] md:text-base md:leading-[1.375rem] text-foreground/50">{description}</p>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

export default function NitroChatLandingPage() {
  return (
    <PageShell>
      <main>
        {/* ─── HERO ─── */}
        <MinimalModernHero
          badge="NitroChat — Production Ready"
          title="The Last Mile for MCP"
          description="Your MCP server needs a frontend. NitroChat is the production-ready, white-label chat client that connects via SSE — deploy it, brand it, ship it."
          primaryButton={{
            label: "Try Live Demo",
            onClick: () => window.open("https://nitrochat-mcp-cloud-chat-69853e78-default.app.nitrocloud.ai/", "_blank")
          }}
          stats={[
            { value: "Zero", label: "Setup" },
            { value: "SSE", label: "Streaming" },
            { value: "Any", label: "Browser" },
          ]}
          heroContent={<AnimatedAIChat />}
        />

        {/* ─── FEATURES ─── */}
        <section id="features">
          <NitroChatFeatures />
        </section>

        {/* ─── WHY USE ─── */}
        <section className="w-full py-20 lg:py-32 bg-background" id="why-use">
          <div className="container mx-auto px-4">
            <div className="flex flex-col items-center text-center gap-8 mb-20">
              <Badge variant="outline" className="bg-muted/70 text-foreground border-border px-4 py-1 rounded-full text-sm font-bold">
                Why NitroChat
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground max-w-4xl leading-tight">
                Why Developers Ship with NitroChat
              </h2>
              <p className="text-lg text-foreground/50 max-w-2xl leading-relaxed">
                The chat frontend that saves your team a sprint. Production-ready, fully branded, deployed in minutes.
              </p>
            </div>
            <ul className="grid grid-cols-1 grid-rows-none gap-4 md:grid-cols-12 md:grid-rows-2 lg:gap-4 xl:grid-rows-2 max-w-7xl mx-auto">
              {whyUseData.map((item, index) => (
                <GridItem key={index} area={item.area} icon={item.icon} title={item.title} description={item.description} />
              ))}
            </ul>
          </div>
        </section>

        {/* ─── COMMUNITY + FINAL CTA ─── */}
        <Community
          title="Join the NitroChat Community"
          description="Developers building customer-facing AI chat. Share deployments, branding ideas, and MCP integration patterns."
        />
        <div className="w-full flex min-h-[50vh] items-center justify-center p-4">
          <CallToAction
            title="Give your MCP server a frontend."
            description="White-label, production-ready, deployed in minutes."
            buttons={[
              { text: "View Docs", href: "https://docs.nitrostack.ai/nitrochat", variant: "outline" },
              { text: "Try Live Demo", href: "https://nitrochat-mcp-cloud-chat-69853e78-default.app.nitrocloud.ai/", variant: "default" },
            ]}
          />
        </div>
      </main>
    </PageShell>
  );
}
