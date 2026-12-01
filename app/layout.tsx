import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Analytics from "./components/Analytics";
import JsonLd from "./components/JsonLd";
import { organizationSchema, websiteSchema } from "./schema";
import { site } from "./site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "CACwise: Meta & Google Ads Agency That Lowers Your CAC", template: "%s" },
  description:
    "Founder-led Meta & Google ads agency. We fix tracking, ship 8+ ad creatives a month and lower your CAC. Start with a free 20-point audit.",
  applicationName: site.name,
  authors: [{ name: "Arti Mahto", url: `${site.url}/about` }],
  creator: "CACwise",
  publisher: "CACwise",
  category: "Marketing",
  keywords: [
    "Meta ads agency",
    "Google ads agency",
    "performance marketing agency India",
    "reduce CAC",
    "customer acquisition cost",
    "ecommerce ads agency",
    "D2C marketing agency",
    "Conversions API setup",
    "ad creative testing",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    locale: "en_IN",
    title: "CACwise: Meta & Google Ads Agency That Lowers Your CAC",
    description:
      "Founder-led performance marketing. Fix your tracking, fresh ad creative every week and Meta + Google ads run by one team. Start with a free 20-point audit.",
  },
  twitter: { card: "summary_large_image", title: "CACwise: Scale your ad spend. Not your CAC." },
  formatDetection: { telephone: false, email: false, address: false },
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION } : undefined,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#faf9f6",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${jakarta.variable} antialiased`}>
      <body className="min-h-screen bg-canvas font-sans text-ink">{children}
        <JsonLd data={[organizationSchema, websiteSchema]} />
        <Analytics />
      </body>
    </html>
  );
}
