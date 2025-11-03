import Link from 'next/link';
import { ArrowRight, Code2, Zap, Shield, Palette, Rocket, Terminal, Layers, Package, Gauge } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <header className="border-b border-gray-800">
        <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Terminal className="w-8 h-8 text-yellow-400" />
            <span className="text-2xl font-bold">
              Nitro<span className="text-yellow-400">Stack</span>
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <Link href="#features" className="hover:text-yellow-400 transition">Features</Link>
            <a href="https://nitrostack-docs.vercel.app" className="hover:text-yellow-400 transition" target="_blank" rel="noopener noreferrer">Docs</a>
            <a href="https://nitrostack-docs.vercel.app/templates/starter" className="hover:text-yellow-400 transition" target="_blank" rel="noopener noreferrer">Templates</a>
            <a href="https://github.com/abhishekpanditofficial/nitrostack" className="hover:text-yellow-400 transition" target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
          <div className="flex items-center space-x-4">
            <a 
              href="https://nitrostack-docs.vercel.app" 
              className="px-4 py-2 bg-yellow-400 text-black font-semibold rounded-lg hover:bg-yellow-500 transition"
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Started
            </a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="container mx-auto px-6 py-24 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-block px-4 py-2 bg-yellow-400/10 border border-yellow-400/30 rounded-full text-yellow-400 text-sm font-medium mb-8">
            🚀 NestJS-Inspired MCP Framework v3.0
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Build Production-Ready
            <br />
            <span className="text-yellow-400">MCP Servers</span> in Minutes
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto">
            NitroStack v3.0 brings decorator-based architecture, dependency injection, and modular design 
            to the Model Context Protocol. Build scalable, maintainable AI-powered applications with ease.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="https://nitrostack-docs.vercel.app"
              className="px-8 py-4 bg-yellow-400 text-black font-bold rounded-lg hover:bg-yellow-500 transition flex items-center gap-2 text-lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Started <ArrowRight className="w-5 h-5" />
            </a>
            <a 
              href="https://nitrostack-docs.vercel.app/templates/starter"
              className="px-8 py-4 border-2 border-gray-700 text-white font-bold rounded-lg hover:border-yellow-400 hover:text-yellow-400 transition text-lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Templates
            </a>
          </div>

          {/* Quick Install */}
          <div className="mt-16 max-w-2xl mx-auto">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-left">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-gray-400">Quick Install</span>
                <Code2 className="w-5 h-5 text-yellow-400" />
              </div>
              <code className="text-yellow-400 font-mono text-lg">
                npm install -g nitrostack
              </code>
              <div className="mt-4 pt-4 border-t border-gray-800">
                <code className="text-gray-400 font-mono text-sm">
                  nitrostack init my-server --template typescript-auth
                </code>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="container mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why Choose <span className="text-yellow-400">NitroStack</span>?
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Everything you need to build world-class MCP servers, batteries included.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <FeatureCard
            icon={<Code2 className="w-8 h-8 text-yellow-400" />}
            title="Decorator-Based"
            description="Clean, declarative code with TypeScript decorators. @Tool, @Widget, @UseGuards - inspired by NestJS."
          />
          <FeatureCard
            icon={<Layers className="w-8 h-8 text-yellow-400" />}
            title="Modular Architecture"
            description="Organize code into feature modules with @Module. Clear separation of concerns for scalable applications."
          />
          <FeatureCard
            icon={<Shield className="w-8 h-8 text-yellow-400" />}
            title="Authentication Ready"
            description="Built-in JWT, OAuth 2.1, and API Key authentication with declarative guards. Secure by default."
          />
          <FeatureCard
            icon={<Package className="w-8 h-8 text-yellow-400" />}
            title="Dependency Injection"
            description="Constructor injection for clean, testable code. Built-in DI container manages all dependencies."
          />
          <FeatureCard
            icon={<Palette className="w-8 h-8 text-yellow-400" />}
            title="Beautiful UI Widgets"
            description="Create stunning Next.js widgets with @Widget decorator. Rich UIs that integrate with AI models."
          />
          <FeatureCard
            icon={<Terminal className="w-8 h-8 text-yellow-400" />}
            title="Built-in Studio"
            description="Next.js-based testing environment with AI chat (GPT-4, Gemini), tool testing, and widget preview."
          />
          <FeatureCard
            icon={<Zap className="w-8 h-8 text-yellow-400" />}
            title="Advanced Features"
            description="Caching, rate limiting, middleware, interceptors, pipes, event system - all with decorators."
          />
          <FeatureCard
            icon={<Gauge className="w-8 h-8 text-yellow-400" />}
            title="Type Generation"
            description="Auto-generate TypeScript types from Zod schemas. Full type safety for widgets and tools."
          />
          <FeatureCard
            icon={<Rocket className="w-8 h-8 text-yellow-400" />}
            title="Production Ready"
            description="Health checks, logging, error handling, testing utilities. Docker support and deployment guides."
          />
        </div>
      </section>

      {/* Code Example */}
      <section className="container mx-auto px-6 py-24">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Simple. <span className="text-yellow-400">Elegant.</span> Powerful.
            </h2>
            <p className="text-xl text-gray-400">
              Write clean, maintainable code with our decorator-based API
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
            <div className="bg-gray-800 px-6 py-3 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="ml-4 text-sm text-gray-400 font-mono">src/modules/weather/weather.tools.ts</span>
            </div>
            <div className="p-6 overflow-x-auto">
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
          </div>
        </div>
      </section>

      {/* Key Features Highlight */}
      <section className="container mx-auto px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-3xl font-bold mb-6">
                <span className="text-yellow-400">Decorator-Based</span> Development
              </h3>
              <p className="text-gray-400 mb-6">
                NitroStack v3.0 brings a revolutionary decorator-based architecture inspired by NestJS. 
                Write clean, declarative code that&apos;s easy to understand and maintain.
              </p>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-yellow-400 mt-1">✓</span>
                  <span><code className="text-yellow-400">@Tool</code> - Define tools with schema validation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-400 mt-1">✓</span>
                  <span><code className="text-yellow-400">@Widget</code> - Attach beautiful UI components</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-400 mt-1">✓</span>
                  <span><code className="text-yellow-400">@UseGuards</code> - Declarative authentication</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-400 mt-1">✓</span>
                  <span><code className="text-yellow-400">@Cache</code> - Automatic response caching</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-400 mt-1">✓</span>
                  <span><code className="text-yellow-400">@Module</code> - Organize code into features</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-3xl font-bold mb-6">
                <span className="text-yellow-400">Production</span> Features
              </h3>
              <p className="text-gray-400 mb-6">
                Built-in features that take your MCP server from prototype to production-ready 
                in minutes, not weeks.
              </p>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-yellow-400 mt-1">✓</span>
                  <span>JWT, OAuth 2.1, API Key authentication</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-400 mt-1">✓</span>
                  <span>Middleware, interceptors, pipes for request/response</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-400 mt-1">✓</span>
                  <span>Built-in caching and rate limiting</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-400 mt-1">✓</span>
                  <span>Event system with @OnEvent decorator</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-400 mt-1">✓</span>
                  <span>Health checks and monitoring</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-400 mt-1">✓</span>
                  <span>Testing utilities for unit and integration tests</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="container mx-auto px-6 py-24">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <StatCard number="100%" label="Type Safe" />
            <StatCard number="<5min" label="Setup Time" />
            <StatCard number="20+" label="Decorators" />
            <StatCard number="∞" label="Possibilities" />
          </div>
        </div>
      </section>

      {/* Templates Showcase */}
      <section className="container mx-auto px-6 py-24 bg-gray-900/50">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Start with a <span className="text-yellow-400">Template</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Production-ready templates to kickstart your project
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 hover:border-yellow-400/50 transition">
            <div className="flex items-center gap-3 mb-4">
              <Terminal className="w-8 h-8 text-yellow-400" />
              <h3 className="text-2xl font-bold">Starter Template</h3>
            </div>
            <p className="text-gray-400 mb-6">
              Simple calculator example. Perfect for learning NitroStack fundamentals. 
              No authentication, no database - just pure MCP goodness.
            </p>
            <ul className="space-y-2 text-sm text-gray-300 mb-6">
              <li>✓ One module with tools, resources, prompts</li>
              <li>✓ Two beautiful UI widgets</li>
              <li>✓ Health checks</li>
              <li>✓ Perfect for beginners</li>
            </ul>
            <code className="text-sm text-yellow-400 font-mono block mb-4">
              nitrostack init my-calc --template typescript-starter
            </code>
            <a 
              href="https://nitrostack-docs.vercel.app/templates/starter"
              className="text-yellow-400 hover:text-yellow-300 transition inline-flex items-center gap-2"
              target="_blank"
              rel="noopener noreferrer"
            >
              Learn More <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 hover:border-yellow-400/50 transition">
            <div className="flex items-center gap-3 mb-4">
              <Rocket className="w-8 h-8 text-yellow-400" />
              <h3 className="text-2xl font-bold">E-commerce Template</h3>
            </div>
            <p className="text-gray-400 mb-6">
              Full-featured e-commerce server with JWT auth, SQLite database, and 20+ tools. 
              Production-ready architecture.
            </p>
            <ul className="space-y-2 text-sm text-gray-300 mb-6">
              <li>✓ JWT authentication with guards</li>
              <li>✓ 5 feature modules (auth, products, cart, orders)</li>
              <li>✓ 20+ UI widgets</li>
              <li>✓ SQLite with seed data</li>
            </ul>
            <code className="text-sm text-yellow-400 font-mono block mb-4">
              nitrostack init my-shop --template typescript-auth
            </code>
            <a 
              href="https://nitrostack-docs.vercel.app/templates/ecommerce"
              className="text-yellow-400 hover:text-yellow-300 transition inline-flex items-center gap-2"
              target="_blank"
              rel="noopener noreferrer"
            >
              Learn More <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-6 py-24">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-yellow-400/10 to-yellow-600/10 border border-yellow-400/30 rounded-3xl p-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Build Something Amazing?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join developers worldwide who are building the future of AI-powered applications with NitroStack v3.0.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="https://nitrostack-docs.vercel.app"
                className="px-8 py-4 bg-yellow-400 text-black font-bold rounded-lg hover:bg-yellow-500 transition flex items-center gap-2 text-lg"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start Building <ArrowRight className="w-5 h-5" />
              </a>
              <a 
                href="https://nitrostack-docs.vercel.app"
                className="px-8 py-4 border-2 border-yellow-400 text-yellow-400 font-bold rounded-lg hover:bg-yellow-400 hover:text-black transition text-lg"
                target="_blank"
                rel="noopener noreferrer"
              >
                Read the Docs
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Terminal className="w-6 h-6 text-yellow-400" />
                <span className="text-xl font-bold">
                  Super<span className="text-yellow-400">MCP</span>
                </span>
              </div>
              <p className="text-gray-400 text-sm">
                Build production-ready MCP servers with decorator-based architecture.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#features" className="hover:text-yellow-400 transition">Features</a></li>
                <li><a href="https://nitrostack-docs.vercel.app/templates/starter" className="hover:text-yellow-400 transition" target="_blank" rel="noopener noreferrer">Templates</a></li>
                <li><a href="https://www.npmjs.com/package/nitrostack" className="hover:text-yellow-400 transition" target="_blank" rel="noopener noreferrer">npm Package</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="https://nitrostack-docs.vercel.app" className="hover:text-yellow-400 transition" target="_blank" rel="noopener noreferrer">Documentation</a></li>
                <li><a href="https://nitrostack-docs.vercel.app/api-reference/decorators" className="hover:text-yellow-400 transition" target="_blank" rel="noopener noreferrer">API Reference</a></li>
                <li><a href="https://nitrostack-docs.vercel.app/getting-started/quick-start" className="hover:text-yellow-400 transition" target="_blank" rel="noopener noreferrer">Quick Start</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Community</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="https://github.com/abhishekpanditofficial/nitrostack" className="hover:text-yellow-400 transition" target="_blank" rel="noopener noreferrer">GitHub</a></li>
                <li><a href="https://modelcontextprotocol.io" className="hover:text-yellow-400 transition" target="_blank" rel="noopener noreferrer">MCP Protocol</a></li>
                <li><a href="https://www.npmjs.com/package/nitrostack" className="hover:text-yellow-400 transition" target="_blank" rel="noopener noreferrer">npm</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-800 text-center text-sm text-gray-400">
            <p>© 2025 NitroStack. Built with ❤️ for the MCP community.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 hover:border-yellow-400/50 transition group">
      <div className="mb-4 group-hover:scale-110 transition">{icon}</div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </div>
  );
}

function StatCard({ number, label }: { number: string; label: string }) {
  return (
    <div>
      <div className="text-4xl md:text-5xl font-bold text-yellow-400 mb-2">{number}</div>
      <div className="text-gray-400">{label}</div>
    </div>
  );
}
