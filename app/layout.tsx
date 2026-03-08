import type { Metadata } from "next";
import { Space_Grotesk, Poppins } from "next/font/google";
import { PostHogProvider } from "@/components/PostHogProvider";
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

export const metadata: Metadata = {
  metadataBase: new URL("https://nitrostack.ai"),
  title: "NitroStack - The Full-Stack MCP Platform | Build, Test, Deploy, Serve",
  description:
    "The only complete platform for Model Context Protocol development. Build production-ready MCP servers with decorator-based architecture. From local SDK to global production in minutes.",
  keywords: [
    "MCP",
    "Model Context Protocol",
    "AI",
    "Framework",
    "TypeScript",
    "NitroStack",
    "NitroCloud",
    "Gen AI",
    "SDK",
    "Claude",
    "ChatGPT",
    "AI Development",
    "Full-Stack AI",
  ],
  openGraph: {
    title: "NitroStack - The Full-Stack MCP Platform",
    description:
      "Build, test, deploy, and serve Model Context Protocol applications. The complete platform for modern AI development.",
    url: "https://nitrostack.ai",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "NitroStack Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NitroStack - The Full-Stack MCP Platform",
    description: "Build, test, deploy, and serve Model Context Protocol applications.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${spaceGrotesk.variable}`}>
      <body className="antialiased font-body" suppressHydrationWarning>
        <PostHogProvider>
          {children}
        </PostHogProvider>
      </body>
    </html>
  );
}
