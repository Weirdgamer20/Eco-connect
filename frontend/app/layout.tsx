import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ecoconnect.vercel.app";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#315A78",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "EcoConnect — Community Civic Issue Reporting",
    template: "%s | EcoConnect",
  },
  description:
    "Report civic problems, track resolutions, and hold authorities accountable. AI-powered civic issue clustering and routing for your community.",
  keywords: [
    "civic issues",
    "community reporting",
    "government accountability",
    "potholes",
    "pollution",
    "municipal grievance",
  ],
  authors: [{ name: "EcoConnect Team" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "EcoConnect — Community Civic Issue Reporting",
    description: "Community-first civic issue reporting and accountability platform.",
    url: siteUrl,
    siteName: "EcoConnect",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "EcoConnect — Community Civic Issue Reporting",
    description: "Report civic problems, track resolutions, and hold authorities accountable.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "EcoConnect",
  url: siteUrl,
  applicationCategory: "CivicApplication",
  description:
    "Community-first civic issue reporting, AI-powered clustering, and municipal accountability platform.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
