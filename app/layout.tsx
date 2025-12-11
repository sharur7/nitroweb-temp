import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NitroStack - Rapid Full-Stack MCP Development SDK | Nitrocloud",
  description: "Build production-ready Model Context Protocol servers with decorator-based architecture. Part of the Nitrocloud ecosystem - everything you need to build and scale MCP applications.",
  keywords: ["MCP", "Model Context Protocol", "AI", "Framework", "TypeScript", "CLI", "Decorators", "Dependency Injection", "Authentication", "JWT", "OAuth", "Nitrocloud", "NitroStack", "Gen AI", "SDK"],
  openGraph: {
    title: "NitroStack - Rapid Full-Stack MCP Development SDK",
    description: "Build production-ready Model Context Protocol servers with decorator-based architecture. Part of the Nitrocloud ecosystem.",
    url: "https://nitrostack.vercel.app",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body suppressHydrationWarning>{children}</body>
      {/* <script src="https://nitrochat-pizzaz-chat-693ac0af.default.nitrocloud.ai/embed.js" async suppressHydrationWarning></script> */}
    </html>
  );
}
