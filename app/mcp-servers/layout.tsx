import type { Metadata } from "next";
import "../code-mode/code-mode.css";

const title = "Build MCP servers — NitroStack";
const description =
  "NitroStack turns the tools developers already write into an MCP server they can test and host. TypeScript or Python. Open-source SDK. NitroStudio and NitroCloud on the same path.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "https://nitrostack.ai/mcp-servers" },
  openGraph: {
    title,
    description,
    url: "https://nitrostack.ai/mcp-servers",
    siteName: "NitroStack",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Build MCP servers with NitroStack",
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

export default function McpServersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="code-mode-page">{children}</div>;
}
