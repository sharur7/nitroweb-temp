import React from 'react';
import { FeatureShowcase } from '@/components/ui/feature-showcase';
import MacCodeWindow from '@/components/ui/mac-code-window';
import SDKWidgetCode from '@/components/ui/sdk-widget-code';
import StudioDiagram from '@/components/ui/studio-diagram';
import CloudPin from '@/components/ui/cloud-pin';
import ChatPreview from '@/components/ui/chat-preview';

const Products = () => {
    return (
        <div id="products">
            {/* NitroStack SDK , text left, visual right , 2 tabs */}
            <FeatureShowcase
                eyebrow="Framework"
                title="NitroStack SDK"
                description="TypeScript and Python SDKs for production MCP servers. Declarative tools, Zod or Pydantic validation, and enterprise auth: ship your first MCP tool in minutes."
                stats={["TypeScript & Python", "Schema Validation", "Open Source"]}
                reverse={false}
                steps={[
                    {
                        id: "sdk-1",
                        title: "Declarative API",
                        text: "Define tools, resources, and prompts in TypeScript with Zod, or in Python with Pydantic. Both SDKs generate JSON schemas and validate inputs, so you keep type safety in either language."
                    },
                    {
                        id: "sdk-2",
                        title: "Enterprise Auth Built In",
                        text: "JWT, OAuth 2.1 with PKCE, and API Key modules. Guards, pipes, and exception filters: production-grade security without custom auth code."
                    },
                    {
                        id: "sdk-3",
                        title: "Production-Grade DX",
                        text: "Hot reload, CLI generators, starter templates. Caching, rate limiting, and health checks built in. Ship fast without sacrificing reliability."
                    }
                ]}
                tabs={[
                    {
                        value: "sdk-code",
                        label: "Core SDK",
                        component: <MacCodeWindow />
                    },
                    {
                        value: "sdk-cli",
                        label: "CLI",
                        component: <MacCodeWindow
                            filename="nitro.config.ts"
                            code={`export default {
  name: 'my-mcp-server',
  version: '1.0.0',
  template: 'typescript-starter',
  commands: {
    dev: 'nitro dev',
    generate: 'nitro generate',
    deploy: 'nitro deploy'
  },
  dependencies: [
    '@nitrostack/core',
    '@nitrostack/cli'
  ]
};`}
                        />
                    },
                    {
                        value: "sdk-widgets",
                        label: "UI widget",
                        component: <SDKWidgetCode />
                    }
                ]}
                panelMinHeight={428}
                className="border-t border-border/50"
                ctaHref="/sdk"
                secondaryCtaLabel="Read docs"
                secondaryCtaHref="https://docs.nitrostack.ai"
            />

            {/* NitroStudio , visual left, text right , standalone visual */}
            <FeatureShowcase
                eyebrow="Developer Tools"
                title="NitroStudio"
                description="Professional desktop IDE for MCP development. Visual inspector, AI chat, Ops Canvas, and voice mode: complete visibility into your MCP stack."
                stats={["Visual Testing", "Ops Canvas", "Voice Mode"]}
                reverse={true}
                steps={[
                    {
                        id: "studio-1",
                        title: "Visual Tool Testing",
                        text: "Browse tools, resources, and prompts with schema visualization. Form-based execution and widget preview: test your entire MCP stack without writing test code."
                    },
                    {
                        id: "studio-2",
                        title: "AI Reasoning Visualization",
                        text: "Ops Canvas maps every AI decision: tool calls, execution order, latency. Full audit trail and performance visibility for developers and enterprise teams."
                    },
                    {
                        id: "studio-3",
                        title: "API to MCP Conversion",
                        text: "Paste a Swagger URL or Postman collection and generate a complete MCP server. Connect to GitHub, Figma, or Linear through the built-in Marketplace."
                    }
                ]}
                tabs={[
                    {
                        value: "studio-visual",
                        label: "Architecture",
                        component: <StudioDiagram />
                    }
                ]}
                panelMinHeight={588}
                className="bg-background/40 border-t border-border/50"
                containerClassName="pb-2 md:pb-4"
                ctaHref="/studio"
                hideCardBorder
            />

            {/* NitroCloud , text left, visual right , standalone visual */}
            <FeatureShowcase
                eyebrow="Infrastructure"
                title="NitroCloud"
                description="Serverless MCP hosting with automatic scaling, custom domains, and enterprise security. Deploy from GitHub in seconds with zero DevOps overhead."
                stats={["< 2s Boot", "Scale-to-Zero", "Auto SSL"]}
                reverse={false}
                steps={[
                    {
                        id: "cloud-1",
                        title: "One-Click Deployment",
                        text: "Connect GitHub, select a branch, push. Automatic containerization, Knative rollout, and instant rollback: no Dockerfiles or YAML required."
                    },
                    {
                        id: "cloud-2",
                        title: "Auto-Scaling Infrastructure",
                        text: "Scale from zero to thousands of instances automatically. Pay for milliseconds of compute, not idle servers. Enterprise reliability at startup costs."
                    },
                    {
                        id: "cloud-3",
                        title: "Enterprise Security & Compliance",
                        text: "AES-256 encrypted secrets, JWT rotation, RBAC, and custom domains with Let's Encrypt. Compliance-ready infrastructure from day one."
                    }
                ]}
                tabs={[
                    {
                        value: "cloud-visual",
                        label: "Deploy",
                        component: <CloudPin />
                    }
                ]}
                panelMinHeight={686}
                className="border-t border-border/50"
                containerClassName="pt-2 md:pt-4"
                ctaHref="/cloud"
                secondaryCtaLabel="Sign up"
                secondaryCtaHref="https://cloud.nitrostack.ai/auth/login"
                hideCardBorder
            />

            {/* NitroChat , visual left, text right , standalone visual */}
            <FeatureShowcase
                eyebrow="Interface"
                title="NitroChat"
                description="White-label AI chat client for MCP servers. Production-ready with full branding control, enterprise security, and multi-provider AI support."
                stats={["White-Label", "Multi-Provider", "Enterprise-Ready"]}
                reverse={true}
                steps={[
                    {
                        id: "chat-1",
                        title: "Production Chat Frontend",
                        text: "Pre-built Next.js application that connects to any MCP server via HTTP/SSE. Automatic tool execution, real-time streaming, and responsive design."
                    },
                    {
                        id: "chat-2",
                        title: "Complete White-Label Branding",
                        text: "11 color tokens, custom CSS, logo, favicon, and layout control. Enterprise and customer-facing deployments with your brand identity."
                    },
                    {
                        id: "chat-3",
                        title: "Multi-Provider AI",
                        text: "OpenAI and Gemini with a single config change. Server-side API key management and rate limiting ensure enterprise-grade security."
                    }
                ]}
                tabs={[
                    {
                        value: "chat-visual",
                        label: "Live Chat",
                        component: <ChatPreview />
                    }
                ]}
                className="bg-background/40 border-t border-y border-border/50"
                ctaHref="/nitrochat"
                ctaLabel="Learn more"
            />
        </div>
    );
};

export default Products;
