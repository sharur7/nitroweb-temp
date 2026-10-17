"use client";

import React from 'react';
import { EyebrowPill } from '@/components/ui/eyebrow-pill';
import {
    Server,
    Network,
    ShieldCheck,
    Layers,
    Clock,
    Binary
} from 'lucide-react';

interface BentoCardProps {
    title: string;
    badge: string;
    description: string;
    icon: React.ReactNode;
    codePreview?: string;
    bulletPoints?: string[];
    className?: string;
}

function BentoCard({ title, badge, description, icon, codePreview, bulletPoints, className = "" }: BentoCardProps) {
    return (
        <div className={`flex min-w-0 flex-col justify-between border-t border-foreground/10 pt-6 dark:border-white/10 ${className}`}>
            <div>
                <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-foreground/10 bg-foreground/[0.04] text-[#187CF4] dark:border-white/10 dark:bg-white/[0.05] dark:text-[#9BD0FF] [&_svg]:h-4 [&_svg]:w-4">
                        {icon}
                    </span>
                    <span className="truncate rounded-full border border-foreground/10 px-2.5 py-0.5 font-mono text-[11px] text-foreground/60 dark:border-white/10 dark:text-white/60">
                        {badge}
                    </span>
                </div>
                <h3 className="!text-xl !leading-snug font-bold font-poppins text-foreground mb-2">
                    {title}
                </h3>
                <p className="text-sm text-foreground/60 dark:text-white/60 font-poppins leading-relaxed mb-4">
                    {description}
                </p>

                {bulletPoints && (
                    <ul className="space-y-2 mb-6 font-poppins text-[13px] text-foreground/60 dark:text-white/60">
                        {bulletPoints.map((pt, i) => (
                            <li key={i} className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#187CF4] dark:bg-[#05A3FD] mt-1.5 shrink-0" />
                                <span>{pt}</span>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            {codePreview && (
                <div className="relative min-w-0 overflow-x-auto rounded-xl border border-border/70 bg-[#0B0D13] p-4 font-mono text-[13px] leading-relaxed text-white/85">
                    <pre className="whitespace-pre">{codePreview}</pre>
                </div>
            )}
        </div>
    );
}

export default function StatelessArchitectureBento() {
    return (
        <section className="relative w-full bg-background py-14 sm:py-20 lg:py-24 border-t border-border/40" id="architecture">
            <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6">
                {/* Header */}
                <div className="mx-auto mb-10 flex max-w-3xl flex-col items-center text-center sm:mb-12">
                    <EyebrowPill>MCP 2026-07-28 Spec Ready</EyebrowPill>
                    <h2 className="mt-5 text-balance font-poppins text-3xl font-bold leading-tight tracking-[-0.03em] text-foreground sm:text-4xl">
                        Engineered for Stateless Scale &amp; Enterprise Security
                    </h2>
                    <p className="mt-4 max-w-2xl font-poppins text-sm leading-relaxed text-foreground/60 sm:text-base dark:text-white/60">
                        Say goodbye to sticky TCP sessions and hanging SSE streams. NitroStack brings horizontally scalable cloud architecture to the Model Context Protocol.
                    </p>
                </div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 gap-y-10 md:grid-cols-2 md:gap-x-10 md:gap-y-14 lg:gap-x-16">
                    {/* Card 1: Stateless by Default */}
                    <BentoCard
                        title="Stateless by Default"
                        badge="MCP 2026-07-28"
                        description="Zero session headers (Mcp-Session-Id eliminated). Any server replica can answer any tool call, enabling horizontal autoscaling across Kubernetes, serverless, and edge runtimes."
                        icon={<Server className="w-5 h-5" />}
                        bulletPoints={[
                            "No sticky load balancing or session affinity needed",
                            "Deploys seamlessly on AWS Lambda, Cloudflare, or Docker",
                            "Zero memory bloat from dangling TCP connections"
                        ]}
                        codePreview={`// Atomic per-request evaluation
POST /mcp HTTP/1.1
Content-Type: application/json
Authorization: Bearer <jwt>

{ "jsonrpc": "2.0", "method": "tools/call", ... }`}
                    />

                    {/* Card 2: Background Tasks Engine */}
                    <BentoCard
                        title="Background Tasks Engine"
                        badge="SEP-2663 Tasks"
                        description="Long-running operations decoupled from HTTP connection lifetimes. Pluggable TaskStore backends coordinate async executions across distributed nodes."
                        icon={<Clock className="w-5 h-5" />}
                        bulletPoints={[
                            "Pluggable stores: Redis, PostgreSQL, DynamoDB, Memory",
                            "Survives pod restarts and load balancer re-routing",
                            "Standardized task polling and status elicitation"
                        ]}
                        codePreview={`@Tool({ name: 'process_dataset' })
async process(input, ctx: ExecutionContext) {
  return ctx.taskManager.startTask({
    status: 'working',
    statusMessage: 'Processing 100k items...'
  });
}`}
                    />

                    {/* Card 3: Edge Caching & Header Routing */}
                    <BentoCard
                        title="Edge Caching & Zero-Body Routing"
                        badge="SEP-2549 & SEP-2243"
                        description="Cache discovery metadata at edge CDNs for ~2ms responses. Enterprise API gateways inspect Mcp-Method and Mcp-Name headers without JSON body parsing."
                        icon={<Network className="w-5 h-5" />}
                        bulletPoints={[
                            "Sub-2ms server/discover via CDN cache hints",
                            "Rate-limit individual expensive tools at gateway layer",
                            "Envoy, Kong, and AWS ALB native header routing"
                        ]}
                        codePreview={`Mcp-Method: tools/call
Mcp-Name: financial_summary
Cache-Control: public, max-age=300`}
                    />

                    {/* Card 4: Polyglot Parity */}
                    <BentoCard
                        title="Polyglot: TypeScript & Python"
                        badge="Dual Ecosystem"
                        description="Complete architectural parity between TypeScript and Python. Choose your team's preferred language with zero compromise on features or developer experience."
                        icon={<Binary className="w-5 h-5" />}
                        bulletPoints={[
                            "TypeScript: Zod schemas, NestJS-inspired decorators",
                            "Python: Pydantic v2 models, uv lockfiles, nitrostack-py CLI",
                            "Automated agent skills scaffolding (.cursor, .claude)"
                        ]}
                        codePreview={`# Python CLI
$ pip install nitrostack
$ nitrostack-py init my-server --template python-starter

# TypeScript CLI
$ npx @nitrostack/cli init my-server --preset code-mode`}
                    />

                    {/* Card 5: Defense-in-Depth Auth */}
                    <BentoCard
                        title="Defense-in-Depth Security"
                        badge="OAuth 2.1 & CIMD"
                        description="Zero-trust authentication evaluated per request. Client ID Metadata Documents (CIMD) eliminate dynamic client registration sprawl with strict anti-mixup protection."
                        icon={<ShieldCheck className="w-5 h-5" />}
                        bulletPoints={[
                            "RFC 9207 Issuer Anti-Mixup & JWKS validation",
                            "SSRF protection on external resource resolvers",
                            "Declarative @Guard decorators protecting sensitive tools"
                        ]}
                        codePreview={`@UseGuards(OAuthGuard)
@Tool({ name: 'transfer_funds' })
async transfer(input, ctx: ExecutionContext) {
  // Verified user claims in ctx.auth
}`}
                    />

                    {/* Card 6: Transforms Pipeline Engine */}
                    <BentoCard
                        title="Transforms Pipeline Engine"
                        badge="Extensible Lifecycle"
                        description="Intercept tools/list and tools/call requests. Dynamically reshape catalogs, gate tenant-specific capabilities, or attach BM25 semantic discovery."
                        icon={<Layers className="w-5 h-5" />}
                        bulletPoints={[
                            "BM25SearchTransform for progressive tool discovery",
                            "VisibilityTransform for tenant or role capability gating",
                            "CodeModeTransform for sandboxed QuickJS execution"
                        ]}
                        codePreview={`@McpApp({
  transforms: [
    new VisibilityTransform(),
    new CodeModeTransform({ workerPoolSize: 4 })
  ]
})`}
                    />
                </div>
            </div>
        </section>
    );
}
