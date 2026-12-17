'use client';

import React from 'react';
import { MessageSquare, Palette, PlugZap, Rocket, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { ChatPanel } from '@/components/landing/panels';
import { Container, Eyebrow, Heading, Lead, Section, SmartLink, ghostBtn, glowCard, primaryBtn } from '@/components/landing/primitives';
import { cn } from '@/lib/utils';
import ProductPage, { type ProductPageData } from './ProductPage';
import { BrandSwatches, GuardChain, StreamingReply } from './visuals';

const DEMO_URL = 'https://nitrochat-mcp-cloud-chat-69853e78-default.app.nitrocloud.ai/';
const DOCS_URL = 'https://docs.nitrostack.ai/docs/cloud/apps/chat';

const DATA: ProductPageData = {
  key: 'chat',
  name: 'Chat',
  icon: MessageSquare,
  title: (
    <>
      Put your MCP tools <span className="text-[#1366D6]">in front of customers</span>
    </>
  ),
  lead: 'NitroChat is a white-label AI chat client for your MCP servers. Your brand, your tools, streaming answers, and the security work already done. Deploy it in minutes instead of building a frontend for a quarter.',
  primary: { label: 'Try the live demo', href: DEMO_URL },
  secondary: { label: 'Read the docs', href: DOCS_URL },
  heroVisual: <ChatPanel />,
  heroLabel: 'support.acme.com',
  stats: [
    { value: '11', label: 'Brand color tokens' },
    { value: 'SSE', label: 'Streaming responses' },
    { value: '0', label: 'API keys in the browser' },
    { value: '1 click', label: 'Deploy on NitroCloud' },
  ],
  statement: 'An MCP server is only useful once someone can talk to it. For most customers, that means a chat window that looks like your product and never shows them a credential.',
  featuresTitle: 'The chat frontend you would build with three more engineers',
  featuresLead: 'A complete Next.js app that connects to your MCP server and is ready for customer traffic.',
  features: [
    {
      icon: Zap,
      title: 'Tool calls, streamed',
      body: 'Answers stream as they are written, with each tool call shown inline so customers can see what happened.',
      span: 4,
      highlight: true,
      visual: <StreamingReply />,
    },
    {
      icon: Palette,
      title: 'Your brand, not ours',
      body: 'Colors, logo, favicon, layout, and custom CSS.',
      span: 2,
      visual: <BrandSwatches />,
    },
    {
      icon: ShieldCheck,
      title: 'Security your users never see',
      body: 'Rate limiting, input sanitization, XSS protection, and security headers. API keys stay on the server.',
      span: 3,
      visual: <GuardChain steps={['Rate limit', 'Sanitize', 'Server key', 'MCP']} />,
    },
    {
      icon: PlugZap,
      title: 'Any MCP server',
      body: 'Point it at a NitroStack server or any MCP endpoint over HTTP or SSE.',
      span: 3,
    },
    { icon: Sparkles, title: 'OpenAI or Gemini', body: 'Choose the model behind the chat and switch without touching the UI.', span: 2 },
    { icon: MessageSquare, title: 'Works on any screen', body: 'Responsive from phone to desktop, in any modern browser.', span: 2 },
    { icon: Rocket, title: 'Deploy on NitroCloud', body: 'Ship with HTTPS, a custom domain, and autoscaling in one step.', span: 2 },
  ],
  stepsTitle: 'From MCP server to customer chat',
  steps: [
    {
      title: 'Point it at your server',
      body: 'Set the MCP endpoint and the model. Keys live in server-side environment variables.',
      file: '.env',
      code: `MCP_SERVER_URL=https://billing-mcp.nitrocloud.ai/mcp
LLM_PROVIDER=openai
OPENAI_API_KEY=sk-•••••••• # server only`,
    },
    {
      title: 'Make it yours',
      body: 'Set brand tokens, logo, and copy. Customers see your product, not ours.',
      file: 'brand.config.ts',
      code: `export const brand = {
  name: 'Acme Support',
  logo: '/acme.svg',
  colors: {
    primary: '#187CF4',
    background: '#0B1220',
  },
  welcome: 'Ask about any order.',
};`,
    },
    {
      title: 'Deploy',
      body: 'One click on NitroCloud, or run the Next.js app on your own hosting.',
      file: 'terminal',
      code: `$ git push origin main

deploy   ✓  live at https://support.acme.com`,
    },
  ],
  enterpriseTitle: 'Safe to put in front of your customers',
  enterpriseLead: 'NitroChat handles the parts of a public AI interface that are easy to get wrong.',
  enterprisePoints: [
    'Server-side API keys only',
    'Rate limiting per user',
    'Input sanitization and XSS protection',
    'Security headers by default',
    'Custom domain with HTTPS',
    'Runs on NitroCloud or your hosting',
  ],
  faq: [
    { q: 'What is NitroChat?', a: 'A white-label chat client for MCP servers. It is a Next.js app you brand and deploy so customers can use your MCP tools in a chat.' },
    { q: 'Do I need NitroCloud to use it?', a: 'No. You can deploy it on NitroCloud in one click or host the app yourself.' },
    { q: 'Which models does it support?', a: 'OpenAI and Google Gemini. The model is set on the server, so you can switch without changing the UI.' },
    { q: 'Can customers see my API keys?', a: 'No. Keys stay on the server. The browser only talks to your NitroChat backend.' },
    { q: 'How much can I customize?', a: 'Colors, logo, favicon, layout, copy, and custom CSS.' },
  ],
  cta: { title: 'Give your MCP server a frontend', body: 'White-label, secure, and live on your domain in minutes.' },
  docsHref: DOCS_URL,
};

function LiveDemo() {
  return (
    <Section id="demo">
      <Container>
        <div className={cn(glowCard, 'flex flex-col items-start justify-between gap-8 p-8 sm:p-12 lg:flex-row lg:items-center')}>
          <div className="max-w-xl">
            <Eyebrow>Live demo</Eyebrow>
            <Heading size="md" className="mt-3">
              Try a NitroChat deployment
            </Heading>
            <Lead className="mt-3">A real NitroChat app on NitroCloud, connected to a sample MCP server. Ask it something and watch the tool calls.</Lead>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <SmartLink href={DEMO_URL} className={primaryBtn}>
              Open the demo
            </SmartLink>
            <SmartLink href={DOCS_URL} className={ghostBtn}>
              Setup guide
            </SmartLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default function ChatProductPage() {
  return (
    <ProductPage data={DATA}>
      <LiveDemo />
    </ProductPage>
  );
}
