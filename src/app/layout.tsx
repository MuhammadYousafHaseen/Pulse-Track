import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import ToastListener from "@/components/ToastListener";
import CookieConsentBanner from "@/components/layout/CookieConsentBanner";

import "./globals.css";

import AuthSessionProvider from "@/providers/SessionProvider";
import { siteConfig } from "@/lib/site-config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Workout, Exercise & Fitness Progress Tracker`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "workout tracker",
    "exercise log",
    "fitness progress tracker",
    "nutrition and calorie tracker",
    "water intake tracker",
    "weight loss tracker",
    "daily fitness goals",
    "strength and cardio tracking",
    "PulseTrack",
  ],
  authors: [{ name: siteConfig.owner, url: siteConfig.url }],
  creator: siteConfig.owner,
  publisher: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "1b_vgXYRuxS9Qj0K45nVvZchaL3UVZ-qCNdHWsocbBI",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Workout, Exercise & Fitness Progress Tracker`,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1400,
        height: 900,
        alt: `${siteConfig.name} fitness tracking dashboard preview`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Workout, Exercise & Fitness Progress Tracker`,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const adsenseClientId = siteConfig.adsenseClientId;

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {adsenseClientId && (
          <Script
            id="google-adsense"
            async
            strategy="afterInteractive"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClientId}`}
            crossOrigin="anonymous"
          />
        )}
        <AuthSessionProvider>
          <ToastListener />
          {children}
        </AuthSessionProvider>
        {/* Inside <body>, after {children} */}
<CookieConsentBanner />
      </body>
    </html>
  );
}