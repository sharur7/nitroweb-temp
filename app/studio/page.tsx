'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Community from '@/components/Community';
import Footer from '@/components/Footer';
import Testimonials from '@/components/Testimonials';
import ContactModal from '@/components/ContactModal';
import { motion } from 'framer-motion';
import { Monitor, Mic, Bug, BarChart3 } from 'lucide-react';
import { AppleIcon, WindowsIcon, LinuxIcon } from '@/components/ui/icons';
import { Badge } from '@/components/ui/badge';
import { GlowingEffect } from '@/components/ui/glowing-effect';
import { DownloadShowcase } from '@/components/ui/download-options-section';
import StudioLaserHero from '@/components/ui/laser-focus-crypto-hero-section';
import { StudioBentoFeatures } from '@/components/ui/studio-bento-features';
import { CallToAction } from '@/components/ui/cta-3';
import { cn } from '@/lib/utils';
import { RELEASE_DOWNLOADS } from '@/lib/releases';

/* ─── WHY CHOOSE NITROSTUDIO (UseCases grid style) ─── */
const whyUseData = [
  {
    icon: <Bug className="h-4 w-4 text-white" />,
    title: 'See Everything, Write Nothing',
    description: 'Browse every MCP tool, resource, prompt, and task your server exposes. Schema visualization, form-based execution, widget preview—test your entire stack without writing a single test.',
    area: 'md:[grid-area:1/1/2/7] xl:[grid-area:1/1/2/7]',
  },
  {
    icon: <Monitor className="h-4 w-4 text-white" />,
    title: 'Debug Multiple Servers at Once',
    description: 'Tabs, project switcher, and "All" mode let you connect to multiple MCP servers simultaneously. Independent sessions mean you debug, compare, and switch without losing context.',
    area: 'md:[grid-area:1/7/2/13] xl:[grid-area:1/7/2/13]',
  },
  {
    icon: <BarChart3 className="h-4 w-4 text-white" />,
    title: 'Watch AI Reason, Step by Step',
    description: 'Ops Canvas gives you a visual graph of every AI decision. Which tools were called, in what order, how long each took. The debugging experience you wished existed.',
    area: 'md:[grid-area:2/1/3/7] xl:[grid-area:2/1/3/7]',
  },
  {
    icon: <Mic className="h-4 w-4 text-white" />,
    title: 'Talk to Your MCP Server',
    description: 'Voice-first mode with speech-to-text and ElevenLabs TTS in seven languages. Hands-free development for accessibility, rapid testing, or when your keyboard is buried under coffee cups.',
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

export default function StudioPage() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div className="bg-black text-white selection:bg-signal-blue selection:text-white">
      <Navbar onContactClick={() => setIsContactOpen(true)} />

      <main>
        {/* ─── STUDIO HERO: Headline + Subtext ─── */}
        <StudioLaserHero
          headlinePrefix="The IDE That Understands"
          headlineSuffix="MCP"
          subheadline="Stop guessing what your MCP server is doing. Visual inspector, AI chat with tool calling, Ops Canvas, voice mode—start seeing it."
          badgeText="NitroStudio v1.2 is now available."
          getStartedLabel="Get Started"
          getStartedTitle="Download NitroStudio"
        />


        {/* ══════════════════════════════════════ FEATURES ══════════════════════════════════════ */}
        <section id="features">
          <StudioBentoFeatures />
        </section>

        {/* ══════════════════════════════════════ WHY CHOOSE NITROSTUDIO ══════════════════════════════════════ */}
        <section className="w-full py-16 lg:py-24 bg-black" id="why-use">
          <div className="container mx-auto px-4">
            <div className="flex flex-col items-center text-center gap-8 mb-20">
              <Badge variant="outline" className="bg-white/5 text-white border-white/10 px-4 py-1 rounded-full text-sm font-bold">
                Why NitroStudio
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white max-w-4xl leading-tight">
                Why Developers Love NitroStudio
              </h2>
              <p className="text-lg text-white/50 max-w-2xl leading-relaxed">
                The debugging experience you wished existed for MCP. Every feature designed to save you time and give you clarity.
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

        {/* ══════════════════════════════════════ TESTIMONIALS ══════════════════════════════════════ */}
        <Testimonials />

        {/* ══════════════════════════════════════ JOIN US (Community) ══════════════════════════════════════ */}
        <Community
          title="Join the NitroStudio Community"
          description="Developers sharing workflows, debugging tips, and feature requests. Help shape the IDE built for MCP."
        />

        {/* ══════════════════════════════════════ DOWNLOAD CTA (Platform cards + requirements) ══════════════════════════════════════ */}
        <section id="download">
          <DownloadShowcase />

          <div className="py-12">
            <CallToAction
              title="See your MCP server clearly."
              description="Free for macOS, Windows, and Linux."
              buttons={[
                { text: "macOS (Silicon)", href: RELEASE_DOWNLOADS.mac, icon: <AppleIcon className="size-4" />, variant: "default" },
                { text: "macOS (Intel)", href: RELEASE_DOWNLOADS.mac, icon: <AppleIcon className="size-4" />, variant: "outline" },
                { text: "Windows (x64)", href: RELEASE_DOWNLOADS.windows, icon: <WindowsIcon className="size-4" />, variant: "outline" },
                { text: "Linux (.deb)", href: RELEASE_DOWNLOADS.linux, icon: <LinuxIcon className="size-4" />, variant: "outline" }
              ]}
            />
          </div>
        </section>
      </main>

      <Footer />

      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-50 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
}
