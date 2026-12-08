import { CurrencyProvider } from "@/components/layout/Currency";
import PageScroll from "@/components/layout/PageScroll";
import { Suspense } from "react";
import "./comparison.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { site } from "@/content/landing";
import "./globals.css";
import "./discovery.css";
import "./schedule.css";
import "./tickets.css";
import "./navigation.css";
import "./matchups.css";
import "./hero.css";
import "./event-market.css";

const mona = localFont({
  src: "./mona.woff2",
  weight: "200 900",
  variable: "--font-mona",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: site.title,
  description: site.description,
  applicationName: site.name,

  openGraph: {
    type: "website",

    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0c0d10",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" className={mona.variable}>
      <body id="top">
        <Suspense fallback={null}>
          <PageScroll />
        </Suspense>
        <CurrencyProvider>{children}</CurrencyProvider>
      </body>
    </html>
  );
}
