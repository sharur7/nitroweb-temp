import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "NitroStack v3.0 - NestJS-Inspired MCP Server Framework",
  description: "Build production-ready Model Context Protocol servers with decorator-based architecture. Features dependency injection, JWT/OAuth 2.1 authentication, UI widgets, caching, and more. Inspired by NestJS.",
  keywords: ["MCP", "Model Context Protocol", "AI", "Framework", "TypeScript", "CLI", "NestJS", "Decorators", "Dependency Injection", "Authentication", "JWT", "OAuth"],
  openGraph: {
    title: "NitroStack v3.0 - NestJS-Inspired MCP Server Framework",
    description: "Build production-ready Model Context Protocol servers with decorator-based architecture.",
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
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
