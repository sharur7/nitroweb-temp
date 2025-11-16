'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Code2, Zap, Shield, Palette, Rocket, Terminal, Layers, Package, Gauge, CheckCircle2, Sparkles, Brain, Cpu, Activity, Network, GitBranch } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Home() {
  const [typingText, setTypingText] = useState('');
  const [stats, setStats] = useState({ typeSafe: 0, setupTime: '<5min', decorators: 0, possibilities: '∞' });
  const [particles, setParticles] = useState<Array<{ left: number; top: number; delay: number; duration: number }>>([]);
  const [floatingCodes, setFloatingCodes] = useState<Array<{ text: string; top: string; left?: string; right?: string; delay: string }>>([]);
  const [featureFloatingCodes, setFeatureFloatingCodes] = useState<Array<{ left: number; top: number; delay: number }>>([]);
  const [ctaParticles, setCtaParticles] = useState<Array<{ left: number; top: number; delay: number }>>([]);
  const [mounted, setMounted] = useState(false);
  
  const codeSnippets = [
    '@Tool({ name: "analyze_data" })',
    '@Widget("dashboard")',
    '@UseGuards(AuthGuard)',
    '@Cache({ ttl: 300 })',
  ];
  const [currentSnippet, setCurrentSnippet] = useState(0);

  // Initialize client-side only random values
  useEffect(() => {
    setMounted(true);
    // Generate particles
    setParticles(
      Array.from({ length: 20 }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 2,
        duration: 2 + Math.random() * 2,
      }))
    );
    // Generate floating codes
    setFloatingCodes([
      { text: '@Tool', top: '10%', left: '5%', delay: '0s' },
      { text: '@Widget', top: '20%', right: '10%', delay: '0.3s' },
      { text: '@Module', top: '60%', left: '8%', delay: '0.7s' },
      { text: '@Cache', top: '70%', right: '12%', delay: '1s' },
      { text: '@UseGuards', top: '40%', left: '15%', delay: '0.5s' },
      { text: 'import', top: '30%', right: '8%', delay: '0.2s' },
    ]);
    // Generate feature section floating codes
    setFeatureFloatingCodes(
      Array.from({ length: 15 }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 3,
      }))
    );
    // Generate CTA particles
    setCtaParticles(
      Array.from({ length: 10 }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 2,
      }))
    );
  }, []);

  // Typing animation
  useEffect(() => {
    let charIndex = 0;
    const snippet = codeSnippets[currentSnippet];
    
    const typingInterval = setInterval(() => {
      if (charIndex <= snippet.length) {
        setTypingText(snippet.slice(0, charIndex));
        charIndex++;
      } else {
        setTimeout(() => {
          setCurrentSnippet((prev) => (prev + 1) % codeSnippets.length);
          setTypingText('');
        }, 2000);
      }
    }, 100);

    return () => clearInterval(typingInterval);
  }, [currentSnippet]);

  // Animated counters
  useEffect(() => {
    const timer = setTimeout(() => {
      let count = 0;
      const interval = setInterval(() => {
        count += 2;
        if (count <= 100) {
          setStats(prev => ({ ...prev, typeSafe: count }));
        } else {
          clearInterval(interval);
        }
      }, 20);
      return () => clearInterval(interval);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      let count = 0;
      const interval = setInterval(() => {
        count += 1;
        if (count <= 20) {
          setStats(prev => ({ ...prev, decorators: count }));
        } else {
          clearInterval(interval);
        }
      }, 50);
      return () => clearInterval(interval);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Animated Background Grid */}
      <div className="fixed inset-0 -z-10 opacity-30">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
      </div>

      {/* Animated Particles */}
      {mounted && (
        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
          {particles.map((particle, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-primary rounded-full animate-pulse"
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

      {/* Header/Navigation */}
      <header className="border-b border-border sticky top-0 z-50 bg-background/60 backdrop-blur-sm">
        <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity group">
            <div className="relative">
              <Image 
                src="/assets/nitrocloud.png" 
                alt="Nitrocloud" 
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
              <span className="text-xs text-muted-foreground">by Nitrocloud</span>
            </div>
          </Link>
          <div className="hidden md:flex items-center space-x-8">
            <Link href="#features" className="text-sm font-medium text-foreground hover:text-primary transition-colors relative group">
              Features
              <span className="absolute bottom-0 left-0 w-0 h-0.5 nitrocloud-gradient group-hover:w-full transition-all duration-300" />
            </Link>
            <a 
              href="https://docs.nitrocloud.online" 
              className="text-sm font-medium text-foreground hover:text-primary transition-colors relative group"
              target="_blank" 
              rel="noopener noreferrer"
            >
              Docs
              <span className="absolute bottom-0 left-0 w-0 h-0.5 nitrocloud-gradient group-hover:w-full transition-all duration-300" />
            </a>
            <a 
              href="https://docs.nitrocloud.online/templates/starter" 
              className="text-sm font-medium text-foreground hover:text-primary transition-colors relative group"
              target="_blank" 
              rel="noopener noreferrer"
            >
              Templates
              <span className="absolute bottom-0 left-0 w-0 h-0.5 nitrocloud-gradient group-hover:w-full transition-all duration-300" />
            </a>
            <a 
              href="https://github.com/abhishekpanditofficial/nitrostack" 
              className="text-sm font-medium text-foreground hover:text-primary transition-colors relative group"
              target="_blank" 
              rel="noopener noreferrer"
            >
              GitHub
              <span className="absolute bottom-0 left-0 w-0 h-0.5 nitrocloud-gradient group-hover:w-full transition-all duration-300" />
            </a>
            <a 
              href="https://nitrocloud.online" 
              className="text-sm font-medium text-foreground hover:text-primary transition-colors relative group"
              target="_blank" 
              rel="noopener noreferrer"
            >
              Nitrocloud
              <span className="absolute bottom-0 left-0 w-0 h-0.5 nitrocloud-gradient group-hover:w-full transition-all duration-300" />
            </a>
          </div>
          <div className="flex items-center space-x-4">
            <a 
              href="https://docs.nitrocloud.online" 
              className="px-4 py-2 nitrocloud-gradient text-white font-semibold rounded-lg hover:opacity-90 transition-opacity border-0 relative overflow-hidden group"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="relative z-10">Get Started</span>
              <div className="absolute inset-0 nitrocloud-gradient opacity-0 group-hover:opacity-100 blur-xl transition-opacity" />
            </a>
          </div>
        </nav>
      </header>

      {/* Hero Section with Animated Code */}
      <section className="container mx-auto px-4 py-16 md:py-24 text-center relative">
        <div className="max-w-6xl mx-auto">
          {/* Floating Code Snippets Animation - Enhanced */}
          {mounted && (
            <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
              {floatingCodes.map((item, i) => (
                <div
                  key={i}
                  className="absolute animate-pulse"
                  style={{
                    top: item.top,
                    left: item.left,
                    right: item.right,
                    animationDelay: item.delay,
                  }}
                >
                  <code className="text-primary font-mono text-xs opacity-60">{item.text}</code>
                </div>
              ))}
            </div>
          )}

          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-primary text-sm font-medium mb-8 animate-fadeIn relative overflow-hidden group">
            <Sparkles className="w-4 h-4 animate-pulse" />
            <span className="relative z-10">Next-Generation MCP SDK for Gen AI</span>
            <div className="absolute inset-0 nitrocloud-gradient opacity-0 group-hover:opacity-20 transition-opacity" />
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-tight animate-fadeIn">
            Build Cutting-Edge
            <br />
            <span className="nitrocloud-text-gradient relative inline-block">
              Gen AI Applications
              <div className="absolute -inset-2 nitrocloud-gradient opacity-20 blur-xl" />
            </span>
            <br />
            <span className="text-4xl md:text-6xl mt-2 block">with Modern SDK</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed animate-fadeIn">
            NitroStack brings decorator-based architecture, dependency injection, and modular design 
            to the Model Context Protocol. Build scalable, production-ready AI-powered applications that push the boundaries of what&apos;s possible.
            <br />
            <span className="text-base mt-2 block">
              Part of the <a href="https://nitrocloud.online" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">Nitrocloud</a> ecosystem.
            </span>
          </p>

          {/* Animated Typing Code Display - Enhanced */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="bg-secondary border border-border rounded-xl p-6 text-left shadow-lg relative overflow-hidden group">
              <div className="absolute top-0 left-0 right-0 h-1 nitrocloud-gradient" />
              <div className="absolute inset-0 nitrocloud-gradient opacity-0 group-hover:opacity-5 transition-opacity" />
              <div className="relative">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Brain className="w-4 h-4 text-primary animate-pulse" />
                    <span>Live Code</span>
                    <Activity className="w-3 h-3 text-green-500 animate-pulse ml-1" />
                  </div>
                </div>
                <div className="font-mono text-lg">
                  <code className="text-primary">
                    {typingText}
                    <span className="animate-pulse">|</span>
                  </code>
                </div>
                <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                  <Network className="w-3 h-3" />
                  <span>Connected to MCP Server</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fadeIn">
            <a 
              href="https://docs.nitrocloud.online"
              className="px-8 py-4 nitrocloud-gradient text-white font-bold rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2 text-lg border-0 shadow-lg hover:shadow-xl transform hover:scale-105 transition-transform relative overflow-hidden group"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="relative z-10 flex items-center gap-2">
                Start Building <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 nitrocloud-gradient opacity-0 group-hover:opacity-100 blur-xl transition-opacity" />
            </a>
            <a 
              href="https://docs.nitrocloud.online/templates/starter"
              className="px-8 py-4 border-2 border-border text-foreground font-bold rounded-lg hover:border-primary hover:text-primary transition-colors text-lg relative group"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="relative z-10">View Templates</span>
              <div className="absolute inset-0 nitrocloud-gradient opacity-0 group-hover:opacity-10 rounded-lg transition-opacity" />
            </a>
          </div>

          {/* Quick Install - Enhanced with Terminal Animation */}
          <div className="mt-16 max-w-2xl mx-auto animate-fadeIn">
            <div className="bg-secondary border border-border rounded-xl p-6 text-left shadow-lg relative group hover:border-primary/50 transition-colors overflow-hidden">
              <div className="absolute -inset-0.5 nitrocloud-gradient opacity-0 group-hover:opacity-20 rounded-xl blur transition-opacity" />
              <div className="relative">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-5 h-5 text-primary" />
                    <span className="text-sm text-muted-foreground font-medium">Quick Install</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs text-muted-foreground ml-1">Ready</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground font-mono text-sm">$</span>
                    <code className="text-primary font-mono text-lg flex-1">
                      npm install -g nitrostack
                    </code>
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  </div>
                  <div className="mt-4 pt-4 border-t border-border">
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground font-mono text-sm">$</span>
                      <code className="text-muted-foreground font-mono text-sm flex-1">
                        nitrostack init my-server --template typescript-auth
                      </code>
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                  <GitBranch className="w-3 h-3" />
                  <span>Latest version: v3.0.0</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid - Enhanced */}
      <section id="features" className="container mx-auto px-4 py-16 md:py-24 relative">
        {/* Floating decorators in background */}
        {mounted && (
          <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5">
            {featureFloatingCodes.map((item, i) => (
              <div
                key={i}
                className="absolute animate-pulse"
                style={{
                  left: `${item.left}%`,
                  top: `${item.top}%`,
                  animationDelay: `${item.delay}s`,
                }}
              >
                <code className="text-primary font-mono text-xs">@</code>
              </div>
            ))}
          </div>
        )}

        <div className="text-center mb-16 relative">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
            Built for the <span className="nitrocloud-text-gradient">Next Generation</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to build world-class Gen AI applications, batteries included.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard
            icon={<Code2 className="w-8 h-8 text-primary" />}
            title="Decorator-Based"
            description="Clean, declarative code with TypeScript decorators. @Tool, @Widget, @UseGuards - write less, do more."
            codeSnippet="@Tool({ name: 'analyze' })"
          />
          <FeatureCard
            icon={<Layers className="w-8 h-8 text-primary" />}
            title="Modular Architecture"
            description="Organize code into feature modules with @Module. Clear separation of concerns for scalable applications."
            codeSnippet="@Module({ imports: [...] })"
          />
          <FeatureCard
            icon={<Shield className="w-8 h-8 text-primary" />}
            title="Enterprise Security"
            description="Built-in JWT, OAuth 2.1, and API Key authentication with declarative guards. Secure by default."
            codeSnippet="@UseGuards(JWTGuard)"
          />
          <FeatureCard
            icon={<Package className="w-8 h-8 text-primary" />}
            title="Dependency Injection"
            description="Constructor injection for clean, testable code. Built-in DI container manages all dependencies."
            codeSnippet="constructor(private service: Service)"
          />
          <FeatureCard
            icon={<Palette className="w-8 h-8 text-primary" />}
            title="Beautiful UI Widgets"
            description="Create stunning Next.js widgets with @Widget decorator. Rich UIs that integrate seamlessly with AI models."
            codeSnippet="@Widget('dashboard')"
          />
          <FeatureCard
            icon={<Terminal className="w-8 h-8 text-primary" />}
            title="Built-in Studio"
            description="Next.js-based testing environment with AI chat (GPT-4, Gemini), tool testing, and widget preview."
            codeSnippet="nitrostack studio"
          />
          <FeatureCard
            icon={<Zap className="w-8 h-8 text-primary" />}
            title="Advanced Features"
            description="Caching, rate limiting, middleware, interceptors, pipes, event system - all with decorators."
            codeSnippet="@Cache({ ttl: 300 })"
          />
          <FeatureCard
            icon={<Gauge className="w-8 h-8 text-primary" />}
            title="Type Generation"
            description="Auto-generate TypeScript types from Zod schemas. Full type safety for widgets and tools."
            codeSnippet="z.object({ ... })"
          />
          <FeatureCard
            icon={<Rocket className="w-8 h-8 text-primary" />}
            title="Production Ready"
            description="Health checks, logging, error handling, testing utilities. Docker support and deployment guides."
            codeSnippet="@HealthCheck()"
          />
        </div>
      </section>

      {/* Code Example - Enhanced */}
      <section className="container mx-auto px-4 py-16 md:py-24 relative">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
              Simple. <span className="nitrocloud-text-gradient">Elegant.</span> Powerful.
            </h2>
            <p className="text-xl text-muted-foreground">
              Write clean, maintainable code with our decorator-based API
            </p>
          </div>

          <div className="bg-secondary border border-border rounded-2xl overflow-hidden shadow-2xl relative group">
            <div className="absolute -inset-0.5 nitrocloud-gradient opacity-0 group-hover:opacity-20 rounded-2xl blur transition-opacity" />
            <div className="relative">
              <div className="bg-muted px-6 py-3 flex items-center gap-2 border-b border-border">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <span className="ml-4 text-sm text-muted-foreground font-mono">src/modules/weather/weather.tools.ts</span>
                <div className="ml-auto flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    <Cpu className="w-4 h-4 text-primary animate-pulse" />
                    <span className="text-xs text-muted-foreground">TypeScript</span>
                  </div>
                  <div className="h-4 w-px bg-border" />
                  <div className="flex items-center gap-1">
                    <Activity className="w-3 h-3 text-green-500 animate-pulse" />
                    <span className="text-xs text-muted-foreground">Active</span>
                  </div>
                </div>
              </div>
              <div className="p-6 overflow-x-auto bg-secondary/50">
                <pre className="text-sm"><code className="language-typescript">{`import { Tool, Widget, Cache, UseGuards, ExecutionContext } from 'nitrostack';
import { z } from 'zod';
import { JWTGuard } from '../../guards/jwt.guard.js';

export class WeatherTools {
  constructor(private weatherService: WeatherService) {}

  @Tool({
    name: 'get_weather',
    description: 'Get current weather for a location',
    inputSchema: z.object({
      location: z.string().describe('City name'),
      units: z.enum(['celsius', 'fahrenheit']).optional(),
    }),
    examples: {
      request: { location: 'New York', units: 'celsius' },
      response: { temp: 22, conditions: 'Sunny', humidity: 65 }
    }
  })
  @Widget('weather-card')           // 🎨 Beautiful UI
  @Cache({ ttl: 300 })              // ⚡ 5-min cache
  @UseGuards(JWTGuard)              // 🔐 Auth required
  async getWeather(input: any, ctx: ExecutionContext) {
    const weather = await this.weatherService.fetch(input.location);
    ctx.logger.info('Weather fetched', { location: input.location });
    return {
      temperature: weather.temp,
      conditions: weather.conditions,
      humidity: weather.humidity,
    };
  }
}`}</code></pre>
              </div>
              <div className="bg-muted/50 px-6 py-3 border-t border-border flex items-center justify-between text-xs">
                <div className="flex items-center gap-4 text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Network className="w-3 h-3" />
                    <span>MCP Protocol v1.0</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Zap className="w-3 h-3" />
                    <span>Type-safe</span>
                  </div>
                </div>
                <div className="text-muted-foreground">
                  <span className="font-mono">32 lines</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Highlight - Enhanced */}
      <section className="container mx-auto px-4 py-16 md:py-24 relative">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="relative group">
              <div className="absolute -inset-1 nitrocloud-gradient opacity-0 group-hover:opacity-10 rounded-xl blur transition-opacity" />
              <div className="relative bg-secondary/30 border border-border rounded-xl p-8">
                <h3 className="text-3xl font-bold mb-6 tracking-tight">
                  <span className="nitrocloud-text-gradient">Decorator-Based</span> Development
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  NitroStack brings a revolutionary decorator-based architecture to the Model Context Protocol. 
                  Write clean, declarative code that&apos;s easy to understand and maintain.
                </p>
                <ul className="space-y-3 text-foreground">
                  {[
                    { code: '@Tool', desc: 'Define tools with schema validation' },
                    { code: '@Widget', desc: 'Attach beautiful UI components' },
                    { code: '@UseGuards', desc: 'Declarative authentication' },
                    { code: '@Cache', desc: 'Automatic response caching' },
                    { code: '@Module', desc: 'Organize code into features' },
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 group/item">
                      <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0 group-hover/item:scale-110 transition-transform" />
                      <span>
                        <code className="text-primary font-mono text-sm">{item.code}</code> - {item.desc}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute -inset-1 nitrocloud-gradient opacity-0 group-hover:opacity-10 rounded-xl blur transition-opacity" />
              <div className="relative bg-secondary/30 border border-border rounded-xl p-8">
                <h3 className="text-3xl font-bold mb-6 tracking-tight">
                  <span className="nitrocloud-text-gradient">Production</span> Features
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Built-in features that take your Gen AI application from prototype to production-ready 
                  in minutes, not weeks.
                </p>
                <ul className="space-y-3 text-foreground">
                  {[
                    'JWT, OAuth 2.1, API Key authentication',
                    'Middleware, interceptors, pipes for request/response',
                    'Built-in caching and rate limiting',
                    'Event system with @OnEvent decorator',
                    'Health checks and monitoring',
                    'Testing utilities for unit and integration tests',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 group/item">
                      <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0 group-hover/item:scale-110 transition-transform" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats - Enhanced with Animated Counters */}
      <section className="container mx-auto px-4 py-16 md:py-24 relative">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <StatCard number={`${stats.typeSafe}%`} label="Type Safe" icon={<Shield className="w-6 h-6" />} />
            <StatCard number={stats.setupTime} label="Setup Time" icon={<Zap className="w-6 h-6" />} />
            <StatCard number={`${stats.decorators}+`} label="Decorators" icon={<Code2 className="w-6 h-6" />} />
            <StatCard number={stats.possibilities} label="Possibilities" icon={<Rocket className="w-6 h-6" />} />
          </div>
        </div>
      </section>

      {/* Templates Showcase - Enhanced */}
      <section className="container mx-auto px-4 py-16 md:py-24 bg-gradient-to-br from-primary/5 via-background to-primary/5 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 animate-pulse">
            <code className="text-primary font-mono text-xs">template</code>
          </div>
          <div className="absolute bottom-20 right-20 animate-pulse delay-300">
            <code className="text-primary font-mono text-xs">init</code>
          </div>
        </div>

        <div className="text-center mb-16 relative">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
            Start with a <span className="nitrocloud-text-gradient">Template</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Production-ready templates to kickstart your Gen AI project
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
          <TemplateCard
            icon={<Terminal className="w-8 h-8 text-primary" />}
            title="Starter Template"
            description="Simple calculator example. Perfect for learning NitroStack fundamentals. No authentication, no database - just pure MCP goodness."
            features={[
              'One module with tools, resources, prompts',
              'Two beautiful UI widgets',
              'Health checks',
              'Perfect for beginners',
            ]}
            command="nitrostack init my-calc --template typescript-starter"
            link="https://docs.nitrocloud.online/templates/starter"
          />

          <TemplateCard
            icon={<Rocket className="w-8 h-8 text-primary" />}
            title="E-commerce Template"
            description="Full-featured e-commerce server with JWT auth, SQLite database, and 20+ tools. Production-ready architecture."
            features={[
              'JWT authentication with guards',
              '5 feature modules (auth, products, cart, orders)',
              '20+ UI widgets',
              'SQLite with seed data',
            ]}
            command="nitrostack init my-shop --template typescript-auth"
            link="https://docs.nitrocloud.online/templates/ecommerce"
          />
        </div>
      </section>

      {/* CTA - Enhanced */}
      <section className="container mx-auto px-4 py-16 md:py-24 relative">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-br from-primary/10 via-background to-primary/10 border-2 border-primary/30 rounded-3xl p-12 shadow-2xl relative group overflow-hidden">
            <div className="absolute -inset-0.5 nitrocloud-gradient opacity-0 group-hover:opacity-20 rounded-3xl blur transition-opacity" />
            {mounted && (
              <div className="absolute inset-0 opacity-10">
                {ctaParticles.map((particle, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-1 bg-primary rounded-full animate-pulse"
                    style={{
                      left: `${particle.left}%`,
                      top: `${particle.top}%`,
                      animationDelay: `${particle.delay}s`,
                    }}
                  />
                ))}
              </div>
            )}
            <div className="relative">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                Ready to Build the <span className="nitrocloud-text-gradient">Future</span>?
              </h2>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                Join developers worldwide who are building cutting-edge Gen AI applications with NitroStack.
                <br />
                <span className="text-base mt-2 block">
                  Part of the <a href="https://nitrocloud.online" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">Nitrocloud</a> ecosystem.
                </span>
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a 
                  href="https://docs.nitrocloud.online"
                  className="px-8 py-4 nitrocloud-gradient text-white font-bold rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2 text-lg border-0 shadow-lg hover:shadow-xl transform hover:scale-105 transition-transform relative overflow-hidden group"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Start Building <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 nitrocloud-gradient opacity-0 group-hover:opacity-100 blur-xl transition-opacity" />
                </a>
                <a 
                  href="https://docs.nitrocloud.online"
                  className="px-8 py-4 border-2 border-primary text-primary font-bold rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors text-lg relative group"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="relative z-10">Read the Docs</span>
                  <div className="absolute inset-0 nitrocloud-gradient opacity-0 group-hover:opacity-10 rounded-lg transition-opacity" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 mt-auto relative">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <Link href="/" className="flex items-center space-x-3 mb-4 hover:opacity-80 transition-opacity group">
                <div className="relative">
                  <Image 
                    src="/assets/nitrocloud.png" 
                    alt="Nitrocloud" 
                    width={32} 
                    height={32}
                    className="rounded-lg group-hover:scale-110 transition-transform"
                  />
                  <div className="absolute -inset-1 nitrocloud-gradient opacity-0 group-hover:opacity-20 rounded-lg blur transition-opacity" />
                </div>
                <div className="flex flex-col">
                  <span className="text-lg font-bold tracking-tight">
                    Nitro<span className="nitrocloud-text-gradient">Stack</span>
                  </span>
                  <span className="text-xs text-muted-foreground">by Nitrocloud</span>
                </div>
              </Link>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Build production-ready MCP servers with decorator-based architecture. 
                Part of the <a href="https://nitrocloud.online" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Nitrocloud</a> ecosystem.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-foreground">Product</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#features" className="hover:text-primary transition-colors">
                    Features
                  </Link>
                </li>
                <li>
                  <a 
                    href="https://docs.nitrocloud.online/templates/starter" 
                    className="hover:text-primary transition-colors"
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    Templates
                  </a>
                </li>
                <li>
                  <a 
                    href="https://www.npmjs.com/package/nitrostack" 
                    className="hover:text-primary transition-colors"
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    npm Package
                  </a>
                </li>
                <li>
                  <a 
                    href="https://nitrocloud.online/products/nitrostack" 
                    className="hover:text-primary transition-colors"
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    Nitrocloud Product Page
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-foreground">Resources</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a 
                    href="https://docs.nitrocloud.online" 
                    className="hover:text-primary transition-colors"
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    Documentation
                  </a>
                </li>
                <li>
                  <a 
                    href="https://docs.nitrocloud.online/api-reference/decorators" 
                    className="hover:text-primary transition-colors"
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    API Reference
                  </a>
                </li>
                <li>
                  <a 
                    href="https://docs.nitrocloud.online/getting-started/quick-start" 
                    className="hover:text-primary transition-colors"
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    Quick Start
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-foreground">Ecosystem</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a 
                    href="https://nitrocloud.online" 
                    className="hover:text-primary transition-colors"
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    Nitrocloud Platform
                  </a>
                </li>
                <li>
                  <a 
                    href="https://github.com/abhishekpanditofficial/nitrostack" 
                    className="hover:text-primary transition-colors"
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a 
                    href="https://modelcontextprotocol.io" 
                    className="hover:text-primary transition-colors"
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    MCP Protocol
                  </a>
                </li>
                <li>
                  <a 
                    href="https://www.npmjs.com/package/nitrostack" 
                    className="hover:text-primary transition-colors"
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    npm
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>© 2025 Nitrocloud. All rights reserved. Built with ❤️ for the MCP community.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description, codeSnippet }: { 
  icon: React.ReactNode; 
  title: string; 
  description: string;
  codeSnippet?: string;
}) {
  return (
    <div className="bg-background border border-border rounded-xl p-6 hover:border-primary/50 transition-colors shadow-lg group relative overflow-hidden">
      <div className="absolute -inset-0.5 nitrocloud-gradient opacity-0 group-hover:opacity-10 rounded-xl blur transition-opacity" />
      <div className="relative">
        <div className="mb-4 group-hover:scale-110 transition-transform">{icon}</div>
        <h3 className="text-xl font-bold mb-3 text-foreground">{title}</h3>
        <p className="text-muted-foreground leading-relaxed mb-3">{description}</p>
        {codeSnippet && (
          <div className="mt-4 pt-4 border-t border-border">
            <code className="text-primary font-mono text-xs bg-secondary px-2 py-1 rounded">
              {codeSnippet}
            </code>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ number, label, icon }: { number: string; label: string; icon?: React.ReactNode }) {
  return (
    <div className="relative group">
      <div className="absolute -inset-2 nitrocloud-gradient opacity-0 group-hover:opacity-10 rounded-xl blur transition-opacity" />
      <div className="relative bg-secondary/30 border border-border rounded-xl p-6 hover:border-primary/50 transition-colors">
        {icon && (
          <div className="flex justify-center mb-3 text-primary group-hover:scale-110 transition-transform">
            {icon}
          </div>
        )}
        <div className="text-4xl md:text-5xl font-bold nitrocloud-text-gradient mb-2">{number}</div>
        <div className="text-muted-foreground">{label}</div>
      </div>
    </div>
  );
}

function TemplateCard({ icon, title, description, features, command, link }: {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
  command: string;
  link: string;
}) {
  return (
    <div className="bg-background border-2 border-border rounded-xl p-8 hover:border-primary/50 transition-colors shadow-lg relative group overflow-hidden">
      <div className="absolute -inset-0.5 nitrocloud-gradient opacity-0 group-hover:opacity-10 rounded-xl blur transition-opacity" />
      <div className="relative">
        <div className="flex items-center gap-3 mb-4">
          <div className="group-hover:scale-110 transition-transform">{icon}</div>
          <h3 className="text-2xl font-bold">{title}</h3>
        </div>
        <p className="text-muted-foreground mb-6 leading-relaxed">{description}</p>
        <ul className="space-y-2 text-sm text-foreground mb-6">
          {features.map((feature, i) => (
            <li key={i} className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        <code className="text-sm text-primary font-mono block mb-4 bg-secondary px-3 py-2 rounded relative group/code">
          <span className="text-muted-foreground">$</span> {command}
          <div className="absolute inset-0 nitrocloud-gradient opacity-0 group-hover/code:opacity-5 rounded transition-opacity" />
        </code>
        <a 
          href={link}
          className="text-primary hover:underline transition inline-flex items-center gap-2 font-medium group/link"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn More <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
        </a>
      </div>
    </div>
  );
}
