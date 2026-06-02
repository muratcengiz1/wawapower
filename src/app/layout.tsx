import type { Metadata } from "next";
import localFont from "next/font/local";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { CookieBanner } from "@/components/shared/CookieBanner";
import { GoogleAnalytics } from "@/components/shared/GoogleAnalytics";
import { JsonLd } from "@/components/shared/JsonLd";
import { siteConfig } from "@/data/site";
import { getLocalBusinessSchema } from "@/lib/site";
import { cn } from "@/lib/utils";

import "./globals.css";

const plusJakartaSans = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2",
      style: "normal",
      weight: "200 800",
    },
    {
      path: "../../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-italic.woff2",
      style: "italic",
      weight: "200 800",
    },
    {
      path: "../../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-ext-wght-normal.woff2",
      style: "normal",
      weight: "200 800",
    },
    {
      path: "../../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-ext-wght-italic.woff2",
      style: "italic",
      weight: "200 800",
    },
  ],
  variable: "--font-jakarta",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Wawa Power — Konya EV Şarj, GES & Elektrik Altyapısı",
    template: "%s | Wawa Power",
  },
  description: siteConfig.seoDescription,
  keywords: [
    "konya ev şarj istasyonu",
    "konya ges danışmanlık",
    "scada yapım işleri konya",
    "og ag elektrik şebekesi konya",
    "enerji nakil hattı konya",
    "elektrikli araç şarj istasyonları",
    "yenilenebilir enerji santralleri",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Wawa Power — Konya EV Şarj, GES & Elektrik Altyapısı",
    description: siteConfig.seoDescription,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "tr_TR",
    type: "website",
    images: [
      {
        url: "/images/og-wawa-power.svg",
        width: 1200,
        height: 630,
        alt: "Wawa Power Konya enerji altyapısı çözümleri",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wawa Power — Konya EV Şarj, GES & Elektrik Altyapısı",
    description: siteConfig.seoDescription,
    images: ["/images/og-wawa-power.svg"],
  },
};

/**
 * Provides the global app shell, metadata, schema, header, footer, and cookie consent.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={cn(plusJakartaSans.variable, geistMono.variable)}>
      <body className="min-h-screen antialiased">
        <JsonLd data={getLocalBusinessSchema()} />
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1 pt-16 lg:pt-20">{children}</main>
          <Footer />
        </div>
        <GoogleAnalytics />
        <CookieBanner />
      </body>
    </html>
  );
}
