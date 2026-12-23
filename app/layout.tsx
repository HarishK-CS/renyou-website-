import type { Metadata, Viewport } from "next";
import { Inter, Quicksand } from "next/font/google";
import { Footer } from "@/components/Bits";
import { config, tagline } from "@/content/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-inter", display: "swap" });
const quicksand = Quicksand({ subsets: ["latin"], weight: ["700"], variable: "--font-quicksand", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(config.siteUrl),
  title: { default: "Renyou: voice-first dating in India", template: "%s | Renyou" },
  description: "Renyou is a voice-first dating app for India. Start with a short voice-first call. No names or photos until you both choose.",
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: "Renyou", locale: "en_IN", title: "Renyou: voice-first dating in India", description: tagline },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/brand/renyou-app-icon-1024.png" },
};
export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#C93A5E" }, { media: "(prefers-color-scheme: dark)", color: "#0E0E12" }] };

const org = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", name: "Renyou", legalName: config.company, url: config.siteUrl, email: config.supportEmail, logo: `${config.siteUrl}/brand/renyou-app-icon-1024.png` },
    { "@type": "WebSite", name: "Renyou", url: config.siteUrl, inLanguage: "en-IN" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${quicksand.variable}`}>
      <head>
        <noscript><style>{`.rin{opacity:1!important;transform:none!important}`}</style></noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
      </head>
      <body>
        <a className="skip" href="#content">Skip to content</a>
        <main id="content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
