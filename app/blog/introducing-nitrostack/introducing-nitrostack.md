---
title: Introducing NitroStack
description: The complete platform for building, testing, deploying, and shipping production-ready MCP servers — from first line of code to end-user experience.
date: 2026-03-07
author: NitroStack Team
label: Announcement
tags:
  - Announcement
  - Product
---

# Introducing NitroStack

**Mar 7, 2026** · *Announcement*

The complete platform for building, testing, deploying, and shipping production-ready MCP servers — from first line of code to end-user experience.

---

Today, we're publicly launching NitroStack — an end-to-end platform purpose-built for the Model Context Protocol. NitroStack gives developers everything they need to build MCP servers that are secure, scalable, and ready for real users: a batteries-included TypeScript SDK, a visual development environment, a serverless hosting platform, and a white-label AI chat client.

Our goal is simple: make it radically easier to go from an idea to a production MCP deployment that real people and AI agents can use.

## Why We Built This

The Model Context Protocol is one of the most promising standards to emerge in the AI ecosystem. It defines a universal way for AI assistants to connect with external tools, data sources, and services — replacing fragile, one-off integrations with a single, composable protocol.

But building a production MCP server today is harder than it should be. Developers face a long list of challenges: wiring up authentication, managing transports, handling long-running operations, writing test harnesses, containerizing for deployment, and building a frontend for end users to interact with. Each of these typically requires stitching together separate tools and libraries, with no cohesive workflow connecting them.

NitroStack addresses this by providing a unified platform across the entire lifecycle — from scaffolding your first tool to shipping a branded AI chat experience to your customers.

## The NitroStack Platform

NitroStack consists of four products, each designed to handle a distinct stage of the MCP development lifecycle. They work seamlessly together, but each can also be used independently.

*How it all fits together:* **NitroStack SDK** (Build MCP Servers) → **NitroStudio** (Test & Debug) → **NitroCloud** (Deploy & Scale) — with **NitroChat** (End-user AI chat interface) connecting to your deployed MCP servers.

### NitroStack SDK — Build

The SDK is a batteries-included TypeScript framework for building MCP servers. Inspired by the best patterns from modern backend frameworks, it uses a declarative, decorator-based programming model that lets you define tools, resources, and prompts with minimal boilerplate.

Out of the box, the SDK provides enterprise-grade authentication (JWT, OAuth 2.1 with PKCE, and API keys), a full request pipeline with guards, pipes, interceptors, and middleware, built-in caching and rate limiting, a hierarchical module system for organizing code, and a CLI for scaffolding projects and generating components.

One capability we're particularly excited about is **MCP Tasks** — support for long-running, asynchronous operations inside any tool. Tasks return immediately with a task ID and continue executing in the background, streaming progress updates to the client, supporting cooperative cancellation, and even requesting human input mid-flight. This unlocks workflows that were previously impossible within the synchronous request-response model.

The SDK also includes a **Widget system** that lets you link any tool to a React component for rich UI rendering — turning raw JSON responses into interactive, visual experiences.

### NitroStudio — Test & Debug

NitroStudio is a professional development environment purpose-built for MCP. It's the fastest way to test, debug, and understand what your MCP server is actually doing — without writing a single line of test code.

At its core is a full AI chat interface that can call your MCP tools in real time, combined with an MCP Inspector that lets you browse every tool, resource, prompt, and task your server exposes. The **Operations Canvas** visualizes the complete reasoning flow of the AI — every prompt, tool call, and result rendered as an interactive node graph — so you can see exactly how the model decided to use your tools.

Studio also includes a structured **Test Case** system for defining scenarios, expected tool calls, and argument validations. You can run tests individually or all at once, and track results across runs. Need tests fast? An AI-powered generator can auto-create scenario sets from your tool schemas.

Other highlights include multi-project support (connect to multiple MCP servers simultaneously), full voice interaction with support for seven languages, a widget gallery for previewing custom UIs, real-time log streaming, and health monitoring. Studio ships as a desktop app for macOS, with Windows and Linux support coming soon.

We also recently added **Generate MCP App** — a feature that lets you point Studio at any Swagger/OpenAPI URL or Postman Collection and automatically generate a fully scaffolded NitroStack MCP project. Combined with a **Marketplace** of pre-built MCP server integrations for popular products like GitHub, Figma, Linear, Jira, and more, it's never been faster to get connected.

### NitroCloud — Deploy & Scale

NitroCloud is a serverless hosting platform designed specifically for MCP workloads. It handles the entire deployment pipeline: install dependencies, build, containerize, push to a registry, deploy to Kubernetes, provision SSL certificates, and route traffic — all from a single command or a click in the dashboard.

Under the hood, NitroCloud runs on a combination of GCP Cloud Run (for the platform itself) and AWS EKS with Knative (for user workloads), with a Rust-based Pingora gateway handling rate limiting, API key validation, usage tracking, and response caching at the edge.

Projects scale to zero when idle and auto-scale up to meet demand, so you only pay for what you use. The platform supports custom domains with automatic HTTPS, GitHub-based deployments with optional auto-deploy on push, environment variable management with encryption at rest, full deployment history with instant rollback, and real-time monitoring with resource metrics, application logs, and health checks.

NitroCloud also includes built-in **team collaboration** — organizations with role-based access control (Owner, Admin, Member, Viewer), team invitations, and project-level permissions. Billing is handled through Stripe with Free, Pro, and Pro+ tiers.

### NitroChat — Ship

NitroChat solves the "last mile" problem for MCP servers. It's a production-ready, white-label AI chatbot client that connects to any MCP server via HTTP/SSE and gives your end users a beautiful, branded chat experience — without you having to build a frontend from scratch.

The interface supports multi-provider AI (OpenAI and Gemini today, with more coming), automatic tool execution and visualization, markdown rendering with syntax highlighting, and a comprehensive theming system with 11 customizable colors, custom logos, and injectable CSS. It's mobile-first, responsive, and optimized for production use with security headers, rate limiting, input sanitization, and CORS configuration.

NitroChat can be deployed standalone, via Docker, or as a fully managed service through NitroCloud — where you configure branding, connect your MCP server, and deploy with one click.

## The Developer Workflow

Here's what the full NitroStack workflow looks like in practice:

*From idea to production:* **1. Scaffold** (nitrostack init) → **2. Build** (Decorators & Modules) → **3. Test** (NitroStudio) → **4. Deploy** (NitroCloud) → **5. Ship** (NitroChat)

Scaffold a new project with the CLI. Define your tools, resources, and prompts using TypeScript decorators. Test everything visually in NitroStudio — chat with your tools, inspect the reasoning flow, run structured test cases. When you're ready, deploy to NitroCloud with a single command. Then configure a NitroChat instance to give your users a polished AI chat experience connected to your live MCP server.

Each step feeds naturally into the next. No context switching between unrelated tools. No glue code. No infrastructure yak-shaving.

## Getting Started

NitroStack is available today. Here's how to start:

- **Explore the SDK** — Visit [docs.nitrostack.ai](https://docs.nitrostack.ai) to read the guides, browse the API reference, and scaffold your first project.
- **Download NitroStudio** — Available now for macOS. Get the desktop app and start testing MCP servers visually.
- **Deploy on NitroCloud** — Sign up at [cloud.nitrostack.ai](https://cloud.nitrostack.ai/auth/login) to deploy your MCP servers with serverless hosting.
- **Star us on GitHub** — Follow our progress and contribute at [github.com/nitrocloudofficial/nitrostack](https://github.com/nitrocloudofficial/nitrostack).

### Product links

| Product | Description |
|--------|-------------|
| [NitroStack SDK](/sdk) | TypeScript framework for MCP — declarative decorators, enterprise auth, async tasks, widgets, and a full request pipeline. |
| [NitroStudio](/studio) | Visual MCP development environment — AI chat, MCP inspector, operations canvas, structured test cases, voice mode, and marketplace. |
| [NitroCloud](/cloud) | Serverless MCP hosting — one-click deployment, auto-scaling, custom domains, team collaboration, monitoring, and a Rust-based edge gateway. |
| [NitroChat](/nitrochat) | White-label AI chat client — production-ready chat interface with full branding, multi-provider AI, mobile-first design, and managed deployment. |

## Building the MCP Ecosystem Together

We believe the Model Context Protocol will fundamentally change how AI systems interact with the world. But protocols only matter when they're easy to build on. That's what NitroStack is for — removing the friction between having an idea for an AI-powered tool and putting it in front of real users.

This is just the beginning. We're actively working on expanding platform support, adding more AI providers, deepening cloud integrations, and growing the marketplace of pre-built MCP servers. We're building NitroStack as an open ecosystem, and we'd love for you to be part of it.

Whether you're an AI tool developer, an enterprise looking to expose internal systems to AI agents, or a startup building the next generation of intelligent applications — we invite you to build the future of context-aware AI with us.

---

**Next steps**

- [Read the Docs](https://docs.nitrostack.ai)
- [View on GitHub](https://github.com/nitrocloudofficial/nitrostack)
- [Sign Up for NitroCloud](https://cloud.nitrostack.ai/auth/login)
