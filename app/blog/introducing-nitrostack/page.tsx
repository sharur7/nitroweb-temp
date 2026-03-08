'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ArrowRight, Wrench, Box, Cloud, MessageSquare } from 'lucide-react';
import Link from 'next/link';

const SIGNAL_BLUE = '#187CF4';

function SectionHeading({ children }: { children: React.ReactNode }) {
    return (
        <h2
            className="text-3xl md:text-4xl font-bold mt-20 mb-6 font-poppins"
            style={{
                background: 'linear-gradient(to bottom, #ffffff, rgba(255, 255, 255, 0.75))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
            }}
        >
            {children}
        </h2>
    );
}

function SubHeading({ children }: { children: React.ReactNode }) {
    return (
        <h3 className="text-xl md:text-2xl font-semibold text-white/90 mt-12 mb-4 font-poppins">
            {children}
        </h3>
    );
}

function Paragraph({ children }: { children: React.ReactNode }) {
    return <p className="text-base md:text-lg leading-relaxed text-white/60 mb-6">{children}</p>;
}

function ProductCard({
    icon,
    name,
    tagline,
    description,
    href,
}: {
    icon: React.ReactNode;
    name: string;
    tagline: string;
    description: string;
    href: string;
}) {
    return (
        <Link href={href} className="group block">
            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 md:p-8 hover:border-white/[0.12] hover:bg-white/[0.04] transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                    <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center"
                        style={{ background: `${SIGNAL_BLUE}15` }}
                    >
                        {icon}
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold text-white font-poppins">{name}</h4>
                        <p className="text-sm text-white/40">{tagline}</p>
                    </div>
                </div>
                <p className="text-white/50 text-sm leading-relaxed">{description}</p>
                <div className="mt-4 flex items-center gap-1.5 text-sm font-medium" style={{ color: SIGNAL_BLUE }}>
                    <span>Learn more</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
            </div>
        </Link>
    );
}

function ArchitectureDiagram() {
    return (
        <div className="my-12 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 md:p-10 overflow-x-auto">
            <p className="text-xs text-white/30 uppercase tracking-widest mb-6 font-medium">
                How It All Fits Together
            </p>
            <div className="min-w-[600px]">
                {/* Top row: Developer tools */}
                <div className="flex items-center justify-center gap-4 mb-6">
                    <div className="flex-1 rounded-xl border border-white/[0.08] bg-white/[0.03] p-4 text-center">
                        <div className="text-sm font-semibold text-white/80 mb-1">NitroStack SDK</div>
                        <div className="text-xs text-white/40">Build MCP Servers</div>
                    </div>
                    <div className="text-white/20">
                        <ArrowRight className="w-5 h-5" />
                    </div>
                    <div className="flex-1 rounded-xl border border-white/[0.08] bg-white/[0.03] p-4 text-center">
                        <div className="text-sm font-semibold text-white/80 mb-1">NitroStudio</div>
                        <div className="text-xs text-white/40">Test & Debug</div>
                    </div>
                    <div className="text-white/20">
                        <ArrowRight className="w-5 h-5" />
                    </div>
                    <div className="flex-1 rounded-xl border border-white/[0.08] bg-white/[0.03] p-4 text-center">
                        <div className="text-sm font-semibold text-white/80 mb-1">NitroCloud</div>
                        <div className="text-xs text-white/40">Deploy & Scale</div>
                    </div>
                </div>

                {/* Connection line */}
                <div className="flex justify-center mb-6">
                    <div className="w-px h-8 bg-gradient-to-b from-white/10 to-white/5" />
                </div>

                {/* Bottom: End-user facing */}
                <div className="flex justify-center">
                    <div className="w-2/3 rounded-xl border border-white/[0.08] bg-white/[0.03] p-4 text-center" style={{ borderColor: `${SIGNAL_BLUE}30` }}>
                        <div className="text-sm font-semibold text-white/80 mb-1">NitroChat</div>
                        <div className="text-xs text-white/40">
                            End-user AI chat interface — connects to your deployed MCP servers
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function MCPFlowDiagram() {
    return (
        <div className="my-12 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 md:p-10 overflow-x-auto">
            <p className="text-xs text-white/30 uppercase tracking-widest mb-6 font-medium">
                From Idea to Production
            </p>
            <div className="min-w-[500px] flex items-center justify-between gap-3">
                {[
                    { step: '1', label: 'Scaffold', desc: 'nitrostack init' },
                    { step: '2', label: 'Build', desc: 'Decorators & Modules' },
                    { step: '3', label: 'Test', desc: 'NitroStudio' },
                    { step: '4', label: 'Deploy', desc: 'NitroCloud' },
                    { step: '5', label: 'Ship', desc: 'NitroChat' },
                ].map((item, i, arr) => (
                    <React.Fragment key={item.step}>
                        <div className="flex-1 text-center">
                            <div
                                className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2 text-sm font-bold text-white"
                                style={{ background: `linear-gradient(135deg, ${SIGNAL_BLUE}, #4BA3F5)` }}
                            >
                                {item.step}
                            </div>
                            <div className="text-sm font-semibold text-white/80">{item.label}</div>
                            <div className="text-xs text-white/40 mt-0.5">{item.desc}</div>
                        </div>
                        {i < arr.length - 1 && (
                            <div className="text-white/15 flex-none">
                                <ArrowRight className="w-4 h-4" />
                            </div>
                        )}
                    </React.Fragment>
                ))}
            </div>
        </div>
    );
}

export default function IntroducingNitroStackBlog() {
    return (
        <div className="bg-black text-white selection:bg-signal-blue selection:text-white min-h-screen">
            <Navbar />

            <main className="pt-32 pb-24">
                <article className="container mx-auto px-4 max-w-3xl">
                    {/* ─── HEADER ─── */}
                    <div className="mb-16">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="text-sm text-white/40 font-medium">Mar 7, 2026</span>
                            <span className="text-white/20">·</span>
                            <span
                                className="text-xs font-semibold px-3 py-1 rounded-full"
                                style={{ background: `${SIGNAL_BLUE}20`, color: SIGNAL_BLUE }}
                            >
                                Announcement
                            </span>
                        </div>

                        <h1
                            className="text-4xl md:text-6xl font-bold leading-[1.1] mb-8 font-poppins"
                            style={{
                                background: 'linear-gradient(to bottom, #ffffff, #ffffff, rgba(255, 255, 255, 0.6))',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                                letterSpacing: '-0.04em',
                            }}
                        >
                            Introducing NitroStack
                        </h1>

                        <p className="text-xl md:text-2xl text-white/50 leading-relaxed font-light">
                            The complete platform for building, testing, deploying, and shipping production-ready MCP servers — from first line of code to end-user experience.
                        </p>
                    </div>

                    {/* ─── OPENING ─── */}
                    <Paragraph>
                        Today, we're publicly launching NitroStack — an end-to-end platform purpose-built for the Model Context Protocol. NitroStack gives developers everything they need to build MCP servers that are secure, scalable, and ready for real users: a batteries-included TypeScript SDK, a visual development environment, a serverless hosting platform, and a white-label AI chat client.
                    </Paragraph>

                    <Paragraph>
                        Our goal is simple: make it radically easier to go from an idea to a production MCP deployment that real people and AI agents can use.
                    </Paragraph>

                    {/* ─── THE PROBLEM ─── */}
                    <SectionHeading>Why We Built This</SectionHeading>

                    <Paragraph>
                        The Model Context Protocol is one of the most promising standards to emerge in the AI ecosystem. It defines a universal way for AI assistants to connect with external tools, data sources, and services — replacing fragile, one-off integrations with a single, composable protocol.
                    </Paragraph>

                    <Paragraph>
                        But building a production MCP server today is harder than it should be. Developers face a long list of challenges: wiring up authentication, managing transports, handling long-running operations, writing test harnesses, containerizing for deployment, and building a frontend for end users to interact with. Each of these typically requires stitching together separate tools and libraries, with no cohesive workflow connecting them.
                    </Paragraph>

                    <Paragraph>
                        NitroStack addresses this by providing a unified platform across the entire lifecycle — from scaffolding your first tool to shipping a branded AI chat experience to your customers.
                    </Paragraph>

                    {/* ─── THE PLATFORM ─── */}
                    <SectionHeading>The NitroStack Platform</SectionHeading>

                    <Paragraph>
                        NitroStack consists of four products, each designed to handle a distinct stage of the MCP development lifecycle. They work seamlessly together, but each can also be used independently.
                    </Paragraph>

                    <ArchitectureDiagram />

                    {/* ─── SDK ─── */}
                    <SubHeading>NitroStack SDK — Build</SubHeading>

                    <Paragraph>
                        The SDK is a batteries-included TypeScript framework for building MCP servers. Inspired by the best patterns from modern backend frameworks, it uses a declarative, decorator-based programming model that lets you define tools, resources, and prompts with minimal boilerplate.
                    </Paragraph>

                    <Paragraph>
                        Out of the box, the SDK provides enterprise-grade authentication (JWT, OAuth 2.1 with PKCE, and API keys), a full request pipeline with guards, pipes, interceptors, and middleware, built-in caching and rate limiting, a hierarchical module system for organizing code, and a CLI for scaffolding projects and generating components.
                    </Paragraph>

                    <Paragraph>
                        One capability we're particularly excited about is <strong className="text-white/80">MCP Tasks</strong> — support for long-running, asynchronous operations inside any tool. Tasks return immediately with a task ID and continue executing in the background, streaming progress updates to the client, supporting cooperative cancellation, and even requesting human input mid-flight. This unlocks workflows that were previously impossible within the synchronous request-response model.
                    </Paragraph>

                    <Paragraph>
                        The SDK also includes a <strong className="text-white/80">Widget system</strong> that lets you link any tool to a React component for rich UI rendering — turning raw JSON responses into interactive, visual experiences.
                    </Paragraph>

                    {/* ─── STUDIO ─── */}
                    <SubHeading>NitroStudio — Test & Debug</SubHeading>

                    <Paragraph>
                        NitroStudio is a professional development environment purpose-built for MCP. It's the fastest way to test, debug, and understand what your MCP server is actually doing — without writing a single line of test code.
                    </Paragraph>

                    <Paragraph>
                        At its core is a full AI chat interface that can call your MCP tools in real time, combined with an MCP Inspector that lets you browse every tool, resource, prompt, and task your server exposes. The <strong className="text-white/80">Operations Canvas</strong> visualizes the complete reasoning flow of the AI — every prompt, tool call, and result rendered as an interactive node graph — so you can see exactly how the model decided to use your tools.
                    </Paragraph>

                    <Paragraph>
                        Studio also includes a structured <strong className="text-white/80">Test Case</strong> system for defining scenarios, expected tool calls, and argument validations. You can run tests individually or all at once, and track results across runs. Need tests fast? An AI-powered generator can auto-create scenario sets from your tool schemas.
                    </Paragraph>

                    <Paragraph>
                        Other highlights include multi-project support (connect to multiple MCP servers simultaneously), full voice interaction with support for seven languages, a widget gallery for previewing custom UIs, real-time log streaming, and health monitoring. Studio ships as a desktop app for macOS, with Windows and Linux support coming soon.
                    </Paragraph>

                    <Paragraph>
                        We also recently added <strong className="text-white/80">Generate MCP App</strong> — a feature that lets you point Studio at any Swagger/OpenAPI URL or Postman Collection and automatically generate a fully scaffolded NitroStack MCP project. Combined with a <strong className="text-white/80">Marketplace</strong> of pre-built MCP server integrations for popular products like GitHub, Figma, Linear, Jira, and more, it's never been faster to get connected.
                    </Paragraph>

                    {/* ─── CLOUD ─── */}
                    <SubHeading>NitroCloud — Deploy & Scale</SubHeading>

                    <Paragraph>
                        NitroCloud is a serverless hosting platform designed specifically for MCP workloads. It handles the entire deployment pipeline: install dependencies, build, containerize, push to a registry, deploy to Kubernetes, provision SSL certificates, and route traffic — all from a single command or a click in the dashboard.
                    </Paragraph>

                    <Paragraph>
                        Under the hood, NitroCloud runs on a combination of GCP Cloud Run (for the platform itself) and AWS EKS with Knative (for user workloads), with a Rust-based Pingora gateway handling rate limiting, API key validation, usage tracking, and response caching at the edge.
                    </Paragraph>

                    <Paragraph>
                        Projects scale to zero when idle and auto-scale up to meet demand, so you only pay for what you use. The platform supports custom domains with automatic HTTPS, GitHub-based deployments with optional auto-deploy on push, environment variable management with encryption at rest, full deployment history with instant rollback, and real-time monitoring with resource metrics, application logs, and health checks.
                    </Paragraph>

                    <Paragraph>
                        NitroCloud also includes built-in <strong className="text-white/80">team collaboration</strong> — organizations with role-based access control (Owner, Admin, Member, Viewer), team invitations, and project-level permissions. Billing is handled through Stripe with Free, Pro, and Pro+ tiers.
                    </Paragraph>

                    {/* ─── CHAT ─── */}
                    <SubHeading>NitroChat — Ship</SubHeading>

                    <Paragraph>
                        NitroChat solves the "last mile" problem for MCP servers. It's a production-ready, white-label AI chatbot client that connects to any MCP server via HTTP/SSE and gives your end users a beautiful, branded chat experience — without you having to build a frontend from scratch.
                    </Paragraph>

                    <Paragraph>
                        The interface supports multi-provider AI (OpenAI and Gemini today, with more coming), automatic tool execution and visualization, markdown rendering with syntax highlighting, and a comprehensive theming system with 11 customizable colors, custom logos, and injectable CSS. It's mobile-first, responsive, and optimized for production use with security headers, rate limiting, input sanitization, and CORS configuration.
                    </Paragraph>

                    <Paragraph>
                        NitroChat can be deployed standalone, via Docker, or as a fully managed service through NitroCloud — where you configure branding, connect your MCP server, and deploy with one click.
                    </Paragraph>

                    {/* ─── WORKFLOW ─── */}
                    <SectionHeading>The Developer Workflow</SectionHeading>

                    <Paragraph>
                        Here's what the full NitroStack workflow looks like in practice:
                    </Paragraph>

                    <MCPFlowDiagram />

                    <Paragraph>
                        Scaffold a new project with the CLI. Define your tools, resources, and prompts using TypeScript decorators. Test everything visually in NitroStudio — chat with your tools, inspect the reasoning flow, run structured test cases. When you're ready, deploy to NitroCloud with a single command. Then configure a NitroChat instance to give your users a polished AI chat experience connected to your live MCP server.
                    </Paragraph>

                    <Paragraph>
                        Each step feeds naturally into the next. No context switching between unrelated tools. No glue code. No infrastructure yak-shaving.
                    </Paragraph>

                    {/* ─── GETTING STARTED ─── */}
                    <SectionHeading>Getting Started</SectionHeading>

                    <Paragraph>
                        NitroStack is available today. Here's how to start:
                    </Paragraph>

                    <ul className="space-y-4 mb-8 text-white/60 text-base md:text-lg">
                        <li className="flex items-start gap-3">
                            <span className="flex-none mt-1.5 w-1.5 h-1.5 rounded-full" style={{ background: SIGNAL_BLUE }} />
                            <span>
                                <strong className="text-white/80">Explore the SDK</strong> — Visit{' '}
                                <a
                                    href="https://docs.nitrostack.ai"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="underline underline-offset-2 hover:text-white transition-colors"
                                    style={{ color: SIGNAL_BLUE }}
                                >
                                    docs.nitrostack.ai
                                </a>{' '}
                                to read the guides, browse the API reference, and scaffold your first project.
                            </span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="flex-none mt-1.5 w-1.5 h-1.5 rounded-full" style={{ background: SIGNAL_BLUE }} />
                            <span>
                                <strong className="text-white/80">Download NitroStudio</strong> — Available now for macOS. Get the desktop app and start testing MCP servers visually.
                            </span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="flex-none mt-1.5 w-1.5 h-1.5 rounded-full" style={{ background: SIGNAL_BLUE }} />
                            <span>
                                <strong className="text-white/80">Deploy on NitroCloud</strong> — Sign up at{' '}
                                <a
                                    href="https://cloud.nitrostack.ai/auth/login"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="underline underline-offset-2 hover:text-white transition-colors"
                                    style={{ color: SIGNAL_BLUE }}
                                >
                                    cloud.nitrostack.ai
                                </a>{' '}
                                to deploy your MCP servers with serverless hosting.
                            </span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="flex-none mt-1.5 w-1.5 h-1.5 rounded-full" style={{ background: SIGNAL_BLUE }} />
                            <span>
                                <strong className="text-white/80">Star us on GitHub</strong> — Follow our progress and contribute at{' '}
                                <a
                                    href="https://github.com/nitrocloudofficial/nitrostack"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="underline underline-offset-2 hover:text-white transition-colors"
                                    style={{ color: SIGNAL_BLUE }}
                                >
                                    github.com/nitrocloudofficial/nitrostack
                                </a>
                                .
                            </span>
                        </li>
                    </ul>

                    {/* ─── PRODUCT CARDS ─── */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-12">
                        <ProductCard
                            icon={<Wrench className="w-5 h-5" style={{ color: SIGNAL_BLUE }} />}
                            name="NitroStack SDK"
                            tagline="TypeScript framework for MCP"
                            description="Declarative decorators, enterprise auth, async tasks, widgets, and a full request pipeline. Everything you need to build production MCP servers."
                            href="/sdk"
                        />
                        <ProductCard
                            icon={<Box className="w-5 h-5" style={{ color: SIGNAL_BLUE }} />}
                            name="NitroStudio"
                            tagline="Visual MCP development environment"
                            description="AI chat, MCP inspector, operations canvas, structured test cases, voice mode, and a marketplace of pre-built integrations."
                            href="/studio"
                        />
                        <ProductCard
                            icon={<Cloud className="w-5 h-5" style={{ color: SIGNAL_BLUE }} />}
                            name="NitroCloud"
                            tagline="Serverless MCP hosting"
                            description="One-click deployment, auto-scaling, custom domains, team collaboration, monitoring, and a Rust-based edge gateway."
                            href="/cloud"
                        />
                        <ProductCard
                            icon={<MessageSquare className="w-5 h-5" style={{ color: SIGNAL_BLUE }} />}
                            name="NitroChat"
                            tagline="White-label AI chat client"
                            description="Production-ready chat interface for your MCP servers. Full branding, multi-provider AI, mobile-first design, and managed deployment."
                            href="/nitrochat"
                        />
                    </div>

                    {/* ─── CLOSING ─── */}
                    <SectionHeading>Building the MCP Ecosystem Together</SectionHeading>

                    <Paragraph>
                        We believe the Model Context Protocol will fundamentally change how AI systems interact with the world. But protocols only matter when they're easy to build on. That's what NitroStack is for — removing the friction between having an idea for an AI-powered tool and putting it in front of real users.
                    </Paragraph>

                    <Paragraph>
                        This is just the beginning. We're actively working on expanding platform support, adding more AI providers, deepening cloud integrations, and growing the marketplace of pre-built MCP servers. We're building NitroStack as an open ecosystem, and we'd love for you to be part of it.
                    </Paragraph>

                    <Paragraph>
                        Whether you're an AI tool developer, an enterprise looking to expose internal systems to AI agents, or a startup building the next generation of intelligent applications — we invite you to build the future of context-aware AI with us.
                    </Paragraph>

                    {/* ─── CTA ─── */}
                    <div className="mt-16 pt-12 border-t border-white/[0.06]">
                        <div className="flex flex-wrap gap-4">
                            <a
                                href="https://docs.nitrostack.ai"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white transition-all hover:opacity-90"
                                style={{ background: SIGNAL_BLUE }}
                            >
                                Read the Docs
                                <ArrowRight className="w-4 h-4" />
                            </a>
                            <a
                                href="https://github.com/nitrocloudofficial/nitrostack"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white/70 border border-white/10 hover:bg-white/5 hover:text-white transition-all"
                            >
                                View on GitHub
                                <ArrowRight className="w-4 h-4" />
                            </a>
                            <a
                                href="https://cloud.nitrostack.ai/auth/login"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white/70 border border-white/10 hover:bg-white/5 hover:text-white transition-all"
                            >
                                Sign Up for NitroCloud
                                <ArrowRight className="w-4 h-4" />
                            </a>
                        </div>
                    </div>
                </article>
            </main>

            <Footer />
            <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-50 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        </div>
    );
}
