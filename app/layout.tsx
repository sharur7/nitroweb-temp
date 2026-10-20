import type { Metadata } from "next";
import { Space_Grotesk, Poppins } from "next/font/google";
import { PostHogProvider } from "@/components/PostHogProvider";
import { ThemeProvider } from "@/components/theme-provider";
import { GoogleAdsTag } from "@/components/GoogleAdsTag";
import { cn } from "@/lib/utils";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://nitrostack.ai/#organization",
  name: "NitroStack",
  url: "https://nitrostack.ai",
  logo: "https://nitrostack.ai/logo.png",
  description:
    "NitroStack is the full-stack Model Context Protocol (MCP) platform for building, testing, deploying, and serving production-ready MCP servers, MCP apps, and agentic AI applications.",
  sameAs: [
    "https://x.com/nitrostack",
    "https://www.linkedin.com/company/nitrostack",
    "https://github.com/nitrocloudofficial/nitrostack",
    "https://www.reddit.com/r/mcptothemoon/",
    "https://docs.nitrostack.ai",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    email: "contact@nitrostack.ai",
    contactType: "customer support",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://nitrostack.ai/#website",
  name: "NitroStack",
  url: "https://nitrostack.ai",
  description:
    "The full-stack MCP platform — build MCP servers, MCP apps, and agentic AI with the NitroStack SDK, CLI, Studio, and Cloud.",
  publisher: { "@id": "https://nitrostack.ai/#organization" },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://nitrostack.ai/templates?q={search_term_string}",
    },
    "query-input": "required name=search_term_string",
  },
};

export const metadata: Metadata = {
  metadataBase: new URL("https://nitrostack.ai"),
  title: {
    default:
      "NitroStack — Full-Stack MCP Platform | Build & Deploy MCP Servers, Apps & Agents",
    template: "%s | NitroStack",
  },
  description:
    "NitroStack is the complete Model Context Protocol (MCP) platform. Build production-ready MCP servers and MCP apps with our TypeScript SDK & CLI, test in NitroStudio, and deploy agentic AI to NitroCloud.",
  keywords: [
    "MCP",
    "MCP app",
    "MCP server",
    "MCP framework",
    "MCP SDK",
    "MCP CLI",
    "MCP agents",
    "agentic AI",
    "Model Context Protocol",
    "OpenAI app",
    "NitroStack",
    "NitroCloud",
    "NitroStudio",
    "NitroChat",
    "TypeScript MCP",
    "AI development platform",
    "MCP deployment",
    "build MCP server",
    "MCP tools",
    "AI agents",
  ],
  authors: [{ name: "NitroStack", url: "https://nitrostack.ai" }],
  creator: "NitroStack",
  publisher: "NitroStack",
  alternates: {
    canonical: "https://nitrostack.ai",
  },
  openGraph: {
    title:
      "NitroStack — Full-Stack MCP Platform | Build & Deploy MCP Servers, Apps & Agents",
    description:
      "The complete Model Context Protocol platform. Build MCP servers and MCP apps with our TypeScript SDK & CLI, test in NitroStudio, deploy agentic AI to NitroCloud.",
    url: "https://nitrostack.ai",
    siteName: "NitroStack",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "NitroStack — Full-Stack MCP Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "NitroStack — Full-Stack MCP Platform | Build & Deploy MCP Servers, Apps & Agents",
    description:
      "Build MCP servers, MCP apps, and agentic AI. The complete Model Context Protocol platform with SDK, CLI, Studio & Cloud.",
    site: "@nitrostack",
    creator: "@nitrostack",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(poppins.variable, spaceGrotesk.variable)}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(){try{var k="nitrostack-ui-theme",t=localStorage.getItem(k);document.documentElement.classList.toggle("dark",t!=="light");}catch(e){document.documentElement.classList.add("dark");}}();`,
          }}
        />
      </head>
      <body className="antialiased font-body" suppressHydrationWarning>
        <GoogleAdsTag />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
          storageKey="nitrostack-ui-theme"
        >
          <PostHogProvider>{children}</PostHogProvider>
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
      </body>
    </html>
  );
}
