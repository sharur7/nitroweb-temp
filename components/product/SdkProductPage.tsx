'use client';

import React from 'react';
import { Boxes, Code2, Cpu, Gauge, Layers, Lock, Terminal } from 'lucide-react';
import { CodePanel } from '@/components/landing/panels';
import ProductPage, { type ProductPageData } from './ProductPage';
import { GuardChain, LanguagePair, TokenBars } from './visuals';

const DATA: ProductPageData = {
  key: 'sdk',
  name: 'SDK',
  icon: Code2,
  title: (
    <>
      Turn your APIs into <span className="text-[#1366D6]">typed MCP servers</span>
    </>
  ),
  lead: 'The open-source framework for production MCP in TypeScript and Python. Decorators, schemas, auth, and Code Mode are built in, so your team writes tools, not plumbing.',
  primary: { label: 'Start building free', href: 'https://docs.nitrostack.ai/quick-start' },
  secondary: { label: 'View on GitHub', href: 'https://github.com/nitrocloudofficial/nitrostack' },
  command: 'npx @nitrostack/cli init my-server',
  heroVisual: <CodePanel />,
  heroLabel: 'billing.tools.ts',
  stats: [
    { value: '2', label: 'Languages: TypeScript and Python' },
    { value: '98%', label: 'Fewer tokens with Code Mode' },
    { value: 'OAuth 2.1', label: 'Auth built in, not bolted on' },
    { value: 'Free', label: 'Open source, self-host anywhere' },
  ],
  statement: 'A demo MCP server is a weekend project. A server your security team signs off on needs schemas, auth, guards, and tests from the first commit.',
  featuresTitle: 'Everything a production MCP server needs',
  featuresLead: 'Patterns your engineers already know from NestJS and FastAPI, applied to the Model Context Protocol.',
  features: [
    {
      icon: Cpu,
      title: 'Code Mode orchestration',
      body: 'Models write a short script that chains your tools inside an isolated QuickJS sandbox. One round-trip instead of a dozen, and a fraction of the tokens.',
      span: 4,
      highlight: true,
      visual: <TokenBars />,
    },
    {
      icon: Terminal,
      title: 'TypeScript and Python',
      body: 'The same decorators, modules, and dependency injection in both languages, with Zod or Pydantic schemas.',
      span: 2,
      visual: <LanguagePair />,
    },
    {
      icon: Lock,
      title: 'Guards before every tool',
      body: 'OAuth 2.1, JWT, and API keys, with scopes, SSRF protection, and RFC 9207 checks on each request.',
      span: 3,
      visual: <GuardChain />,
    },
    {
      icon: Gauge,
      title: 'Stateless by default',
      body: 'Aligned with the latest MCP spec. No sticky sessions. Long tasks run on Redis or Postgres task stores.',
      span: 3,
    },
    { icon: Layers, title: 'Modules and DI', body: 'Group tools, resources, and prompts into modules with injectable services you can test.', span: 2 },
    { icon: Boxes, title: 'Widgets and resources', body: 'Return rich UI widgets and resources alongside tool results, previewed live in Studio.', span: 2 },
    { icon: Terminal, title: 'A CLI that scaffolds', body: 'Starter templates and hot reload from a single command.', span: 2 },
  ],
  stepsTitle: 'From empty folder to a tested server',
  steps: [
    {
      title: 'Scaffold a project',
      body: 'Pick TypeScript or Python and a starter template. Hot reload is on from the start.',
      file: 'terminal',
      code: `$ npx @nitrostack/cli init my-server
$ cd my-server && npm run dev

# Python
$ pip install nitrostack
$ nitrostack-py init my-server`,
    },
    {
      title: 'Declare a typed tool',
      body: 'Describe the input once. The SDK validates every call and generates the JSON schema for the model.',
      file: 'tax.tools.ts',
      code: `@Tool({
  name: 'calculate_tax',
  description: 'Compute regional tax',
  inputSchema: z.object({
    amount: z.number(),
    state: z.string().length(2),
  }),
})
async calculateTax(input) {
  return { tax: input.amount * 0.08 };
}`,
    },
    {
      title: 'Add auth and guards',
      body: 'Protect tools with OAuth 2.1 scopes and rate limits. Nothing runs before the guard passes.',
      file: 'app.module.ts',
      code: `@McpApp({
  auth: new OAuthProvider({ issuer: process.env.ISSUER }),
  transforms: [new CodeModeTransform({ timeoutMs: 15000 })],
  taskStore: new RedisTaskStore({ url: process.env.REDIS_URL }),
})
@Module({ controllers: [TaxController] })
export class AppModule {}`,
    },
    {
      title: 'Test in Studio, then deploy',
      body: 'Run every tool from a form in NitroStudio, then push to NitroCloud or any container host.',
      file: 'terminal',
      code: `$ npx @nitrostack/cli dev
# Studio connected at http://localhost:4567

$ git push origin main
# NitroCloud: build ✓  deploy ✓  live in 1.8s`,
    },
  ],
  enterpriseTitle: 'Open source you can put in front of a security review',
  enterpriseLead: 'The SDK runs in your infrastructure or on NitroCloud. Your code, your keys, your data.',
  enterprisePoints: [
    'OAuth 2.1 with PKCE, JWT, and API keys',
    'Per-tool scopes and guards',
    'SSRF and mix-up protection per request',
    'Sandboxed Code Mode with memory limits',
    'Structured logs and health checks',
    'Self-host or deploy on NitroCloud',
  ],
  faq: [
    { q: 'Is the NitroStack SDK free?', a: 'Yes. The SDK and CLI are open source. You pay only if you choose to host on NitroCloud.' },
    { q: 'Do I need to use NitroCloud?', a: 'No. A NitroStack server is a standard MCP server. Run it in Docker, Kubernetes, or any host that runs Node.js or Python.' },
    { q: 'Which MCP clients does it work with?', a: 'Any client that speaks MCP over Streamable HTTP or stdio, including Claude, ChatGPT, Cursor, and your own agents.' },
    { q: 'What is Code Mode?', a: 'Instead of calling tools one by one, the model writes a short script that calls several tools in a sandbox. It cuts round-trips and token use on multi-step tasks.' },
    { q: 'Can I turn an existing API into an MCP server?', a: 'Yes. Import a Swagger or Postman file in NitroStudio to generate typed tools, then edit them like any other code.' },
  ],
  cta: { title: 'Your next MCP server starts here', body: 'Scaffold in one command, test in Studio, and deploy when you are ready.' },
  docsHref: 'https://docs.nitrostack.ai/quick-start',
};


export default function SdkProductPage() {
  return <ProductPage data={DATA} />;
}
