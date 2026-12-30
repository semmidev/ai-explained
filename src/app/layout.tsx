import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Analytics } from "@vercel/analytics/next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { SITE_URL } from "@/lib/site-url";
import { GA_ID, isAnalyticsEnabled } from "@/lib/analytics";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Belajar AI Lapis demi Lapis",
    template: "%s — Belajar AI Lapis demi Lapis",
  },
  description:
    "Panduan visual dan interaktif untuk memahami AI dari dasar. Pelajari jaringan saraf, transformer, dan AI modern lewat percobaan langsung.",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Belajar AI Lapis demi Lapis",
    title: "Belajar AI Lapis demi Lapis",
    description:
      "Panduan visual dan interaktif untuk memahami AI dari dasar.",
    images: ["/og/site.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Belajar AI Lapis demi Lapis",
    description:
      "Panduan visual dan interaktif untuk memahami AI dari dasar.",
    images: ["/og/site.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Load at the top of the page. Otherwise the browser restores the old
            scroll position on reload, and because widgets stream in and grow
            the page afterwards, that restore drifts down onto a widget. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{history.scrollRestoration='manual'}catch(e){}`,
          }}
        />
        <SiteHeader />
        {children}
        <Analytics />
        {/* Cookieless analytics (github.com/robennals/analytics): no cookies, no ids kept across visits. */}
        <Script src="https://a.ennals.org/a.js" data-site="learnai" strategy="afterInteractive" />
      </body>
      {isAnalyticsEnabled() && (
        <GoogleAnalytics
          gaId={GA_ID}
          debugMode={process.env.NEXT_PUBLIC_VERCEL_ENV === "preview"}
        />
      )}
    </html>
  );
}
