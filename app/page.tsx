'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight, Code2, Zap, Shield, Palette, Rocket, Terminal, Layers,
  Package, Gauge, CheckCircle2, Sparkles, Brain, Cpu, Activity,
  Network, GitBranch, Server, Cloud, MessageSquare, AlertTriangle,
  Construction, TestTube, Globe, Database, Lock, Settings, MessageCircle, Workflow
} from 'lucide-react';
// ... (rest of imports)

// ... (existing code)

function UseCaseCard({ icon, title, description, delay }: { icon: React.ReactNode; title: string; description: string; delay?: string }) {
  return (
    <div
      className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-500 hover:-translate-y-2 overflow-hidden"
      style={{ animationDelay: delay }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative z-10">
        <div className="w-14 h-14 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-primary/50 group-hover:bg-primary/10 transition-all duration-500">
          {icon}
        </div>
        <h3 className="text-xl font-bold mb-3 text-white group-hover:text-primary transition-colors">{title}</h3>
        <p className="text-gray-400 group-hover:text-gray-300 transition-colors leading-relaxed">
          {description}
        </p>
      </div>
      <div className="absolute -bottom-2 -right-2 w-24 h-24 bg-primary/20 rounded-full blur-2xl group-hover:bg-primary/40 transition-all duration-500 opacity-0 group-hover:opacity-100" />
    </div>
  );
}

import { useEffect, useState } from 'react';

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [particles, setParticles] = useState<Array<{ left: number; top: number; delay: number; duration: number }>>([]);
  const [isStudioModalOpen, setIsStudioModalOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    // ... existing particle logic
    setParticles(
      Array.from({ length: 30 }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 5,
        duration: 3 + Math.random() * 4,
      }))
    );
  }, []);

  return (
    <div className="min-h-screen bg-background relative overflow-hidden font-sans">
      {/* Studio Launch Modal */}
      {isStudioModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsStudioModalOpen(false)}
          />
          <div className="relative bg-[#1e1e1e] border border-white/10 rounded-2xl p-8 max-w-lg w-full shadow-2xl animate-fade-in-up">
            <button
              onClick={() => setIsStudioModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            >
              ✕
            </button>

            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-purple-500/20 rounded-xl">
                <Terminal className="w-8 h-8 text-purple-400" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">Setup NitroStudio</h3>
                <p className="text-gray-400">Run locally on your machine</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-300">1. Install CLI globally</p>
                <div className="bg-black/50 rounded-lg p-3 font-mono text-sm text-purple-300 flex items-center justify-between group">
                  <span>npm i nitrostack -g</span>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-300">2. Initialize project</p>
                <div className="bg-black/50 rounded-lg p-3 font-mono text-sm text-blue-300">
                  nitrostack init
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-300">3. Start development server</p>
                <div className="bg-black/50 rounded-lg p-3 font-mono text-sm text-green-300">
                  npm run dev
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <a
                  href="http://localhost:3000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-purple-500/25"
                >
                  Launch Studio <ArrowRight className="w-5 h-5" />
                </a>
                <p className="text-center text-xs text-gray-500 mt-3">
                  Make sure your local server is running on port 3000
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Animated Background Grid */}

      <div className="fixed inset-0 -z-10 opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
      </div>

      {/* Animated Particles */}
      {mounted && (
        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
          {particles.map((particle, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-primary/30 rounded-full animate-pulse"
              style={{
                left: `${particle.left}%`,
                top: `${particle.top}%`,
                animationDelay: `${particle.delay}s`,
                animationDuration: `${particle.duration}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Header */}
      <header className="border-b border-border sticky top-0 z-50 bg-background/80 backdrop-blur-md">
        <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity group">
            <div className="relative">
              <Image
                src="/assets/nitrocloud.png"
                alt="NitroStack"
                width={40}
                height={40}
                className="rounded-lg group-hover:scale-110 transition-transform"
              />
              <div className="absolute -inset-1 nitrocloud-gradient opacity-0 group-hover:opacity-20 rounded-lg blur transition-opacity" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight">
                Nitro<span className="nitrocloud-text-gradient">Stack</span>
              </span>
              <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">The Full Stack MCP Platform</span>
            </div>
          </Link>
          <div className="hidden md:flex items-center space-x-8">
            <NavLink href="#solutions">Solutions</NavLink>
            <NavLink href="https://docs.nitrostack.ai" external>Docs</NavLink>
            <NavLink href="https://docs.nitrostack.ai/templates/starter" external>Templates</NavLink>
            <NavLink href="https://github.com/abhishekpanditofficial/nitrostack" external>GitHub</NavLink>
          </div>
          <div className="flex items-center space-x-4">
            <a
              href="https://docs.nitrostack.ai"
              className="px-4 py-2 nitrocloud-gradient text-white font-semibold rounded-lg hover:opacity-90 transition-opacity border-0 relative overflow-hidden group shadow-lg shadow-primary/20"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="relative z-10">Get Started</span>
              <div className="absolute inset-0 nitrocloud-gradient opacity-0 group-hover:opacity-100 blur-xl transition-opacity" />
            </a>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-float delay-500" />
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/50 border border-border mb-8 animate-fade-in-up">
            <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-sm font-medium text-muted-foreground">v1.0 is now live</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 animate-fade-in-up delay-100">
            Supercharge Your <br />
            <span className="nitrocloud-text-gradient">MCP Development</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-10 animate-fade-in-up delay-200 leading-relaxed">
            The only full-stack platform to build, test, deploy, and serve
            <span className="text-foreground font-semibold"> Model Context Protocol</span> applications.
            <br className="hidden md:block" /> From local SDK to global production in minutes.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in-up delay-300">
            <a
              href="https://docs.nitrostack.ai"
              className="px-8 py-4 nitrocloud-gradient text-white font-bold rounded-xl hover:opacity-90 transition-all flex items-center gap-2 text-lg shadow-lg hover:shadow-primary/25 hover:-translate-y-1"
              target="_blank"
              rel="noopener noreferrer"
            >
              Start Building <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="https://docs.nitrostack.ai/templates/starter"
              className="px-8 py-4 bg-background border border-border text-foreground font-bold rounded-xl hover:bg-secondary/50 transition-all text-lg flex items-center gap-2 hover:-translate-y-1"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Code2 className="w-5 h-5" /> View Templates
            </a>
          </div>

          {/* Pipeline Visual */}
          <div className="max-w-5xl mx-auto bg-background/50 backdrop-blur-sm border border-border rounded-2xl p-8 md:p-12 shadow-2xl animate-fade-in-up delay-500 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent animate-shine pointer-events-none" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 relative">
              <PipelineStep
                icon={<Package className="w-8 h-8" />}
                label="Build"
                sub="NitroStack SDK"
                delay="0ms"
              />
              <PipelineStep
                icon={<Terminal className="w-8 h-8" />}
                label="Test"
                sub="NitroStudio"
                delay="150ms"
              />
              <PipelineStep
                icon={<Cloud className="w-8 h-8" />}
                label="Deploy"
                sub="NitroCloud"
                delay="300ms"
              />
              <PipelineStep
                icon={<MessageSquare className="w-8 h-8" />}
                label="Serve"
                sub="NitroChat"
                delay="450ms"
              />

              {/* Connecting Lines (Desktop) */}
              <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-border to-transparent -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* What is MCP Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              The <span className="text-purple-500">Missing Link</span> for AI
            </h2>
            <p className="text-xl text-muted-foreground">
              LLMs are brilliant but isolated. <span className="text-white font-semibold">MCP</span> gives them the hands to interact with your data, tools, and the real world.
            </p>
          </div>

          <div className="max-w-5xl mx-auto bg-black/40 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-12 relative overflow-hidden animate-fade-in-up delay-200">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-blue-500/10 blur-3xl" />

            <div className="relative z-10 grid md:grid-cols-3 items-center gap-8 md:gap-0">
              {/* Left: LLM */}
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20 animate-float">
                  <Brain className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">The Intelligence</h3>
                <p className="text-sm text-gray-400">Claude, ChatGPT, etc.</p>
              </div>

              {/* Middle: Connection & CTA */}
              <div className="flex flex-col items-center justify-center space-y-6 relative">
                {/* Animated Connection Lines (Desktop) */}
                <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-24 hidden md:block pointer-events-none overflow-visible">
                  <path
                    d="M -100,50 L 500,50"
                    stroke="url(#gradient-line)"
                    strokeWidth="4"
                    strokeDasharray="10 10"
                    className="animate-dash"
                    fill="none"
                  />
                  <defs>
                    <linearGradient id="gradient-line" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="transparent" />
                      <stop offset="20%" stopColor="#8b5cf6" />
                      <stop offset="80%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="transparent" />
                    </linearGradient>
                  </defs>
                </svg>

                <div className="bg-[#1e1e1e] border border-white/20 rounded-full px-6 py-2 z-20 shadow-xl">
                  <span className="text-xs font-mono text-purple-400">Model Context Protocol</span>
                </div>

                <div className="z-20 transform transition-transform hover:scale-105">
                  <a
                    href="https://nitrochat-nitro-chat-5-693a4a06.default.nitrocloud.ai/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex items-center gap-3 bg-white text-black px-6 py-3 rounded-xl font-bold shadow-xl shadow-white/10 overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <Sparkles className="w-5 h-5 text-purple-600 animate-pulse" />
                    <span>Try FlyTicket.ai</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
                <p className="text-xs text-purple-300 animate-pulse">See a Full-Stack MCP App</p>
              </div>

              {/* Right: The App */}
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-24 h-24 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/20 animate-float delay-500">
                  <Database className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">The Capability</h3>
                <p className="text-sm text-gray-400">Ticket Booking, Live Data, Actions</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pain Points Section */}
      <section className="container mx-auto px-4 py-24 relative">
        <div className="text-center mb-20 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">The Current State of MCP</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Building production-ready MCP applications is fragmented and complex.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 px-4 md:px-8">
          <PainPointCard
            icon={<Construction className="w-8 h-8 text-orange-500" />}
            title="Building"
            problem="Fragmented & Manual"
            description="Manual setup, no framework, complex widget integration. Developers waste time on boilerplate instead of logic."
            delay="0ms"
          />
          <PainPointCard
            icon={<AlertTriangle className="w-8 h-8 text-red-500" />}
            title="Testing"
            problem="Limited Visibility"
            description="No functional testing for widgets. Hard to test SSE & tools inside LLM clients without deploying."
            delay="100ms"
          />
          <PainPointCard
            icon={<Server className="w-8 h-8 text-yellow-500" />}
            title="Deployment"
            problem="Operational Overhead"
            description="Manual scaling, CI/CD, monitoring setup required. Production builds for widgets are complex."
            delay="200ms"
          />
          <PainPointCard
            icon={<Globe className="w-8 h-8 text-blue-500" />}
            title="Serving"
            problem="Distribution Gap"
            description="No web-based SSE client. Difficult to share your MCP server with non-technical users."
            delay="300ms"
          />
        </div>
      </section>

      {/* Solutions Section - The NitroStack Suite */}
      <section id="solutions" className="container mx-auto px-4 py-24 relative">
        <div className="text-center mb-20 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary rounded-full text-xs font-medium mb-4">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            The Solution
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Enter <span className="nitrocloud-text-gradient">NitroStack</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A unified platform that owns the entire pipeline from code to user.
          </p>
        </div>

        <div className="space-y-32">
          {/* Solution 1: SDK */}
          <SolutionBlock
            title="NitroStack SDK"
            subtitle="The Framework"
            description="Build scalable, production-ready MCP servers with a modular, decorator-based architecture."
            icon={<Package className="w-12 h-12 text-primary" />}
            features={[
              "Decorator-based (@Tool, @Widget)",
              "Built-in Auth (JWT, OAuth 2.1)",
              "Type-safe Zod schemas",
              "Next.js Widget integration"
            ]}
            ctaText="Explore Docs"
            ctaLink="https://docs.nitrostack.ai"
            secondaryCtaText="Checkout Templates"
            secondaryCtaLink="https://docs.nitrostack.ai/templates/starter"
            align="left"
          >
            <div className="w-full h-full p-6 text-left font-mono text-xs overflow-hidden bg-[#1e1e1e] text-gray-300 shadow-inner">
              <div className="flex gap-1.5 mb-4">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
              </div>
              <pre className="opacity-90">
                <span className="text-purple-400">@Tool</span>({'{'} name: <span className="text-green-400">'analyze'</span> {'}'})<br />
                <span className="text-purple-400">@Widget</span>(<span className="text-green-400">'dashboard'</span>)<br />
                <span className="text-purple-400">@UseGuards</span>(AuthGuard)<br />
                <span className="text-blue-400">async</span> <span className="text-yellow-400">analyze</span>(input: Input) {'{'}<br />
                &nbsp;&nbsp;<span className="text-purple-400">return</span> <span className="text-blue-400">await</span> <span className="text-blue-400">this</span>.service.run(input);<br />
                {'}'}
              </pre>
            </div>
          </SolutionBlock>

          {/* Solution 2: Studio */}
          <SolutionBlock
            title="NitroStudio"
            subtitle="The Workbench"
            description="A dedicated environment for building and testing MCP tools and widgets in the browser."
            icon={<Terminal className="w-12 h-12 text-purple-500" />}
            features={[
              "Browser-based widget preview",
              "Built-in MCP Client",
              "Test tools & widgets together",
              "Integrated Auth testing"
            ]}
            ctaText="Launch Studio"
            ctaLink="#"
            onCtaClick={(e: any) => {
              e.preventDefault();
              setIsStudioModalOpen(true);
            }}
            align="right"
          >
            {/* Mock Studio UI */}
            <div className="w-full h-full bg-[#1e1e1e] flex flex-col text-xs shadow-inner">
              <div className="border-b border-white/10 p-2 flex items-center justify-between bg-white/5">
                <div className="flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-500" />
                  <div className="w-2 h-2 rounded-full bg-yellow-500" />
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                </div>
                <div className="text-gray-400">NitroStudio</div>
              </div>
              <div className="flex flex-1 overflow-hidden">
                <div className="w-1/4 border-r border-white/10 p-2 space-y-2 bg-white/5">
                  <div className="h-2 w-16 bg-white/10 rounded" />
                  <div className="h-2 w-12 bg-white/10 rounded" />
                  <div className="h-2 w-20 bg-white/10 rounded" />
                </div>
                <div className="flex-1 p-3 space-y-3">
                  <div className="flex gap-2">
                    <div className="bg-purple-500/20 text-purple-400 px-2 py-1 rounded">GET /tools</div>
                    <div className="bg-green-500/20 text-green-400 px-2 py-1 rounded">200 OK</div>
                  </div>
                  <div className="bg-black/30 rounded p-2 font-mono text-gray-400">
                    {'{'} "tools": ["weather", "calc"] {'}'}
                  </div>
                  <div className="h-20 bg-blue-500/10 border border-blue-500/20 rounded flex items-center justify-center text-blue-400">
                    Widget Preview Area
                  </div>
                </div>
              </div>
            </div>
          </SolutionBlock>

          {/* Solution 3: Cloud */}
          <SolutionBlock
            title="NitroCloud"
            subtitle="The Platform"
            description="One-click deployment from GitHub with auto-scaling, logs, and monitoring."
            icon={<Cloud className="w-12 h-12 text-sky-500" />}
            features={[
              "1-Click GitHub Deployment",
              "Managed Infrastructure",
              "Real-time Logs & Metrics",
              "Custom Domains"
            ]}
            ctaText="Open NitroCloud"
            ctaLink="https://nitrocloud.ai"
            secondaryCtaText="See Demo App"
            secondaryCtaLink="https://pizzaz-693abea0.default.nitrocloud.ai/"
            align="left"
          >
            {/* Mock Cloud Dashboard */}
            <div className="w-full h-full bg-slate-900 flex flex-col text-xs shadow-inner">
              <div className="p-3 border-b border-white/10 flex justify-between items-center">
                <div className="font-bold text-white">Dashboard</div>
                <div className="flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  <span className="text-green-500">Healthy</span>
                </div>
              </div>
              <div className="p-4 grid grid-cols-2 gap-3">
                <div className="bg-white/5 p-3 rounded space-y-1">
                  <div className="text-gray-400">Requests</div>
                  <div className="text-xl font-bold text-white">1.2M</div>
                  <div className="h-1 w-full bg-white/10 rounded overflow-hidden">
                    <div className="h-full w-3/4 bg-blue-500" />
                  </div>
                </div>
                <div className="bg-white/5 p-3 rounded space-y-1">
                  <div className="text-gray-400">Latency</div>
                  <div className="text-xl font-bold text-white">45ms</div>
                  <div className="h-1 w-full bg-white/10 rounded overflow-hidden">
                    <div className="h-full w-1/2 bg-green-500" />
                  </div>
                </div>
                <div className="col-span-2 bg-white/5 p-3 rounded space-y-2">
                  <div className="text-gray-400">Recent Deployments</div>
                  <div className="flex justify-between items-center bg-black/20 p-2 rounded">
                    <div className="flex items-center gap-2">
                      <GitBranch className="w-3 h-3 text-gray-400" />
                      <span className="text-white">main</span>
                    </div>
                    <span className="text-green-400">Success</span>
                  </div>
                </div>
              </div>
            </div>
          </SolutionBlock>

          {/* Solution 4: Chat */}
          <SolutionBlock
            title="NitroChat"
            subtitle="The Client"
            description="A managed, web-based SSE client. Share your AI agents with anyone via a simple link."
            icon={<MessageSquare className="w-12 h-12 text-green-500" />}
            features={[
              "Zero-setup Web Client",
              "Embeddable & Shareable",
              "Auth & Persistence",
              "Mobile Responsive"
            ]}
            ctaText="Try FlyTicket.ai"
            ctaLink="https://nitrochat-nitro-chat-5-693a4a06.default.nitrocloud.ai/"
            ctaImage="https://i.ibb.co/k6BHdZvZ/Untitled-design-2.png"
            secondaryCtaText="Try Pizzaz.ai"
            secondaryCtaLink="https://nitrochat-pizzaz-chat-693ac0af.default.nitrocloud.ai/ty-embed"
            secondaryCtaImage="https://i.ibb.co/hFb2YbDj/Untitled-design-1-2.png"
            align="right"
          >
            {/* Mock Chat UI */}
            <div className="w-full h-full bg-white dark:bg-zinc-900 flex flex-col text-xs border border-border shadow-inner">
              <div className="p-2 border-b border-border flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-500" />
                <div className="font-semibold">NitroChat</div>
              </div>
              <div className="flex-1 p-3 space-y-3 overflow-hidden">
                <div className="flex gap-2">
                  <div className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-700 flex-shrink-0" />
                  <div className="bg-gray-100 dark:bg-gray-800 p-2 rounded-lg rounded-tl-none max-w-[80%]">
                    Hello! How can I help you today?
                  </div>
                </div>
                <div className="flex gap-2 flex-row-reverse">
                  <div className="w-6 h-6 rounded-full bg-blue-500 flex-shrink-0" />
                  <div className="bg-blue-500 text-white p-2 rounded-lg rounded-tr-none max-w-[80%]">
                    Show me the latest stats.
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-700 flex-shrink-0" />
                  <div className="bg-gray-100 dark:bg-gray-800 p-2 rounded-lg rounded-tl-none w-full">
                    <div className="h-20 bg-white dark:bg-black/20 rounded border border-border flex items-center justify-center text-muted-foreground">
                      [Interactive Widget]
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-2 border-t border-border">
                <div className="h-8 bg-gray-100 dark:bg-gray-800 rounded-full w-full" />
              </div>
            </div>
          </SolutionBlock>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="relative py-32 overflow-hidden bg-zinc-950">
        {/* Abstract Background Effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[128px] animate-float opacity-30" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[128px] animate-float delay-1000 opacity-30" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black_40%,transparent_100%)]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20 animate-fade-in-up">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
              Build <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 animate-shine bg-[length:200%_auto]">The Future</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              From autonomous agents to enterprise systems, accelerate your development with NitroStack's comprehensive toolkit.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in-up delay-200">
            <UseCaseCard
              icon={<Brain className="w-8 h-8 text-purple-400" />}
              title="Full-Stack Apps"
              description="Deploy rich, interactive applications that run natively inside LLM contexts like Claude and ChatGPT."
              delay="0ms"
            />
            <UseCaseCard
              icon={<Server className="w-8 h-8 text-blue-400" />}
              title="MCP Servers"
              description="Create robust data connectors and tools that bridge your proprietary systems with modern AI models."
              delay="100ms"
            />
            <UseCaseCard
              icon={<Shield className="w-8 h-8 text-emerald-400" />}
              title="Secure Internal Tools"
              description="Build protected dashboards and workflows accessible only to your organization via NitroChat."
              delay="200ms"
            />
            <UseCaseCard
              icon={<Settings className="w-8 h-8 text-orange-400" />}
              title="Admin & Control Panels"
              description="Develop sophisticated management interfaces to monitor, control, and configure your AI agents."
              delay="300ms"
            />
            <UseCaseCard
              icon={<MessageCircle className="w-8 h-8 text-pink-400" />}
              title="Intelligent Chatbots"
              description="Launch persistent, context-aware assistants with built-in memory and specialized domain knowledge."
              delay="400ms"
            />
            <UseCaseCard
              icon={<Workflow className="w-8 h-8 text-cyan-400" />}
              title="Agentic Workflows"
              description="Compose autonomous multi-step agents that can reason, plan, and execute complex tasks."
              delay="500ms"
            />
          </div>
        </div>
      </section>

      {/* Value Prop / CTA Section */}
      <section className="container mx-auto px-4 py-24 relative">
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-primary/10 via-background to-primary/5 border border-primary/20 rounded-3xl p-12 text-center relative overflow-hidden group hover:border-primary/40 transition-all duration-500">
            <div className="absolute -inset-0.5 nitrocloud-gradient opacity-0 group-hover:opacity-10 rounded-3xl blur-2xl transition-opacity duration-500" />

            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight relative z-10">
              Ready to Build the <span className="nitrocloud-text-gradient">Future</span>?
            </h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto relative z-10">
              Join the revolution. Build, test, deploy, and serve your Gen AI applications with the only full-stack MCP platform.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
              <a
                href="https://docs.nitrostack.ai"
                className="px-8 py-4 nitrocloud-gradient text-white font-bold rounded-xl hover:opacity-90 transition-all flex items-center gap-2 text-lg shadow-lg hover:shadow-xl transform hover:scale-105"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start Building Now <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="https://nitrocloud.ai"
                className="px-8 py-4 bg-background border-2 border-primary/20 text-foreground font-bold rounded-xl hover:border-primary hover:text-primary transition-all text-lg hover:scale-105"
                target="_blank"
                rel="noopener noreferrer"
              >
                Deploy to Cloud
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <Link href="/" className="flex items-center space-x-3 mb-4">
                <Image src="/assets/nitrocloud.png" alt="NitroStack" width={32} height={32} className="rounded-lg" />
                <span className="text-xl font-bold">Nitro<span className="nitrocloud-text-gradient">Stack</span></span>
              </Link>
              <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
                The complete platform for Model Context Protocol.
                Empowering developers to build the next generation of AI applications.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Platform</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">NitroStack SDK</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">NitroStudio</a></li>
                <li><a href="https://nitrocloud.ai" className="hover:text-primary transition-colors">NitroCloud</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">NitroChat</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="https://docs.nitrostack.ai" className="hover:text-primary transition-colors">Documentation</a></li>
                <li><a href="https://docs.nitrostack.ai/templates/starter" className="hover:text-primary transition-colors">Templates</a></li>
                <li><a href="https://github.com/abhishekpanditofficial/nitrostack" className="hover:text-primary transition-colors">GitHub</a></li>
                <li><a href="https://modelcontextprotocol.io" className="hover:text-primary transition-colors">MCP Protocol</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>© 2025 NitroStack. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Helper Components

function NavLink({ href, children, external }: { href: string; children: React.ReactNode; external?: boolean }) {
  const props = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a
      href={href}
      className="text-sm font-medium text-foreground hover:text-primary transition-colors relative group"
      {...props}
    >
      {children}
      <span className="absolute bottom-0 left-0 w-0 h-0.5 nitrocloud-gradient group-hover:w-full transition-all duration-300" />
    </a>
  );
}

function PipelineStep({ icon, label, sub, delay }: { icon: React.ReactNode; label: string; sub: string; delay: string }) {
  return (
    <div className="flex flex-col items-center p-4 bg-secondary/30 rounded-xl border border-border relative group animate-fade-in-up hover:bg-secondary/50 transition-colors" style={{ animationDelay: delay }}>
      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-3 group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <div className="font-bold text-lg">{label}</div>
      <div className="text-xs text-muted-foreground font-mono mt-1">{sub}</div>
      <div className="absolute top-1/2 -right-4 w-8 h-0.5 bg-border hidden md:block last:hidden" />
    </div>
  );
}

function PainPointCard({ icon, title, problem, description, delay }: { icon: React.ReactNode; title: string; problem: string; description: string; delay?: string }) {
  return (
    <div className="bg-background border border-border rounded-xl p-6 hover:border-destructive/30 transition-all hover:shadow-lg group animate-fade-in-up hover:-translate-y-1 duration-300" style={{ animationDelay: delay }}>
      <div className="flex items-center justify-between mb-4">
        <div className="p-2 bg-secondary rounded-lg">{icon}</div>
        <div className="text-xs font-bold text-destructive/80 uppercase tracking-wider border border-destructive/20 px-2 py-1 rounded bg-destructive/5">
          Pain Point
        </div>
      </div>
      <h3 className="text-xl font-bold mb-1">{title}</h3>
      <div className="text-sm font-semibold text-foreground/80 mb-3">{problem}</div>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}

function SolutionBlock({ title, subtitle, description, icon, features, ctaText, ctaLink, ctaImage, secondaryCtaText, secondaryCtaLink, secondaryCtaImage, onCtaClick, align, children }: any) {
  return (
    <div className={`flex flex-col md:flex-row items-center gap-12 ${align === 'right' ? 'md:flex-row-reverse' : ''} animate-fade-in-up`}>
      <div className="flex-1 space-y-6">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-primary/10 rounded-xl shadow-lg shadow-primary/5">{icon}</div>
          <div>
            <h3 className="text-3xl font-bold">{title}</h3>
            <p className="text-primary font-medium">{subtitle}</p>
          </div>
        </div>
        <p className="text-lg text-muted-foreground leading-relaxed">
          {description}
        </p>
        <ul className="space-y-3">
          {features.map((feature: string, i: number) => (
            <li key={i} className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-4 pt-4">
          <a
            href={ctaLink}
            onClick={onCtaClick}
            target={onCtaClick ? undefined : "_blank"}
            rel={onCtaClick ? undefined : "noopener noreferrer"}
            className="px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-all flex items-center gap-2 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5"
          >
            {ctaImage && <img src={ctaImage} alt="" className="w-6 h-6 rounded object-cover" />}
            {ctaText} {!ctaImage && <ArrowRight className="w-4 h-4" />}
          </a>
          {secondaryCtaText && (
            <a
              href={secondaryCtaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-border font-semibold rounded-lg hover:bg-secondary transition-all hover:-translate-y-0.5 flex items-center gap-2"
            >
              {secondaryCtaImage && <img src={secondaryCtaImage} alt="" className="w-6 h-6 rounded object-cover" />}
              {secondaryCtaText}
            </a>
          )}
        </div>
      </div>

      <div className="flex-1 w-full">
        <div className="bg-secondary/30 border border-border rounded-2xl p-2 relative overflow-hidden shadow-2xl group hover:border-primary/30 transition-colors duration-500">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
          <div className="bg-background rounded-xl overflow-hidden min-h-[300px] flex items-center justify-center relative">
            {children}

            {/* Decorative Elements */}
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-colors duration-500" />
            <div className="absolute -left-10 -top-10 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl group-hover:bg-purple-500/20 transition-colors duration-500" />
          </div>
        </div>
      </div>
    </div>
  );
}
