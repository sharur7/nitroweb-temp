import React from 'react';
import PageShell from '@/components/PageShell';
import Community from '@/components/Community';
import { Terminal, Lock, Gauge, Cpu } from 'lucide-react';
import { EyebrowPill } from '@/components/ui/eyebrow-pill';
import { Timeline } from '@/components/ui/timeline';
import NitroSDKHero from '@/components/ui/hero-section-nexus';
import { CallToAction } from '@/components/ui/cta-3';
import { cn } from '@/lib/utils';
import PolyglotCodeWindow from '@/components/ui/polyglot-code-window';
import HeroInstallToggle from '@/components/ui/hero-install-toggle';
import CodeModeShowcase from '@/components/ui/code-mode-showcase';
import StatelessArchitectureBento from '@/components/ui/stateless-architecture-bento';
import PolyglotTimelineStep from '@/components/ui/polyglot-timeline-step';
import { SdkLanguageProvider } from '@/components/ui/sdk-language-context';

/* ─── WHY CHOOSE NITROSTACK SDK ─── */
const whyUseData = [
    {
        icon: <Cpu className="h-4 w-4 text-foreground" />,
        title: 'Code Mode Orchestration',
        description: 'Slash token consumption by up to 98% and collapse multi-step tool calls into a single network round-trip. AI models execute JavaScript inside an isolated QuickJS WebAssembly sandbox with sub-20ms local chaining.',
        area: 'md:[grid-area:1/1/2/7] xl:[grid-area:1/1/2/7]',
    },
    {
        icon: <Terminal className="h-4 w-4 text-foreground" />,
        title: 'First-Class Polyglot DX',
        description: 'Complete architectural parity across TypeScript and Python. Use decorators, Zod or Pydantic schemas, dependency injection, and hot reload. One framework, two world-class ecosystems.',
        area: 'md:[grid-area:1/7/2/13] xl:[grid-area:1/7/2/13]',
    },
    {
        icon: <Gauge className="h-4 w-4 text-foreground" />,
        title: 'Stateless by Default',
        description: 'Fully aligned with MCP 2026-07-28. Zero sticky sessions, zero dangling SSE streams. Long-running tasks decouple cleanly via pluggable Redis and Postgres TaskStores with sub-2ms edge CDN caching.',
        area: 'md:[grid-area:2/1/3/7] xl:[grid-area:2/1/3/7]',
    },
    {
        icon: <Lock className="h-4 w-4 text-foreground" />,
        title: 'Enterprise Defense-in-Depth',
        description: 'OAuth 2.1, Client ID Metadata Documents (CIMD), SSRF protection, and RFC 9207 anti-mixup validation evaluated per request. Declarative guards protect tools before execution ever begins.',
        area: 'md:[grid-area:2/7/3/13] xl:[grid-area:2/7/3/13]',
    },
];

/* ─── STEPS TO USE NITROSTACK SDK (Timeline) ─── */
const timelineData = [
    {
        title: 'Step 1',
        content: (
            <PolyglotTimelineStep
                key="sdk-step-1"
                title="Initialize your project"
                description="Scaffold a production-ready MCP server with our official CLI. Pick starter templates or activate Code Mode presets with a single command."
                tsCode={`$ npx @nitrostack/cli init my-server --preset code-mode\n$ cd my-server && npm run dev`}
                pyCode={`$ pip install nitrostack\n$ nitrostack-py init my-server --template python-starter\n$ cd my-server && nitrostack-py dev`}
            />
        ),
    },
    {
        title: 'Step 2',
        content: (
            <PolyglotTimelineStep
                key="sdk-step-2"
                title="Define tools, resources & prompts"
                description="Declare tools with type-safe schemas. TypeScript uses Zod validation; Python uses Pydantic v2 models with automatic JSON schema generation."
                tsCode={`@Tool({\n  name: 'calculate_tax',\n  description: 'Compute regional tax rates',\n  inputSchema: z.object({\n    amount: z.number(),\n    state: z.string().length(2)\n  })\n})\nasync calculateTax(input) {\n  return { tax: input.amount * 0.08 };\n}`}
                pyCode={`class TaxInput(BaseModel):\n    amount: float\n    state: str = Field(description="2-letter state code")\n\n@injectable(deps=[])\nclass TaxController:\n    @tool(\n        name="calculate_tax",\n        description="Compute regional tax rates",\n        input_schema=TaxInput\n    )\n    async def calculate_tax(self, input_data: TaxInput, ctx: ExecutionContext):\n        return {"tax": input_data.amount * 0.08}`}
            />
        ),
    },
    {
        title: 'Step 3',
        content: (
            <PolyglotTimelineStep
                key="sdk-step-3"
                title="Configure Modules & Stateless Scale"
                description="Group controllers cleanly into modules, configure stateless HTTP transport, or attach Code Mode transforms in TypeScript."
                tsCode={`@McpApp({\n  transforms: [\n    new CodeModeTransform({\n      workerPoolSize: 4,\n      memoryLimitMb: 128,\n      timeoutMs: 15000,\n      allowDestructive: false\n    })\n  ],\n  taskStore: new RedisTaskStore({ url: process.env.REDIS_URL })\n})\n@Module({ controllers: [TaxController] })\nexport class AppModule {}`}
                pyCode={`@module(\n    name="tax_module",\n    controllers=[TaxController],\n    providers=[]\n)\nclass TaxModule: pass\n\n@mcp_app(\n    module=TaxModule,\n    server=ServerConfig(name="tax-service", stateless=True)\n)\nclass App: pass`}
            />
        ),
    },
    {
        title: 'Step 4',
        content: (
            <PolyglotTimelineStep
                key="sdk-step-4"
                title="Test visually & deploy"
                description="Inspect tools, run guest sandbox scripts, and verify auth tokens in NitroStudio before deploying to serverless or Kubernetes."
                tsCode={`$ npx @nitrostack/cli dev\n# Connected to NitroStudio at http://localhost:4567/mcp-test-server`}
                pyCode={`$ nitrostack-py dev\n# Connected to Streamable HTTP transport at http://localhost:3000/mcp`}
            />
        ),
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
        <li className={cn("list-none", area)}>
            <div className="flex h-full flex-col gap-5 rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-5 transition-colors duration-300 hover:border-[#187CF4]/40 sm:p-7 dark:border-white/10 dark:bg-white/[0.02] dark:hover:border-[#05A3FD]/40">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-foreground/10 bg-foreground/[0.04] text-[#187CF4] dark:border-white/10 dark:bg-white/[0.05] dark:text-[#9BD0FF] [&_svg]:text-current">{icon}</span>
                <div className="space-y-2">
                    <h3 className="!text-xl !leading-snug font-bold tracking-tight text-foreground font-poppins">{title}</h3>
                    <p className="text-sm leading-relaxed text-foreground/60 dark:text-white/60 font-poppins">{description}</p>
                </div>
            </div>
        </li>
    );
}

export default function SDKPage() {
    return (
        <PageShell>
            <SdkLanguageProvider>
                <main className="font-poppins">
                    {/* ─── POLYGLOT SDK HERO ─── */}
                    <NitroSDKHero
                        titlePrefix="Build Production-Ready"
                        rotatingTexts={['MCP Servers', 'Code Mode Agents', 'TypeScript & Python', 'Stateless Tasks', 'Edge Gateways']}
                        description="The open-source polyglot framework for Model Context Protocol. Build in TypeScript or Python with Code Mode sandbox orchestration, stateless tasks, and zero-session edge scalability."
                        badgeText="NitroStack SDK • Polyglot TypeScript & Python"
                        ctaPrimary={{ text: "Get Started", href: "https://docs.nitrostack.ai" }}
                        ctaSecondary={{ text: "View on GitHub", href: "https://github.com/nitrocloudofficial/nitrostack" }}
                        customSnippet={<HeroInstallToggle />}
                        customPreview={<PolyglotCodeWindow />}
                    />

                    {/* ─── FLAGSHIP SPOTLIGHT: CODE MODE (EFFICIENCY IN NUMBERS) ─── */}
                    <CodeModeShowcase />

                    {/* ─── STATELESS ARCHITECTURE & ENTERPRISE SCALE ─── */}
                    <StatelessArchitectureBento />

                    {/* ─── WHY CHOOSE NITROSTACK SDK ─── */}
                    <section className="relative w-full bg-background py-14 sm:py-20 lg:py-24 border-t border-border/40" id="why-use">
                        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6">
                            <div className="mx-auto mb-10 flex max-w-3xl flex-col items-center text-center sm:mb-12">
                                <EyebrowPill>Architectural Advantage</EyebrowPill>
                                <h2 className="mt-5 text-balance font-poppins text-3xl font-bold leading-tight tracking-[-0.03em] text-foreground sm:text-4xl">
                                    Why Developers Choose NitroStack
                                </h2>
                                <p className="mt-4 max-w-xl font-poppins text-sm leading-relaxed text-foreground/60 sm:text-base dark:text-white/60">
                                    The patterns you already trust, the efficiency breakthroughs AI models demand, and the stateless cloud primitives enterprise production requires.
                                </p>
                            </div>
                            <ul className="mx-auto grid grid-cols-1 grid-rows-none gap-4 sm:gap-5 md:grid-cols-12 md:grid-rows-2 xl:grid-rows-2">
                                {whyUseData.map((item, index) => (
                                    <GridItem key={index} area={item.area} icon={item.icon} title={item.title} description={item.description} />
                                ))}
                            </ul>
                        </div>
                    </section>

                    {/* ─── GETTING STARTED TIMELINE ─── */}
                    <section className="relative w-full bg-background pt-14 sm:pt-20 lg:pt-24 pb-4 border-t border-border/40" id="steps">
                        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6">
                            <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
                                <EyebrowPill>Getting Started</EyebrowPill>
                                <h2 className="mt-5 text-balance font-poppins text-3xl font-bold leading-tight tracking-[-0.03em] text-foreground sm:text-4xl">
                                    From Zero to Production in Minutes
                                </h2>
                                <p className="mt-4 max-w-xl font-poppins text-sm leading-relaxed text-foreground/60 sm:text-base dark:text-white/60">
                                    Pick your language. Scaffold with one command. Run locally with hot reload and test in NitroStudio.
                                </p>
                            </div>
                        </div>
                        <Timeline data={timelineData} />
                    </section>

                    {/* ─── COMMUNITY + FINAL CTA ─── */}
                    <Community
                        title="Built by developers, for developers"
                        description="Join thousands of engineers building production-ready MCP servers with NitroStack. Early access, shared patterns, and a roadmap shaped by real usage."
                    />
                    <div className="w-full flex min-h-[45vh] items-center justify-center p-4">
                        <CallToAction
                            title="Your next MCP server starts here."
                            description="Open source. Polyglot TypeScript and Python. Code Mode and Stateless ready."
                            buttons={[
                                { text: "View Docs", href: "https://docs.nitrostack.ai", variant: "outline" },
                                { text: "Get Started", href: "https://docs.nitrostack.ai", variant: "default" },
                            ]}
                        />
                    </div>
                </main>
            </SdkLanguageProvider>
        </PageShell>
    );
}
