'use client';

import React from 'react';
import { Apple, Bot, Box, FileInput, LayoutGrid, Mic, Monitor, Network, PlayCircle } from 'lucide-react';
import Testimonials from '@/components/Testimonials';
import { StudioPanel } from '@/components/landing/panels';
import { Container, Eyebrow, Heading, Lead, Section, SmartLink, glowCard, plainCard } from '@/components/landing/primitives';
import type { ReleaseData } from '@/lib/releases';
import { track } from '@/lib/posthog';
import { cn } from '@/lib/utils';
import ProductPage, { type ProductPageData } from './ProductPage';
import { MiniCanvas, ServerTabs, Waveform } from './visuals';

const DATA: Omit<ProductPageData, 'primary'> = {
  key: 'studio',
  name: 'Studio',
  icon: Box,
  title: (
    <>
      See exactly what your <span className="text-[#1366D6]">MCP server</span> is doing
    </>
  ),
  lead: 'NitroStudio is the desktop IDE for MCP. Run every tool from a form, chat with your server through a real model, and trace each call on Ops Canvas before anything reaches production.',
  secondary: { label: 'Read the docs', href: 'https://docs.nitrostack.ai' },
  heroVisual: <StudioPanel />,
  heroLabel: 'NitroStudio',
  stats: [
    { value: 'macOS', label: 'Windows and Linux too' },
    { value: 'Free', label: 'Included with every plan' },
    { value: '7', label: 'Languages in voice mode' },
    { value: 'Any', label: 'MCP server, NitroStack or not' },
  ],
  statement: 'You would never ship an API you could not call from a test client. Your MCP server deserves the same: every tool, every prompt, every trace, in one window.',
  featuresTitle: 'An IDE built around tools, not files',
  featuresLead: 'Everything your MCP server exposes, visible and runnable, with the model in the loop.',
  features: [
    {
      icon: Network,
      title: 'Ops Canvas',
      body: 'A live graph of every model decision: which tools ran, in what order, with what input, and how long each took.',
      span: 4,
      highlight: true,
      visual: <MiniCanvas />,
    },
    {
      icon: Bot,
      title: 'Chat with tool calling',
      body: 'Talk to your server through OpenAI or Gemini and watch it pick tools the way your users will.',
      span: 2,
    },
    {
      icon: Monitor,
      title: 'Many servers at once',
      body: 'Tabs, a project switcher, and an All view. Each server keeps its own session.',
      span: 3,
      visual: <ServerTabs />,
    },
    {
      icon: Mic,
      title: 'Voice mode',
      body: 'Speech to text and natural voices in seven languages, for hands-free testing and accessibility.',
      span: 3,
      visual: <Waveform />,
    },
    { icon: PlayCircle, title: 'Run tools from forms', body: 'Inputs are generated from your schemas, so you can test without writing a client.', span: 2 },
    { icon: FileInput, title: 'Swagger and Postman import', body: 'Turn an existing API definition into a typed MCP server in minutes.', span: 2 },
    { icon: LayoutGrid, title: 'Widget preview', body: 'See the UI widgets your tools return exactly as a client will render them.', span: 2 },
  ],
  stepsTitle: 'Connect, run, trace',
  steps: [
    {
      title: 'Open your project',
      body: 'Point Studio at a local NitroStack project or any MCP server URL. It connects over stdio or Streamable HTTP.',
      file: 'terminal',
      code: `$ npx @nitrostack/cli dev
# Studio connected at http://localhost:4567

# or connect to any server
https://mcp.example.com/mcp`,
    },
    {
      title: 'Run a tool',
      body: 'Pick a tool, fill the generated form, and see the validated input and the raw response side by side.',
      file: 'search_orders · run',
      code: `// input
{ "customerId": "cus_812", "status": "open" }

// response · 142 ms
{
  "orders": [{ "id": "ord_4821", "total": 129.00 }]
}`,
    },
    {
      title: 'Chat and trace',
      body: 'Ask a question in chat. Ops Canvas draws each tool call the model made, with timings, so you can see why it answered the way it did.',
      file: 'Ops Canvas',
      code: `prompt     "Refund order 4821"
├─ get_order        84 ms   ✓
├─ check_policy     41 ms   ✓
└─ create_refund   212 ms   ✓
answer     "Refund of $129.00 issued"`,
    },
  ],
  enterpriseTitle: 'Test against production rules before production',
  enterpriseLead: 'Studio runs on your machine and talks to your servers directly.',
  enterprisePoints: [
    'Runs locally on your machine',
    'OAuth and API-key flows you can step through',
    'Inspect scopes and guard results per call',
    'Works with self-hosted servers',
    'Installers for macOS, Windows, and Linux',
    'Free on every NitroStack plan',
  ],
  faq: [
    { q: 'Is NitroStudio free?', a: 'Yes. Studio is free to download and is included with every NitroStack plan.' },
    { q: 'Does it work with MCP servers not built on NitroStack?', a: 'Yes. Studio connects to any MCP server over stdio or Streamable HTTP.' },
    { q: 'Which platforms are supported?', a: 'macOS (Apple silicon and Intel), Windows, and Linux.' },
    { q: 'Which models can I chat with?', a: 'Bring your own key for OpenAI or Google Gemini.' },
    { q: 'What is Ops Canvas?', a: 'A visual trace of a conversation: every tool call the model made, in order, with inputs, outputs, and timings.' },
  ],
  cta: { title: 'Download NitroStudio', body: 'Free for macOS, Windows, and Linux. Connect your first server in a minute.' },
  docsHref: 'https://docs.nitrostack.ai',
};

function Downloads({ release }: { release: ReleaseData }) {
  const items = [
    { os: 'macOS', note: 'Apple silicon and Intel', href: release.downloads.mac, icon: Apple, main: true },
    { os: 'Windows', note: '.exe installer, or .msi', href: release.downloads.windows, icon: Monitor },
    { os: 'Linux', note: '.deb, or AppImage', href: release.downloads.linux, icon: Box },
  ];
  return (
    <Section id="download">
      <Container>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <Eyebrow>Download</Eyebrow>
            <Heading className="mt-3">Get NitroStudio</Heading>
            <Lead className="mt-3">Version {release.version}, free on every plan.</Lead>
          </div>
          <SmartLink href="https://github.com/nitrocloudofficial/studio-releases/releases" className="text-sm text-[#1366D6] hover:underline">
            All releases
          </SmartLink>
        </div>
        <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {items.map((it) => {
            const Icon = it.icon;
            return (
              <li key={it.os}>
                <a
                  href={it.href}
                  onClick={() => track('studio_download_clicked', { source_page: '/studio', os: it.os, version: release.version })}
                  className={cn(it.main ? glowCard : plainCard, 'group flex items-center gap-4 p-6 transition-colors hover:border-[#187CF4]/40')}
                >
                  <span className={cn('flex h-11 w-11 items-center justify-center rounded-md', it.main ? 'bg-[#187CF4] text-white' : 'bg-[#187CF4]/10 text-[#1366D6] dark:text-[#7FB8FF]')}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="flex-1">
                    <span className="block text-[15px] font-medium text-foreground">Download for {it.os}</span>
                    <span className="block text-sm text-muted-foreground">{it.note}</span>
                  </span>
                  <span className="text-[#1366D6] transition-transform group-hover:translate-y-0.5">↓</span>
                </a>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}

export default function StudioProductPage({
  release,
  testimonials,
}: {
  release: ReleaseData;
  testimonials?: Array<{ author: { name: string; handle: string; avatar: string }; text: string; href?: string }>;
}) {
  const data: ProductPageData = { ...DATA, primary: { label: 'Download for free', href: '#download' } };
  return (
    <ProductPage data={data} afterFeatures={<Testimonials testimonials={testimonials} />}>
      <Downloads release={release} />
    </ProductPage>
  );
}
