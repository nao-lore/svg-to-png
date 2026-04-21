import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "SVG to PNG Converter - Convert SVG to PNG Online Free | svg-to-png",
  description:
    "Free online SVG to PNG converter. Paste SVG code or upload SVG files and convert them to high-resolution PNG images instantly. Supports custom resolution, transparent backgrounds, and batch conversion. No upload to server - 100% client-side.",
  keywords: [
    "svg to png",
    "svg to png converter",
    "convert svg to png online",
    "svg converter",
    "svg to png free",
    "svg to image",
    "vector to raster",
    "svg export png",
  ],
  openGraph: {
    title: "SVG to PNG Converter - Convert SVG to PNG Online Free",
    description:
      "Free online SVG to PNG converter. Paste SVG code or upload files, choose resolution, and download PNG instantly. 100% client-side, no server upload.",
    type: "website",
    url: "https://svg-to-png.vercel.app",
    siteName: "svg-to-png",
  },
  twitter: {
    card: "summary_large_image",
    title: "SVG to PNG Converter - Convert SVG to PNG Online Free",
    description:
      "Free online SVG to PNG converter. Paste SVG code or upload files, choose resolution, and download PNG instantly.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  verification: {
    google: "uRTAz7j8N8jDW5BzJaGn-wzrFY5C7KNStVLMKlGzo_4",
  },
  alternates: {
    canonical: "https://svg-to-png.vercel.app",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "SVG to PNG Converter",
  url: "https://svg-to-png.vercel.app",
  description:
    "Free online tool to convert SVG files and code to high-resolution PNG images. 100% client-side, no server upload required.",
  applicationCategory: "DesignApplication",
  operatingSystem: "Any",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  browserRequirements: "Requires a modern web browser with Canvas API support",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
