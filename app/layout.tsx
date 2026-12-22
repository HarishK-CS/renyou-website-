import type { Metadata, Viewport } from "next";
import { Inter, Quicksand } from "next/font/google";
import Header from "@/components/Header";
import Motion from "@/components/Motion";
import NavDebug from "@/components/NavDebug";
import OnlyV1, { V4Or } from "@/components/fx/VersionChrome";
import { Footer } from "@/components/Bits";
import { config, cta, tagline } from "@/content/site";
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

// Sets the theme before the first paint (saved choice, else the system setting), so there's no flash.
const themeScript = `try{var t=localStorage.getItem("theme");if(!t)t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){}`;

const org = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", name: "Renyou", legalName: config.company, url: config.siteUrl, email: config.supportEmail, logo: `${config.siteUrl}/brand/renyou-app-icon-1024.png` },
    { "@type": "WebSite", name: "Renyou", url: config.siteUrl, inLanguage: "en-IN" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const c = cta();
  return (
    <html lang="en-IN" className={`${inter.variable} ${quicksand.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript><style>{`.rv{opacity:1!important;transform:none!important}.wave path{stroke-dashoffset:0!important}`}</style></noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
      </head>
      <body>
        <a className="skip" href="#content">Skip to content</a>
        <OnlyV1><Header ctaLabel={c.label} ctaHref={c.href} /></OnlyV1>
        <main id="content">{children}</main>
        <V4Or v4={<Footer base="/v4" />}><Footer /></V4Or>
        <Motion />
        {process.env.NEXT_PUBLIC_DEBUG_UI === "1" && <NavDebug />}
      </body>
    </html>
  );
}
