export type Advantage = "nitrostack" | "theirs" | "even";

export type ComparisonRow = {
  label: string;
  nitro: string;
  theirs: string;
  advantage: Advantage;
};

export type Competitor = {
  slug: string;
  name: string;
  segment: string;
  summary: string;
  headline: string;
  lede: string;
  reasons: { title: string; nitro: string; theirs: string }[];
  rows: ComparisonRow[];
  limitations: { title: string; body: string }[];
  switchFrom: string;
  faq: { q: string; a: string };
};

export const segments = [
  "Build the server",
  "Turn an API into a server",
  "Host the server",
  "A catalog of other tools",
] as const;

export const competitors: Competitor[] = [
  {
    slug: "official-sdk",
    name: "Official MCP SDK",
    segment: "Build the server",
    summary: "The protocol library. You still assemble transport, auth, testing, and a host.",
    headline: "The official SDK, with the product around it.",
    lede: "The official MCP SDK is the right library for the protocol. NitroStack is the path from a tool written in TypeScript or Python to a server you can try and host.",
    reasons: [
      {
        title: "The rest of the server is included",
        nitro: "Scaffold, tools, Studio, and Cloud are one product.",
        theirs: "You wire the transport, the auth, and the host yourself.",
      },
      {
        title: "Try a call before it is public",
        nitro: "NitroStudio runs the tool and shows the result.",
        theirs: "You bring your own client.",
      },
      {
        title: "A long tool list has an answer",
        nitro: "Code Mode keeps the catalog off the conversation.",
        theirs: "The SDK does not include a Code Mode product.",
      },
    ],
    rows: [
      { label: "What you are buying", nitro: "SDK, Studio, and Cloud", theirs: "The protocol library", advantage: "nitrostack" },
      { label: "Language", nitro: "TypeScript and Python", theirs: "TypeScript, Python, and other official languages", advantage: "theirs" },
      { label: "Where the server comes from", nitro: "Your team writes the tools", theirs: "Your team writes the tools, and the plumbing", advantage: "nitrostack" },
      { label: "Try a call", nitro: "NitroStudio", theirs: "A client you choose", advantage: "nitrostack" },
      { label: "Hosting", nitro: "NitroCloud, or your own host", theirs: "You host it", advantage: "nitrostack" },
      { label: "Code Mode", nitro: "Included, off until you turn it on", theirs: "Not part of the SDK", advantage: "nitrostack" },
      { label: "Open source", nitro: "SDK, CLI, and widgets", theirs: "The SDK is open source", advantage: "even" },
    ],
    limitations: [
      {
        title: "You want the reference implementation",
        body: "If the job is to follow the spec exactly and assemble everything else in-house, start with the official SDK. It is the reference, and it covers more languages than NitroStack.",
      },
      {
        title: "The server is a small internal script",
        body: "A handful of tools on a machine you already operate does not need Studio or Cloud. Leave the extra product off.",
      },
    ],
    switchFrom: "Keep the tool behavior. Replace the plumbing you assembled around the official SDK.",
    faq: {
      q: "Do I have to throw away a server built on the official SDK?",
      a: "No. The POC is a look at whether NitroStack should own the path from the tool to the host. The protocol stays MCP either way.",
    },
  },
  {
    slug: "fastmcp",
    name: "FastMCP",
    segment: "Build the server",
    summary: "The Python framework most teams start with, plus Prefect’s hosted path.",
    headline: "The FastMCP alternative when the server is not only Python.",
    lede: "FastMCP is the usual way to write an MCP server in Python. NitroStack covers TypeScript and Python, then adds a place to try the call and a place to host it.",
    reasons: [
      {
        title: "The team is not locked to one language",
        nitro: "TypeScript or Python, in the same product.",
        theirs: "Python. A second language means a second stack.",
      },
      {
        title: "Someone can try the tool without a public URL",
        nitro: "NitroStudio is that place.",
        theirs: "You bring a client, then host it yourself or on Prefect Horizon.",
      },
      {
        title: "The catalog can stay out of the prompt",
        nitro: "Code Mode is part of the server.",
        theirs: "FastMCP 3.1 has a Python Code Mode transform. It is their feature, in Python.",
      },
    ],
    rows: [
      { label: "What you are buying", nitro: "SDK, Studio, and Cloud", theirs: "A Python framework, and a separate host", advantage: "nitrostack" },
      { label: "Language", nitro: "TypeScript and Python", theirs: "Python", advantage: "nitrostack" },
      { label: "Where the server comes from", nitro: "Tools your team writes", theirs: "Python functions your team writes", advantage: "even" },
      { label: "Try a call", nitro: "NitroStudio", theirs: "A client you choose", advantage: "nitrostack" },
      { label: "Hosting", nitro: "NitroCloud, or your own host", theirs: "You host it, or Prefect Horizon", advantage: "even" },
      { label: "Code Mode", nitro: "On when the tool list gets expensive", theirs: "A Python transform in FastMCP 3.1", advantage: "even" },
      { label: "Open source", nitro: "SDK, CLI, and widgets", theirs: "The framework is open source", advantage: "even" },
    ],
    limitations: [
      {
        title: "The whole team is Python",
        body: "Stay on FastMCP if Python is the only language and the framework’s examples are what the team already knows. Prefect’s adoption numbers are theirs, not a NitroStack measurement.",
      },
      {
        title: "You already deploy with Prefect",
        body: "Prefect Horizon, formerly FastMCP Cloud, is the hosted path for FastMCP servers. If that deploy is already in production, moving is a project, not a toggle.",
      },
    ],
    switchFrom: "Keep the Python tools. The question is whether Studio and Cloud should replace the client and the host you bolted on.",
    faq: {
      q: "Is FastMCP’s Code Mode the same product?",
      a: "Same idea, their box. FastMCP 3.1 ships it as a Python transform. NitroStack turns it on inside your server when the tool list itself is the cost.",
    },
  },
  {
    slug: "mastra",
    name: "Mastra",
    segment: "Build the server",
    summary: "A TypeScript agent framework that can also speak MCP.",
    headline: "The Mastra alternative when the product is the server.",
    lede: "Mastra is where a TypeScript team builds the agent: workflows, memory, and tools. NitroStack is where that team builds the MCP server, tries it, and hosts it.",
    reasons: [
      {
        title: "The server is the thing you are selling",
        nitro: "The SDK is for the server your customers connect to.",
        theirs: "MCP is one way an agent reaches tools. The product is the agent.",
      },
      {
        title: "Python is allowed",
        nitro: "The server can be TypeScript or Python.",
        theirs: "The framework is TypeScript.",
      },
      {
        title: "Hosting is part of the offer",
        nitro: "NitroCloud deploys the server.",
        theirs: "Mastra Cloud is a separate product for the agent.",
      },
    ],
    rows: [
      { label: "What you are buying", nitro: "An MCP server product", theirs: "An agent framework", advantage: "nitrostack" },
      { label: "Language", nitro: "TypeScript and Python", theirs: "TypeScript", advantage: "nitrostack" },
      { label: "Where the server comes from", nitro: "Tools your team writes", theirs: "An MCP server beside the agent", advantage: "even" },
      { label: "Try a call", nitro: "NitroStudio", theirs: "Mastra Studio, for the agent", advantage: "nitrostack" },
      { label: "Hosting", nitro: "NitroCloud", theirs: "Mastra Cloud, priced separately", advantage: "even" },
      { label: "Code Mode", nitro: "Included when the catalog is the cost", theirs: "Not the job of the framework", advantage: "nitrostack" },
      { label: "Open source", nitro: "SDK, CLI, and widgets", theirs: "The framework is open source", advantage: "even" },
    ],
    limitations: [
      {
        title: "You are building the agent",
        body: "If the work is workflows, memory, and evals in TypeScript, Mastra is that product. NitroStack does not replace an agent framework. Their own guide is the right place to judge the agent side: https://mastra.ai/articles/ai-agent-framework",
      },
    ],
    switchFrom: "Leave the agent where it is. Move the MCP server your customers connect to.",
    faq: {
      q: "Can a Mastra agent call a NitroStack server?",
      a: "Yes. The server speaks MCP. The agent can stay on Mastra and connect to the server like any other client.",
    },
  },
  {
    slug: "speakeasy",
    name: "Speakeasy",
    segment: "Turn an API into a server",
    summary: "Generates a hosted MCP server from an OpenAPI document, and runs a gateway.",
    headline: "The Speakeasy alternative for a server your team writes.",
    lede: "Speakeasy generates an MCP server from your API spec and can host it, including a gateway for employees. NitroStack is for the team that writes the tools, tries them, and hosts the server.",
    reasons: [
      {
        title: "The tools are code, not a generated file",
        nitro: "Your team writes them in TypeScript or Python.",
        theirs: "The server is generated from the OpenAPI document.",
      },
      {
        title: "A person can try one call",
        nitro: "NitroStudio, before the server has a public URL.",
        theirs: "The control plane is the place you manage the generated server.",
      },
      {
        title: "Customers and the host are the same product",
        nitro: "NitroCloud is the host for the server you wrote.",
        theirs: "Speakeasy hosts the generated server and the employee gateway.",
      },
    ],
    rows: [
      { label: "What you are buying", nitro: "A server you write, then host", theirs: "A server generated from the spec, then hosted", advantage: "even" },
      { label: "Language", nitro: "TypeScript and Python", theirs: "Generated TypeScript, plus their control plane", advantage: "nitrostack" },
      { label: "Where the server comes from", nitro: "Tool code", theirs: "Your OpenAPI document", advantage: "even" },
      { label: "Try a call", nitro: "NitroStudio", theirs: "Their hosted control plane", advantage: "nitrostack" },
      { label: "Hosting", nitro: "NitroCloud, or your own host", theirs: "Hosted by Speakeasy", advantage: "even" },
      { label: "Employee gateway", nitro: "Not the product", theirs: "Yes. IdP sign-in, team access, tool logs", advantage: "theirs" },
      { label: "Open source", nitro: "SDK, CLI, and widgets", theirs: "The generator and control plane are their platform", advantage: "nitrostack" },
    ],
    limitations: [
      {
        title: "The spec is the source of truth",
        body: "If every tool should appear because an endpoint exists, Speakeasy is built for that. Their own roundup of hosted platforms is the place to read how they describe the gateway: https://www.speakeasy.com/blog/best-hosted-mcp-platforms",
      },
      {
        title: "Employees need one gateway",
        body: "Sign-in through your identity provider, team access, and a log of tool calls are the Speakeasy gateway. NitroStack does not replace that internal control plane.",
      },
    ],
    switchFrom: "Keep the API. Decide whether the MCP server should be generated from the spec or written as tools.",
    faq: {
      q: "Can NitroStack generate a server from OpenAPI?",
      a: "NitroStudio can scaffold tools from a Swagger URL or a Postman collection. The result is a project your team owns, not a server that stays generated on someone else’s control plane.",
    },
  },
  {
    slug: "stainless",
    name: "Stainless",
    segment: "Turn an API into a server",
    summary: "Generates SDKs and an MCP server from an API specification.",
    headline: "The Stainless alternative when you write the tools.",
    lede: "Stainless turns an API specification into client SDKs and an MCP server. NitroStack starts from the tools your team writes, in TypeScript or Python.",
    reasons: [
      {
        title: "The server is a product, not an export",
        nitro: "You write the tools, try them, and host them.",
        theirs: "The server is generated from the spec, next to the SDKs.",
      },
      {
        title: "Both languages, on purpose",
        nitro: "TypeScript or Python.",
        theirs: "Generation is the workflow. The spec decides the shape.",
      },
      {
        title: "Code Mode is there when the list grows",
        nitro: "Turn it on when the catalog is the cost.",
        theirs: "A generated tool per operation is the default shape.",
      },
    ],
    rows: [
      { label: "What you are buying", nitro: "SDK, Studio, and Cloud", theirs: "Generated SDKs and a generated MCP server", advantage: "even" },
      { label: "Language", nitro: "TypeScript and Python", theirs: "Whatever the generator emits", advantage: "nitrostack" },
      { label: "Where the server comes from", nitro: "Tool code", theirs: "The API specification", advantage: "even" },
      { label: "Try a call", nitro: "NitroStudio", theirs: "You use their hosted preview or a client", advantage: "nitrostack" },
      { label: "Hosting", nitro: "NitroCloud, or your own host", theirs: "Their managed host, or a runtime you pick", advantage: "even" },
      { label: "Code Mode", nitro: "Included", theirs: "Not the center of the product", advantage: "nitrostack" },
      { label: "Open source", nitro: "SDK, CLI, and widgets", theirs: "A commercial generator", advantage: "nitrostack" },
    ],
    limitations: [
      {
        title: "You already generate SDKs from the spec",
        body: "If Stainless is how the API ships client libraries, generating the MCP server from the same spec is the consistent choice. A Speakeasy write-up compares that generator approach: https://www.speakeasy.com/blog/comparison-mcp-server-generators",
      },
    ],
    switchFrom: "Keep the API spec for the SDKs. Write the MCP tools where the behavior is not a one-to-one endpoint.",
    faq: {
      q: "Should the MCP server match every endpoint?",
      a: "Only when every endpoint is a tool a customer should call. A written server can expose the few operations an agent should actually use.",
    },
  },
  {
    slug: "postman",
    name: "Postman",
    segment: "Turn an API into a server",
    summary: "The collection your API team already runs. MCP is an export of that collection.",
    headline: "The Postman alternative when MCP is the product.",
    lede: "Postman is where the API collection lives. NitroStack is where the MCP server lives, from the tools through a test to a host.",
    reasons: [
      {
        title: "The collection is not the server",
        nitro: "The server is a project your team maintains.",
        theirs: "The collection is the source. MCP is another way to call it.",
      },
      {
        title: "Customers get a host",
        nitro: "NitroCloud, with a URL that is the product.",
        theirs: "Postman is the workspace for the people who own the API.",
      },
      {
        title: "You can still start from the collection",
        nitro: "NitroStudio imports a Postman collection into a scaffold.",
        theirs: "The collection stays in Postman.",
      },
    ],
    rows: [
      { label: "What you are buying", nitro: "An MCP server product", theirs: "An API workspace", advantage: "nitrostack" },
      { label: "Language", nitro: "TypeScript and Python", theirs: "The collection, not a language", advantage: "nitrostack" },
      { label: "Where the server comes from", nitro: "Tools, or a collection import", theirs: "The collection", advantage: "even" },
      { label: "Try a call", nitro: "NitroStudio", theirs: "Postman", advantage: "even" },
      { label: "Hosting", nitro: "NitroCloud", theirs: "Not an MCP host", advantage: "nitrostack" },
      { label: "Code Mode", nitro: "Included", theirs: "Not the product", advantage: "nitrostack" },
      { label: "Open source", nitro: "SDK, CLI, and widgets", theirs: "A commercial API platform", advantage: "nitrostack" },
    ],
    limitations: [
      {
        title: "The job is still API testing",
        body: "If the team lives in collections, environments, and monitors, Postman should stay. NitroStack does not replace an API workspace.",
      },
    ],
    switchFrom: "Export the calls the agent should have. Import the collection, then own the server.",
    faq: {
      q: "Can we import the collection we already have?",
      a: "Yes. NitroStudio takes a Postman collection and scaffolds a NitroStack project from the endpoints you select.",
    },
  },
  {
    slug: "cloudflare",
    name: "Cloudflare",
    segment: "Host the server",
    summary: "Write a Worker, host it on their edge, and use the Code Mode they named.",
    headline: "The Cloudflare alternative when the server is the product.",
    lede: "Cloudflare is where a Worker already runs. NitroStack is the product for building the MCP server, trying a call, and hosting it, in TypeScript or Python.",
    reasons: [
      {
        title: "You are not writing a Worker to get a URL",
        nitro: "NitroCloud hosts the server you built.",
        theirs: "You build the server as a Worker and operate that deploy.",
      },
      {
        title: "Python is a first-class choice",
        nitro: "TypeScript or Python.",
        theirs: "TypeScript on Workers.",
      },
      {
        title: "Code Mode has a home",
        nitro: "It runs inside your server, off until the catalog is the cost.",
        theirs: "They named the pattern and run it on their edge. Their token figures are their measurement.",
      },
    ],
    rows: [
      { label: "What you are buying", nitro: "SDK, Studio, and Cloud", theirs: "An edge runtime and an agents SDK", advantage: "nitrostack" },
      { label: "Language", nitro: "TypeScript and Python", theirs: "TypeScript on Workers", advantage: "nitrostack" },
      { label: "Where the server comes from", nitro: "Tools your team writes", theirs: "A Worker your team writes", advantage: "even" },
      { label: "Try a call", nitro: "NitroStudio", theirs: "Their dashboard and a client", advantage: "nitrostack" },
      { label: "Hosting", nitro: "NitroCloud", theirs: "Cloudflare", advantage: "even" },
      { label: "Code Mode", nitro: "Inside your server", theirs: "On their edge. They named it", advantage: "even" },
      { label: "Employee portal", nitro: "Not the product", theirs: "Cloudflare One can front internal servers", advantage: "theirs" },
    ],
    limitations: [
      {
        title: "The rest of the product is already on Workers",
        body: "Stay there if the MCP endpoint is one more Worker beside a stack you already operate. Cloudflare’s own write-up of the newer stateless MCP is here: https://blog.cloudflare.com/mcp-v2",
      },
      {
        title: "Employees need Zero Trust in front of tools",
        body: "Cloudflare One portals, Access policies, and DLP are their product. NitroStack does not replace that.",
      },
    ],
    switchFrom: "Keep Cloudflare for the rest of the edge. Move the MCP server if it has become its own product.",
    faq: {
      q: "Is NitroStack’s Code Mode Cloudflare’s Code Mode?",
      a: "Same pattern, different box. Cloudflare named it and published their own token measurements. NitroStack runs it inside your server. Those measurements are not a NitroStack benchmark.",
    },
  },
  {
    slug: "alpic",
    name: "Alpic",
    segment: "Host the server",
    summary: "Git-push hosting for MCP servers, plus Skybridge for interactive apps.",
    headline: "The Alpic alternative with a studio and Code Mode.",
    lede: "Alpic hosts an MCP server from GitHub and builds interactive apps with Skybridge. NitroStack is the open-source SDK, a studio to try the call, and Cloud to host it.",
    reasons: [
      {
        title: "You can try the tool before the deploy",
        nitro: "NitroStudio runs the call on your machine.",
        theirs: "The path they emphasize is GitHub to a deployed URL.",
      },
      {
        title: "The SDK is yours to read",
        nitro: "SDK, CLI, and widgets are open source.",
        theirs: "They host servers you built with the official SDK or FastMCP, and they ship Skybridge for apps.",
      },
      {
        title: "A long catalog is a product decision",
        nitro: "Code Mode is how you keep that list off the conversation.",
        theirs: "Hosting and the app framework are the center of the product.",
      },
    ],
    rows: [
      { label: "What you are buying", nitro: "SDK, Studio, and Cloud", theirs: "Hosting, plus a React framework for MCP apps", advantage: "even" },
      { label: "Language", nitro: "TypeScript and Python", theirs: "Node.js and Python servers", advantage: "even" },
      { label: "Where the server comes from", nitro: "The NitroStack SDK", theirs: "Official SDK, FastMCP, or Skybridge", advantage: "even" },
      { label: "Try a call", nitro: "NitroStudio", theirs: "Their local emulator for Skybridge apps", advantage: "even" },
      { label: "Hosting", nitro: "NitroCloud", theirs: "Alpic, from GitHub", advantage: "even" },
      { label: "Interactive widgets", nitro: "Widgets in the open-source SDK", theirs: "Skybridge, built for Claude and ChatGPT apps", advantage: "theirs" },
      { label: "Code Mode", nitro: "Included", theirs: "Not the product they lead with", advantage: "nitrostack" },
    ],
    limitations: [
      {
        title: "The job is a rich app inside Claude or ChatGPT",
        body: "Skybridge is a React framework for that, with one codebase across hosts. If the widget is the product, start there: https://alpic.ai/blog/skybridge-supports-mcp-apps-building-cross-platform-ai-interfaces",
      },
      {
        title: "You already deploy FastMCP to Alpic",
        body: "Alpic detects a Node or Python server and puts a URL in front of it. Their hosting notes are here: https://alpic.ai/blog/alpic-core-cloud-features-deploy-monitor-secure",
      },
    ],
    switchFrom: "Keep the tool behavior. Move the project onto the NitroStack SDK if you want Studio and Code Mode in the same place as the host.",
    faq: {
      q: "Does NitroStack replace Skybridge?",
      a: "No. Skybridge is for interactive apps that have to run inside Claude and ChatGPT. NitroStack’s widgets are part of the server product, not a second Apps SDK.",
    },
  },
  {
    slug: "arcade",
    name: "Arcade",
    segment: "Host the server",
    summary: "A Python SDK, a cloud deploy, and a gateway aimed at delegated login.",
    headline: "The Arcade alternative for your own product’s server.",
    lede: "Arcade is how a team writes a Python server, deploys it, and puts a gateway in front of delegated logins. NitroStack is how a team ships its own product as an MCP server.",
    reasons: [
      {
        title: "The server can be TypeScript",
        nitro: "TypeScript or Python.",
        theirs: "You write the server with their Python SDK.",
      },
      {
        title: "Try it before the cloud URL",
        nitro: "NitroStudio.",
        theirs: "The path they sell is arcade deploy to Arcade Cloud.",
      },
      {
        title: "Your product, not a catalog of logins",
        nitro: "The tools are the product you are hosting.",
        theirs: "Delegated auth across tools is the center of the product.",
      },
    ],
    rows: [
      { label: "What you are buying", nitro: "SDK, Studio, and Cloud", theirs: "A Python SDK, cloud deploy, and gateways", advantage: "even" },
      { label: "Language", nitro: "TypeScript and Python", theirs: "Python", advantage: "nitrostack" },
      { label: "Where the server comes from", nitro: "Tools your team writes", theirs: "Python servers your team writes", advantage: "even" },
      { label: "Try a call", nitro: "NitroStudio", theirs: "A client, then their cloud", advantage: "nitrostack" },
      { label: "Hosting", nitro: "NitroCloud, or your own host", theirs: "Arcade Cloud. VPC or air-gapped on Enterprise", advantage: "theirs" },
      { label: "Code Mode", nitro: "Included", theirs: "Not the product they lead with", advantage: "nitrostack" },
      { label: "Open source", nitro: "SDK, CLI, and widgets", theirs: "The SDK is theirs to license", advantage: "nitrostack" },
    ],
    limitations: [
      {
        title: "The problem is delegated login",
        body: "If every tool needs a user to grant access, and you need a gateway or an air-gapped deploy, Arcade is built for that. Speakeasy’s hosted-platform roundup describes that shape: https://www.speakeasy.com/blog/best-hosted-mcp-platforms",
      },
    ],
    switchFrom: "Keep the auth provider you already trust. Move the product server if Arcade was only the host.",
    faq: {
      q: "Does NitroStack do air-gapped deploy?",
      a: "You can run the open-source SDK on a host you operate. Arcade’s air-gapped gateway is their enterprise offer, and we do not claim the same package.",
    },
  },
  {
    slug: "vercel",
    name: "Vercel",
    segment: "Host the server",
    summary: "The application host. An MCP route can sit beside the app.",
    headline: "When the MCP server should not be a route on Vercel.",
    lede: "Vercel hosts the application. NitroStack is the product for the MCP server itself: the tools, a studio, and a host.",
    reasons: [
      {
        title: "The server is not a side route",
        nitro: "It has its own SDK, test surface, and deploy.",
        theirs: "It is another route on the app you already ship.",
      },
      {
        title: "Python is welcome",
        nitro: "TypeScript or Python.",
        theirs: "The surrounding app is usually TypeScript.",
      },
      {
        title: "The catalog can get expensive",
        nitro: "Code Mode is the answer when the list is the bill.",
        theirs: "Vercel does not ship a Code Mode for your server.",
      },
    ],
    rows: [
      { label: "What you are buying", nitro: "An MCP server product", theirs: "An application host", advantage: "nitrostack" },
      { label: "Language", nitro: "TypeScript and Python", theirs: "The app’s language", advantage: "nitrostack" },
      { label: "Where the server comes from", nitro: "The NitroStack SDK", theirs: "A route in the app", advantage: "nitrostack" },
      { label: "Try a call", nitro: "NitroStudio", theirs: "The app, or a client", advantage: "nitrostack" },
      { label: "Hosting", nitro: "NitroCloud", theirs: "Vercel", advantage: "even" },
      { label: "Code Mode", nitro: "Included", theirs: "Not included", advantage: "nitrostack" },
      { label: "The rest of the app", nitro: "Stays where it is", theirs: "Already here", advantage: "theirs" },
    ],
    limitations: [
      {
        title: "The MCP endpoint is a small part of the app",
        body: "If it is one handler next to a product you already deploy on Vercel, leave it there. Moving a tiny route into another host is extra surface.",
      },
    ],
    switchFrom: "Leave the website on Vercel. Move the server when customers connect to it as its own product.",
    faq: {
      q: "Do we have to leave Vercel entirely?",
      a: "No. The app can stay. The MCP server is the piece that moves, once it needs its own test and its own host.",
    },
  },
  {
    slug: "modal",
    name: "Modal",
    segment: "Host the server",
    summary: "Isolated compute for tools that run code, browsers, or terminals.",
    headline: "The Modal alternative when the tool is your product API.",
    lede: "Modal is the place to run untrusted work: generated code, a browser, a terminal. NitroStack is the place to publish your product as an MCP server.",
    reasons: [
      {
        title: "A connector is not a sandbox",
        nitro: "The server calls your product and returns the result.",
        theirs: "The tool may need an isolated machine.",
      },
      {
        title: "The team writes the server in the language it has",
        nitro: "TypeScript or Python.",
        theirs: "You bring the workload. They schedule the compute.",
      },
      {
        title: "Customers connect to one server",
        nitro: "NitroCloud is that URL.",
        theirs: "Modal is the compute behind a tool that needs it.",
      },
    ],
    rows: [
      { label: "What you are buying", nitro: "An MCP server product", theirs: "Elastic compute and sandboxes", advantage: "even" },
      { label: "Language", nitro: "TypeScript and Python", theirs: "The function you deploy", advantage: "even" },
      { label: "Where the server comes from", nitro: "Tools your team writes", theirs: "A workload you deploy", advantage: "nitrostack" },
      { label: "Try a call", nitro: "NitroStudio", theirs: "Their runtime", advantage: "nitrostack" },
      { label: "Hosting", nitro: "NitroCloud", theirs: "Modal", advantage: "even" },
      { label: "Untrusted code", nitro: "Code Mode runs a bounded script inside the server", theirs: "Sandboxes for browsers, terminals, and generated code", advantage: "theirs" },
      { label: "Open source", nitro: "SDK, CLI, and widgets", theirs: "A commercial compute platform", advantage: "nitrostack" },
    ],
    limitations: [
      {
        title: "The tool runs something you do not trust",
        body: "If the agent’s code needs a browser, a shell, or a machine that must stay isolated, Modal is the fit. Their hosting guide draws that line: https://modal.com/resources/best-mcp-server-hosting-developer-tools-companies",
      },
    ],
    switchFrom: "Keep Modal for the sandbox. Put the product’s MCP server on NitroStack.",
    faq: {
      q: "Is Code Mode a sandbox like Modal?",
      a: "No. Code Mode runs a short script so the agent can call your tools and return one answer. It is not a place to run a browser or a terminal.",
    },
  },
  {
    slug: "composio",
    name: "Composio",
    segment: "A catalog of other tools",
    summary: "A large catalog of other companies’ tools, with a gateway in front.",
    headline: "The Composio alternative for a server you own.",
    lede: "Composio connects an agent to a catalog of existing tools. NitroStack is how you publish your own product as the server.",
    reasons: [
      {
        title: "Your API becomes the server",
        nitro: "The tools are yours, in TypeScript or Python.",
        theirs: "The catalog is the product. Your API can be added as a custom tool.",
      },
      {
        title: "You can try your tool on its own",
        nitro: "NitroStudio, before anyone else connects.",
        theirs: "The gateway is how people reach the catalog.",
      },
      {
        title: "The host is yours",
        nitro: "NitroCloud, or a host you run.",
        theirs: "Composio Cloud, with VPC or self-hosting on Enterprise.",
      },
    ],
    rows: [
      { label: "What you are buying", nitro: "A server for your product", theirs: "A catalog and a gateway", advantage: "even" },
      { label: "Language", nitro: "TypeScript and Python", theirs: "Their toolkits, plus custom tools", advantage: "nitrostack" },
      { label: "Where the server comes from", nitro: "Your tools", theirs: "A prebuilt catalog. Speakeasy’s roundup cites 1,500+ toolkits", advantage: "theirs" },
      { label: "Try a call", nitro: "NitroStudio", theirs: "Their gateway", advantage: "nitrostack" },
      { label: "Hosting", nitro: "NitroCloud, or your own host", theirs: "Composio Cloud", advantage: "even" },
      { label: "Code Mode", nitro: "Included for your catalog", theirs: "Not the reason teams buy the catalog", advantage: "nitrostack" },
      { label: "Open source", nitro: "SDK, CLI, and widgets", theirs: "A commercial catalog", advantage: "nitrostack" },
    ],
    limitations: [
      {
        title: "You need everyone else’s tools",
        body: "If the agent must reach GitHub, Slack, and a hundred other products this quarter, a catalog beats writing each server. Read their shape in Speakeasy’s roundup: https://www.speakeasy.com/blog/best-hosted-mcp-platforms",
      },
    ],
    switchFrom: "Keep the catalog for third-party tools. Build the server for your own product on NitroStack.",
    faq: {
      q: "Can both exist?",
      a: "Yes. Composio can remain how an agent reaches other companies. NitroStack is the server those same agents use to reach you.",
    },
  },
];

export function getCompetitor(slug: string) {
  return competitors.find((item) => item.slug === slug);
}
