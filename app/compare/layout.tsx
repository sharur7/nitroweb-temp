import type { Metadata } from "next";
import "../code-mode/code-mode.css";
import "./compare.css";

const title = "Compare NitroStack";
const description =
  "See how NitroStack compares with Speakeasy, FastMCP, Cloudflare, Alpic, and the other ways teams build and host an MCP server.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "https://nitrostack.ai/compare" },
  openGraph: {
    title,
    description,
    url: "https://nitrostack.ai/compare",
    siteName: "NitroStack",
    type: "website",
  },
};

export default function CompareLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // The handbook styles are scoped inside CompareShell so the site nav and footer keep theirs.
  return <>{children}</>;
}
