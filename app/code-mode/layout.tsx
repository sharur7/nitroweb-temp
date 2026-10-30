import type { Metadata } from "next";
import "./code-mode.css";

const title = "Code Mode for MCP servers — NitroStack";
const description =
  "NitroStack Code Mode hides the full tool catalog. The model gets search, get_schema, and execute, writes a short script, and only the script's return value comes back.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "https://nitrostack.ai/code-mode" },
  openGraph: {
    title,
    description,
    url: "https://nitrostack.ai/code-mode",
    siteName: "NitroStack",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "NitroStack Code Mode",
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

export default function CodeModeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="code-mode-page">{children}</div>;
}
