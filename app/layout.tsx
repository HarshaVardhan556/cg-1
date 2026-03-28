import type { Metadata } from "next";
import { Raleway, Merriweather } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import CookieBanner from "@/components/CookieBanner";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-raleway",
});

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  variable: "--font-merriweather",
});

export const metadata: Metadata = {
  title: "Cognera — Privacy-First Behavioral Intelligence",
  description: "Understand digital behavior across apps without tracking personal identity. DPDP compliant. Zero PII. Built for India.",
  keywords: ["behavioral analytics India", "privacy-first analytics", "cross-app behavior tracking", "DPDP compliant analytics", "SSR behavior detection", "behavioral intelligence platform India"],
  
  openGraph: {
    title: "Cognera — Privacy-First Behavioral Intelligence",
    description: "Zero PII. Cross-app insights. Built for India.",
    url: "https://cogneradatalabs.com",
    siteName: "Cognera",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    locale: "en_IN",
    type: "website",
  },
  
  twitter: {
    card: "summary_large_image",
    title: "Cognera — Privacy-First Behavioral Intelligence",
    description: "Zero PII. Cross-app insights. Built for India.",
    images: ["/og-image.png"],
  },

  metadataBase: new URL("https://cogneradatalabs.com"),
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${raleway.variable} ${merriweather.variable} antialiased font-body`}>
        <GoogleAnalytics GA_MEASUREMENT_ID={process.env.NEXT_PUBLIC_GA_ID || "G-XXXXXXXXXX"} />
        <Navbar />
        {children}
        <CookieBanner />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
