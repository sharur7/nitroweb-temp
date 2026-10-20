export const siteConfig = {
  name: "NitroStack",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nitrostack.ai/free-mcp-poc",
  contactEmail: "contact@nitrostack.ai",
  // Cal.com / Calendly link. `name` and `email` are appended as query params so the booking form is prefilled.
  bookingUrl:
    process.env.NEXT_PUBLIC_BOOKING_URL ??
    "https://cal.com/satyam-soni-nitrostack/pocs",
  // Any endpoint that accepts a JSON POST (HubSpot, Formspree, Zapier, n8n, your own API).
  leadEndpoint:
    process.env.NEXT_PUBLIC_LEAD_ENDPOINT ??
    "https://formspree.io/f/xaeqdpgb",
  googleAds: {
    id: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "AW-18510212786",
    conversionLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL ?? "hbK5CIvkjpsDELLdrfpE",
  },
};

export const links = {
  nitrostack: "https://nitrostack.ai",
  docs: "https://docs.nitrostack.ai",
  cloud: "https://nitrostack.ai/cloud",
  studio: "https://nitrostack.ai/studio",
  nitrochat: "https://nitrostack.ai/nitrochat",
  caseStudies: "https://nitrostack.ai/case-studies",
  useCases: "https://nitrostack.ai/use-cases",
  github: "https://github.com/nitrocloudofficial/nitrostack",
  discord: "https://discord.gg/QkYesRzU4r",
  linkedin: "https://linkedin.com/company/nitrostack-ai/",
  x: "https://x.com/nitrostackai",
  youtube: "https://www.youtube.com/@nitrostack",
  privacy: "https://nitrostack.ai/privacy",
  terms: "https://nitrostack.ai/terms",
  moon: {
    home: "https://mcptothemoon.com",
    discord: "https://discord.gg/C25DjtV2R",
    nitrostackPage: "https://nitrostack.ai/mcptothemoon",
    moonpack: "https://nitrostack.ai/moonpack",
  },
};

export const traction = [
  { value: "142,508", label: "MCP servers deployed on NitroCloud" },
  { value: "2.5M+", label: "tool calls executed on NitroCloud" },
  { value: "630k+", label: "npm downloads of the NitroStack SDK" },
];

export const ecosystem = [
  { value: "14,000+", label: "builders in MCP to the Moon" },
  { value: "2,500+", label: "members in the NitroStack Discord" },
  { value: "2,200+", label: "members in the MCP to the Moon Discord" },
];

export const events = [
  "AgentCon + MCP Con Japan",
  "AgentCon + MCP Con Amsterdam",
  "AgentCon + MCP Con North America",
  "MongoDB .local New York",
  "Cloudflare Connect San Francisco",
  "University workshops & buildathons",
];

export const customers = [
  { name: "HoneyQuote", src: "/customers/honeyquote.svg", width: 231, height: 35 },
  { name: "Baack", src: "/customers/baack.png", width: 742, height: 269 },
  { name: "WeKan", src: "/customers/wekan.svg", width: 689, height: 194 },
  { name: "Konfhub", src: "/customers/konfhub.png", width: 665, height: 182 },
  { name: "Devtron", src: "/customers/devtron.png", width: 862, height: 199 },
  { name: "Nimrobo AI", src: "/customers/nimrobo-ai.png", width: 307, height: 308 },
  { name: "SmartPost", src: "/customers/smartpost.png", width: 229, height: 341 },
  { name: "AWL Consultores", src: "/customers/awl-consultores.png", width: 239, height: 81 },
];

export const partners = [
  { name: "MongoDB", src: "/partners/MongoDB_White.svg" },
  { name: "Cloudflare", src: "/partners/cloudflare-ar21.svg" },
  { name: "Google Cloud", src: "/partners/gcp-svgrepo-com.svg" },
  { name: "CircleCI", src: "/partners/circleci-svgrepo-com.svg" },
  { name: "PostHog", src: "/partners/posthog-logo-black.svg" },
  { name: "Pulumi", src: "/partners/pulumi-logo-horizontal-color-dark.svg" },
  { name: "WeKan", src: "/partners/wekan-svg.svg" },
];

export const caseStudies = [
  {
    name: "HoneyQuote",
    tag: "Insurance",
    body: "Conversational AI for insurance quotes, built on NitroStack.",
    href: "https://nitrostack.ai/case-studies/honeyquote-conversational-ai-insurance-nitrostack",
  },
  {
    name: "SmartPost",
    tag: "Marketing",
    body: "A read-only MCP server that puts a content calendar inside AI assistants.",
    href: "https://nitrostack.ai/case-studies/smartpost-read-only-mcp-content-calendar",
  },
  {
    name: "APAF × WeKan",
    tag: "Enterprise",
    body: "An enterprise MCP runtime project delivered with our partner WeKan.",
    href: "https://nitrostack.ai/case-studies/apaf-wekan-mcp-runtime-project-guide",
  },
];

export const faqs = [
  {
    q: "What is an MCP server?",
    a: "An MCP server lets people use your product’s features directly through AI tools like ChatGPT and Claude. Instead of switching between apps, they can ask for what they need and interact with your product right there.",
  },
  {
    q: "Why should my business build an MCP server?",
    a: "If your customers could get value from your product inside ChatGPT or Claude, why make them leave the conversation to use it? An MCP server gives them another way to access your product—and gives your business a chance to be part of the AI workflows they’re already adopting.\n\nIf there’s no real use case for your customers, don’t build one just to follow a trend. Start with the opportunity, then build.",
  },
  {
    q: "What if we already have an MCP server?",
    a: "You don’t need to start over. We can help you go further with MCP apps, interactive user experiences, and identity flows that connect your existing server to real customer workflows.",
  },
  {
    q: "What exactly do we get for free?",
    a: "A proof of concept built around your product and use case, so you can see MCP in action before committing to a larger implementation. The exact deliverables and support included will be agreed with you upfront.",
  },
  {
    q: "Why NitroStack over other options?",
    a: "Building from scratch means assembling the tools and expertise yourself. Connector marketplaces offer prebuilt integrations, while hosting platforms focus on running your code. NitroStack brings MCP development, testing, and deployment together—and offers hands-on support to help you move from idea to implementation.\n\nYou get an open-source SDK, NitroStudio for visual testing, NitroCloud for deployment, and a team to help you navigate the process. NitroStack reports 577K SDK downloads, 18K deployments, and a 2.3K+ developer community, alongside published customer stories from teams including HoneyQuote, SmartPost, and WeKan.",
  },
  {
    q: "How long does it take, and what happens next?",
    a: "It depends on your product, use case, and scope. Once you apply, we’ll review your details, discuss what you want to achieve, and agree on the scope and next steps before work begins.",
  },
];
