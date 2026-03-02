'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Community from '@/components/Community';
import LiveDemo from '@/components/LiveDemo';
import Footer from '@/components/Footer';
import { CallToAction } from '@/components/ui/cta-3';
import ContactModal from '@/components/ContactModal';
import { motion } from 'framer-motion';
import { Globe, Zap, Shield, Palette } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { GlowingEffect } from '@/components/ui/glowing-effect';
import { NitroChatFeatures } from '@/components/ui/nitrochat-features';
import MinimalModernHero from '@/components/ui/minimal';
import NextImage from 'next/image';
import { cn } from '@/lib/utils';
import { track } from '@/lib/posthog';

/* ─── WHY CHOOSE NITROCHAT (UseCases grid style) ─── */
const whyUseData = [
  {
    icon: <Globe className="h-4 w-4 text-white" />,
    title: 'Skip Building a Chat UI',
    description: 'A complete Next.js app that connects to your MCP server via HTTP/SSE. Tool execution, streaming, responsive design—the frontend you\'d build if you had three more engineers.',
    area: 'md:[grid-area:1/1/2/7] xl:[grid-area:1/1/2/7]',
  },
  {
    icon: <Palette className="h-4 w-4 text-white" />,
    title: 'Your Brand, Not Ours',
    description: '11 color tokens, custom CSS, logo, favicon, and layout. Enterprise clients see your identity. Customer-facing deployments look professional from day one—no design system rewrite.',
    area: 'md:[grid-area:1/7/2/13] xl:[grid-area:1/7/2/13]',
  },
  {
    icon: <Shield className="h-4 w-4 text-white" />,
    title: 'Security Your Users Never See',
    description: 'Rate limiting, XSS prevention, input sanitization, server-side API keys. Security headers baked in. Users interact with AI—they never see or input credentials.',
    area: 'md:[grid-area:2/1/3/7] xl:[grid-area:2/1/3/7]',
  },
  {
    icon: <Zap className="h-4 w-4 text-white" />,
    title: 'One Click to Production',
    description: 'Deploy via NitroCloud with auto-scaling Knative, HTTPS, and custom domains. Scale from a demo to millions of users without changing a line of code.',
    area: 'md:[grid-area:2/7/3/13] xl:[grid-area:2/7/3/13]',
  },
];

/* ─── Grid Item for Why Use (same as UseCases) ─── */
interface GridItemProps {
  area: string;
  icon: React.ReactNode;
  title: string;
  description: React.ReactNode;
}

const GridItem = ({ area, icon, title, description }: GridItemProps) => {
  return (
    <li className={cn("min-h-[14rem] list-none", area)}>
      <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-white/10 p-2 md:rounded-[1.5rem] md:p-3">
        <GlowingEffect
          spread={40}
          glow={true}
          disabled={false}
          proximity={64}
          inactiveZone={0.01}
          borderWidth={3}
        />
        <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl border-[0.75px] border-white/5 bg-[#0a0a0a] p-6 shadow-sm dark:shadow-[0px_0px_27px_0px_rgba(45,45,45,0.3)] md:p-8">
          <div className="relative flex flex-1 flex-col justify-between gap-3">
            <div className="w-fit rounded-lg border-[0.75px] border-white/20 bg-white/5 p-2">
              {icon}
            </div>
            <div className="space-y-3">
              <h3 className="pt-0.5 text-xl leading-[1.375rem] font-bold tracking-tight md:text-2xl text-white">
                {title}
              </h3>
              <p className="text-sm leading-[1.125rem] md:text-base md:leading-[1.375rem] text-white/50">
                {description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
};

export default function NitroChatLandingPage() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div className="bg-black text-white selection:bg-signal-blue selection:text-white">
      <Navbar onContactClick={() => setIsContactOpen(true)} />

      <main>
        {/* ══════════════════════════════════════ HERO ══════════════════════════════════════ */}
        <MinimalModernHero
          badge="NitroChat — Production Ready"
          title="The Last Mile for MCP"
          description="Your MCP server needs a frontend. NitroChat is the production-ready, white-label chat client that connects via SSE—deploy it, brand it, ship it."
          primaryButton={{
            label: "Try Live Demo",
            onClick: () => {
              track('activation_live_demo_clicked', { source_page: '/nitrochat', source_section: 'hero', demo_url: 'https://nitrochat-mcp-cloud-chat-69853e78-default.app.nitrocloud.ai/' });
              window.location.href = "https://nitrochat-mcp-cloud-chat-69853e78-default.app.nitrocloud.ai/";
            }
          }}
          secondaryButton={{
            label: "View Docs",
            onClick: () => {
              track('activation_docs_link_clicked', { source_page: '/nitrochat', source_section: 'hero', source_product: 'nitrochat', link_text: 'View Docs' });
              window.location.href = "https://docs.nitrostack.ai/nitrochat";
            }
          }}
          stats={[
            { value: "Zero", label: "Setup" },
            { value: "SSE", label: "Streaming" },
            { value: "Any", label: "Browser" },
          ]}
          imageUrl="/assets/nitrochat.png"
        />

        {/* ══════════════════════════════════════ FEATURES ══════════════════════════════════════ */}
        <section id="features">
          <NitroChatFeatures />
        </section>

        {/* ══════════════════════════════════════ WHY USE (UseCases grid) ══════════════════════════════════════ */}
        <section className="w-full py-20 lg:py-32 bg-black" id="why-use">
          <div className="container mx-auto px-4">
            <div className="flex flex-col items-center text-center gap-8 mb-20">
              <Badge variant="outline" className="bg-white/5 text-white border-white/10 px-4 py-1 rounded-full text-sm font-bold">
                Why NitroChat
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white max-w-4xl leading-tight">
                Why Developers Ship with NitroChat
              </h2>
              <p className="text-lg text-white/50 max-w-2xl leading-relaxed">
                The chat frontend that saves your team a sprint. Production-ready, fully branded, deployed in minutes.
              </p>
            </div>

            <ul className="grid grid-cols-1 grid-rows-none gap-4 md:grid-cols-12 md:grid-rows-2 lg:gap-4 xl:grid-rows-2 max-w-7xl mx-auto">
              {whyUseData.map((item, index) => (
                <GridItem
                  key={index}
                  area={item.area}
                  icon={item.icon}
                  title={item.title}
                  description={item.description}
                />
              ))}
            </ul>
          </div>
        </section>

        {/* ══════════════════════════════════════ LIVE DEMO + JOIN US + FINAL CTA ══════════════════════════════════════ */}
        <LiveDemo />
        <Community
          title="Join the NitroChat Community"
          description="Developers building customer-facing AI chat. Share deployments, branding ideas, and MCP integration patterns."
        />
        <div className="w-full flex min-h-[50vh] items-center justify-center p-4">
          <CallToAction
            title="Give your MCP server a frontend."
            description="White-label, production-ready, deployed in minutes."
            buttons={[
              { text: "View Docs", href: "https://docs.nitrostack.ai/nitrochat", variant: "outline", onClick: () => track('activation_docs_link_clicked', { source_page: '/nitrochat', source_section: 'final_cta', source_product: 'nitrochat', link_text: 'View Docs' }) },
              { text: "Try Live Demo", href: "https://nitrochat-mcp-cloud-chat-69853e78-default.app.nitrocloud.ai/", variant: "default", onClick: () => track('activation_live_demo_clicked', { source_page: '/nitrochat', source_section: 'final_cta', demo_url: 'https://nitrochat-mcp-cloud-chat-69853e78-default.app.nitrocloud.ai/' }) },
            ]}
          />
        </div>
      </main>

      <Footer />

      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-50 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
}
