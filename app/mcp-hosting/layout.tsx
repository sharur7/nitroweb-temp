import type { Metadata } from "next";
import "../code-mode/code-mode.css";

const title = "Host MCP servers — NitroStack";
const description =
  "Host an MCP server on NitroCloud. Deploy from GitHub, scale to zero when it is idle, and put it on your domain with HTTPS. The SDK is open source.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "https://nitrostack.ai/mcp-hosting" },
  openGraph: {
    title,
    description,
    url: "https://nitrostack.ai/mcp-hosting",
    siteName: "NitroStack",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Host MCP servers with NitroStack",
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

export default function McpHostingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="code-mode-page">{children}</div>;
}
