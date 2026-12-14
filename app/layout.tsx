import type { Metadata } from "next";
import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StickyMobileCta } from "@/components/layout/StickyMobileCta";
import { Analytics } from "@/components/analytics/Analytics";
import { JsonLd } from "@/components/seo/JsonLd";
import { BRAND, EDITORIAL_IMAGES } from "@/lib/constants";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = getSiteUrl();
const ogImageUrl = new URL(EDITORIAL_IMAGES.hero, siteUrl).toString();

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: BRAND.fullTitle,
    template: `%s | ${BRAND.name}`,
  },
  description: BRAND.description,
  keywords: [
    "ChiaveMutuo",
    "consulenza mutui Inzago",
    "mutui Inzago",
    "mutui Martesana",
    "consulente mutui Milano",
    "consulente mutui Bergamo",
    "Filippo Carriero mutui",
    "Marco Gorla mutui",
    "prima consulenza gratuita mutuo",
    "mutuo prima casa 100% CONSAP",
    "mutuo giovani under 36 Lombardia",
    "surroga mutuo a costo zero",
    "consolidamento debiti",
    "cessione del quinto dipendenti e pensionati",
    "mutuo tempo determinato",
    "mutuo autonomi partita IVA",
  ],
  authors: [
    { name: "Filippo Carriero" },
    { name: "Marco Gorla" },
  ],
  creator: BRAND.founders,
  publisher: BRAND.name,
  alternates: {
    canonical: "/",
    types: {
      "text/plain": "/llms.txt",
    },
  },
  openGraph: {
    title: BRAND.fullTitle,
    description: BRAND.description,
    type: "website",
    locale: "it_IT",
    siteName: BRAND.name,
    url: "/",
    images: [
      {
        url: ogImageUrl,
        width: 1408,
        height: 768,
        alt: "ChiaveMutuo – Consulenza Mutui a Inzago, Milano e Bergamo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: BRAND.fullTitle,
    description: BRAND.description,
    images: [ogImageUrl],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="it"
      className={`${jakarta.variable} ${dmSans.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <Analytics />
        <JsonLd />
        <Header />
        <main className="pb-20 md:pb-0">{children}</main>
        <Footer />
        <StickyMobileCta />
      </body>
    </html>
  );
}
