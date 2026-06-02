import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import CookieBanner from "@/components/CookieBanner";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import BackToTop from "@/components/BackToTop";
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-inter",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "Cognera — Privacy-First Behavioral Intelligence Platform",
  description: "Understand digital behavior across apps without tracking personal identity. DPDP 2023 compliant. Zero PII. Built for India's regulated digital ecosystem.",
  keywords: ["behavioral analytics India", "privacy-first analytics", "DPDP compliant analytics", "behavioral intelligence platform India", "zero PII analytics", "SDK behavioral monitoring", "screen time analytics"],
  alternates: {
    canonical: "https://cogneradatalabs.com",
  },
  openGraph: {
    title: "Cognera — Privacy-First Behavioral Intelligence",
    description: "Zero PII. Cross-app behavioral insights. Built for India.",
    url: "https://cogneradatalabs.com",
    siteName: "Cognera",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Cognera — Behavioral Intelligence Platform" }],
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
    icon: [
      { url: '/logo.png', type: 'image/png' },
    ],
    shortcut: '/logo.png',
    apple: '/logo.png',
  }
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://cogneradatalabs.com/#org',
      name: 'Cognera Data Labs Private Limited',
      url: 'https://cogneradatalabs.com',
      logo: 'https://cogneradatalabs.com/logo.png',
      sameAs: [],
      contactPoint: { '@type': 'ContactPoint', email: 'contact@cogneradatalabs.com', contactType: 'customer service' },
      address: { '@type': 'PostalAddress', addressLocality: 'Hyderabad', addressRegion: 'Telangana', addressCountry: 'IN' },
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Cognera Behavioral Intelligence Platform',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web, iOS, Android',
      description: 'Privacy-first behavioral analytics SDK. Zero PII. DPDP 2023 compliant.',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR', description: '14-day free trial' },
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className={`${inter.variable} ${plusJakarta.variable} antialiased`} style={{ fontFamily: "var(--font-inter), system-ui, sans-serif", background: "#F0EFE3" }}>
        <GoogleAnalytics GA_MEASUREMENT_ID={process.env.NEXT_PUBLIC_GA_ID || "G-XXXXXXXXXX"} />
        {children}
        <BackToTop />
        <CookieBanner />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
