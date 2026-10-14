import type { Metadata } from "next";
import { siteConfig } from "./site";
import "./free-mcp-poc.css";

const title = "Get Your Product Inside ChatGPT & Claude | NitroStack";
const description =
  "Turn your product into an AI experience your customers can use directly inside ChatGPT and Claude. Apply for a free MCP proof of concept.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    absolute: title,
  },
  description,
  icons: { icon: "/logo.png" },
  alternates: {
    canonical: "https://nitrostack.ai/free-mcp-poc",
  },
  openGraph: {
    title,
    description,
    url: "https://nitrostack.ai/free-mcp-poc",
    siteName: "NitroStack",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "NitroStack Free MCP POC",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    site: "@nitrostackai",
  },
};

export default function FreeMcpPocLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="free-mcp-poc-page">{children}</div>;
}
