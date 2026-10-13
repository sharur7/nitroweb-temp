import type { Metadata } from "next";
import Script from "next/script";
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
  icons: { icon: "/nitrostack-logo-white.png" },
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
  const adsId = siteConfig.googleAds.id;
  return (
    <div className="free-mcp-poc-page">
      {children}
      {adsId ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${adsId}`}
            strategy="afterInteractive"
          />
          <Script id="gtag-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${adsId}');`}
          </Script>
        </>
      ) : null}
    </div>
  );
}
