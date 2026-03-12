'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Community from '@/components/Community';
import Footer from '@/components/Footer';
import ContactModal from '@/components/ContactModal';
import { Terminal, Lock, Gauge, Package } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { GlowingEffect } from '@/components/ui/glowing-effect';
import { Features } from '@/components/ui/features-8';
import { Timeline } from '@/components/ui/timeline';
import NitroSDKHero from '@/components/ui/hero-section-nexus';
import { CallToAction } from '@/components/ui/cta-3';
import { cn } from '@/lib/utils';

/* ─── WHY CHOOSE NITROSTACK SDK (UseCases grid style) ─── */
const whyUseData = [
    {
        icon: <Terminal className="h-4 w-4 text-white" />,
        title: 'Your DX, But for MCP',
        description: 'If you\'ve used NestJS, you already know the patterns. Decorators, modules, DI, guards,same mental model, purpose-built for MCP. Hot reload and CLI generators mean you ship in minutes, not days.',
        area: 'md:[grid-area:1/1/2/7] xl:[grid-area:1/1/2/7]',
    },
    {
        icon: <Lock className="h-4 w-4 text-white" />,
        title: 'Auth You Don\'t Have to Build',
        description: 'JWT, OAuth 2.1 with PKCE, and API Key modules that drop in with one import. Guards protect tools, pipes validate input, exception filters catch the rest. Your security team signs off on day one.',
        area: 'md:[grid-area:1/7/2/13] xl:[grid-area:1/7/2/13]',
    },
    {
        icon: <Gauge className="h-4 w-4 text-white" />,
        title: 'Production from the Start',
        description: 'Caching, rate limiting, health checks, and event systems aren\'t afterthoughts,they\'re built in. Your MCP server handles real traffic from the first deploy, not just demo traffic.',
        area: 'md:[grid-area:2/1/3/7] xl:[grid-area:2/1/3/7]',
    },
    {
        icon: <Package className="h-4 w-4 text-white" />,
        title: 'One Ecosystem, Not Twelve Tools',
        description: 'SDK, CLI, widgets, Studio, and Cloud work together. Build locally, test visually, deploy to production,without gluing tools together or writing integration code.',
        area: 'md:[grid-area:2/7/3/13] xl:[grid-area:2/7/3/13]',
    },
];

/* ─── STEPS TO USE NITROSTACK SDK (Timeline) ─── */
const timelineData = [
    {
        title: 'Step 1',
        content: (
            <div>
                <p className="font-bold text-sm text-white font-poppins mb-2">
                    Initialize your project
                </p>
                <p className="mt-1 max-w-xl text-sm text-muted-foreground font-poppins mb-5">
                    Scaffold a production-ready MCP server with one command. Node.js 18+ and npm 9+; starter templates get you to a runnable server in seconds.
                </p>
                <div className="bg-[#0E0F14] border border-white/10 rounded-xl p-4 font-mono text-sm overflow-x-auto">
                    <pre className="whitespace-pre-wrap"><span className="text-white/40">$</span> <span className="text-white/80">npx</span> <span className="text-sky-400">@nitrostack/cli</span> init <span className="text-green-400">my-mcp-server</span></pre>
                </div>
            </div>
        ),
    },
    {
        title: 'Step 2',
        content: (
            <div>
                <p className="font-bold text-sm text-white font-poppins mb-2">
                    Define tools, resources & Prompts
                </p>
                <p className="mt-1 max-w-xl text-sm text-muted-foreground font-poppins mb-5">
                    Use @Tool, @Resource, and @Prompt decorators with Zod schemas and optional task support. Type-safe, declarative APIs with automatic JSON schema generation.
                </p>
                <div className="bg-[#0E0F14] border border-white/10 rounded-xl p-4 font-mono text-sm overflow-x-auto">
                    <pre className="whitespace-pre-wrap"><span className="text-purple-400">@Tool</span>({'{'}{
                        `  name: `}<span className="text-green-400">'search'</span>{`,
  description: `}<span className="text-green-400">'Search the knowledge base'</span>{`,
  inputSchema: `}<span className="text-yellow-300">z</span>{`.object({
    query: `}<span className="text-yellow-300">z</span>{`.string(),
    limit: `}<span className="text-yellow-300">z</span>{`.number().optional()
  })
})
`}<span className="text-purple-400">async</span>{` `}<span className="text-sky-400">search</span>{`(input) {
  `}<span className="text-purple-400">return</span>{` `}<span className="text-purple-400">await</span>{` `}<span className="text-sky-400">this</span>{`.searchService.query(input);
}`}</pre>
                </div>
            </div>
        ),
    },
    {
        title: 'Step 3',
        content: (
            <div>
                <p className="font-bold text-sm text-white font-poppins mb-2">
                    Add authentication & guards
                </p>
                <p className="mt-1 max-w-xl text-sm text-muted-foreground font-poppins mb-5">
                    Drop in JWT, OAuth 2.1, or API Key modules and apply guards to tools, resources, and prompts. Enterprise-grade auth with minimal configuration.
                </p>
                <div className="bg-[#0E0F14] border border-white/10 rounded-xl p-4 font-mono text-sm overflow-x-auto">
                    <pre className="whitespace-pre-wrap"><span className="text-purple-400">@Module</span>({'{'}{
                        `  imports: [
    `}<span className="text-sky-400">JWTModule</span>{`.forRoot({
      secretEnvVar: `}<span className="text-green-400">'JWT_SECRET'</span>{`,
      algorithms: [`}<span className="text-green-400">'HS256'</span>{`]
    }),
    `}<span className="text-sky-400">OAuthModule</span>{`.forRoot({
      provider: `}<span className="text-green-400">'github'</span>{`,
      clientId: `}<span className="text-yellow-300">process</span>{`.env.GITHUB_CLIENT_ID
    })
  ]
})`}</pre>
                </div>
            </div>
        ),
    },
    {
        title: 'Step 4',
        content: (
            <div>
                <p className="font-bold text-sm text-white font-poppins mb-2">
                    Launch, test & deploy
                </p>
                <p className="mt-1 max-w-xl text-sm text-muted-foreground font-poppins mb-5">
                    Run the dev server with hot reload, test tools and tasks in NitroStudio, and deploy to NitroCloud. From local development to production in one flow.
                </p>
                <div className="bg-[#0E0F14] border border-white/10 rounded-xl p-4 font-mono text-sm overflow-x-auto">
                    <pre className="whitespace-pre-wrap"><span className="text-white/30"># Start dev server with hot reload</span>{
                        `\n`}<span className="text-white/40">$</span> <span className="text-white/80">npx</span> <span className="text-sky-400">@nitrostack/cli</span> <span className="text-green-400">dev</span>{
                            `\n\n`}<span className="text-white/30"># Deploy to NitroCloud</span>{
                            `\n`}<span className="text-white/40">$</span> <span className="text-white/80">npx</span> <span className="text-sky-400">@nitrostack/cli</span> deploy <span className="text-yellow-300">--prod</span></pre>
                </div>
            </div>
        ),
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
                    variant="blue"
                />
                <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl border-[0.75px] border-white/5 bg-[#0a0a0a] p-6 shadow-sm dark:shadow-[0px_0px_27px_0px_rgba(45,45,45,0.3)] md:p-8">
                    <div className="relative flex flex-1 flex-col justify-between gap-3">
                        <div className="w-fit rounded-lg border-[0.75px] border-white/20 bg-white/5 p-2">
                            {icon}
                        </div>
                        <div className="space-y-3">
                            <h3 className="pt-0.5 text-xl leading-[1.375rem] font-bold leading-[0.95] md:text-2xl text-white font-poppins">
                                {title}
                            </h3>
                            <p className="text-sm leading-relaxed text-muted-foreground font-poppins">
                                {description}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </li>
    );
};

export default function SDKPage() {
    const [isContactOpen, setIsContactOpen] = useState(false);

    return (
        <div className="bg-black text-white selection:bg-signal-blue selection:text-white font-poppins">
            <Navbar onContactClick={() => setIsContactOpen(true)} />

            <main>
                {/* ─── SDK HERO: Headline + Subtext ─── */}
                <NitroSDKHero
                    preview="code"
                    titlePrefix="Build Production-Ready"
                    rotatingTexts={['MCP Servers', 'AI Agents', 'Tool Chains', 'Auth Flows', 'Deployments']}
                    description="The TypeScript framework that makes MCP development feel like building a web app. Decorators, Zod schemas, hot reload, and auth modules that just work."
                    badgeText="NitroStack SDK , Open Source"
                    ctaPrimary={{ text: "Get Started", href: "https://docs.nitrostack.ai" }}
                    ctaSecondary={{ text: "View on GitHub", href: "https://github.com/nitrocloudofficial/nitrostack" }}
                    installSnippet="npx @nitrostack/cli init my-mcp-server"
                />

                {/* ══════════════════════════════════════ FEATURES (Grid) ══════════════════════════════════════ */}
                <Features />

                {/* ══════════════════════════════════════ WHY CHOOSE NITROSTACK SDK ══════════════════════════════════════ */}
                <section className="w-full py-12 lg:py-16 bg-black" id="why-use">
                    <div className="container mx-auto px-4">
                        <div className="flex flex-col items-center text-center gap-6 mb-10">
                            <Badge variant="outline" className="bg-white/5 text-white border-white/10 px-4 py-1 rounded-full text-sm font-bold font-poppins">
                                Why NitroStack SDK
                            </Badge>
                            <h2 className="text-balance text-3xl font-bold leading-[0.95] sm:text-4xl md:text-5xl font-poppins text-white">
                                Why Developers Pick NitroStack
                            </h2>
                            <p className="mt-5 max-w-xl text-sm text-muted-foreground font-poppins">
                                The patterns you already know, the production features you shouldn't have to build, and the DX you deserve.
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

                {/* ══════════════════════════════════════ STEPS TO USE NITROSTACK SDK ══════════════════════════════════════ */}
                <section className="w-full bg-black border-t border-white/5" id="steps">
                    <div className="max-w-7xl mx-auto py-12 px-4 md:px-8 lg:px-10">
                        <div className="flex flex-col items-center text-center gap-6 mb-6">
                            <Badge variant="outline" className="bg-white/5 text-white border-white/10 px-4 py-1 rounded-full text-sm font-bold font-poppins">
                                Getting Started
                            </Badge>
                            <h2 className="text-balance text-3xl font-bold leading-[0.95] sm:text-4xl md:text-5xl font-poppins text-white">
                                From npx init to Production
                            </h2>
                            <p className="mt-5 max-w-xl text-sm text-muted-foreground font-poppins">
                                Every step is real. No hand-waving, no "exercise for the reader."
                            </p>
                        </div>
                    </div>
                    <Timeline data={timelineData} />
                </section>

                {/* ══════════════════════════════════════ JOIN US (Community) + FINAL CTA ══════════════════════════════════════ */}
                <Community
                    title="Built by developers, for developers"
                    description="Join the community building MCP servers with NitroStack. Early access, shared patterns, and a roadmap shaped by real usage."
                />
                <div className="w-full flex min-h-[50vh] items-center justify-center p-4">
                    <CallToAction
                        title="Your next MCP server starts here."
                        description="Open source. TypeScript-first. Ready when you are."
                        buttons={[
                            { text: "View Docs", href: "https://docs.nitrostack.ai", variant: "outline" },
                            { text: "Get Started", href: "https://docs.nitrostack.ai", variant: "default" },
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
