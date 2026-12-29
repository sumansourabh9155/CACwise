import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Inter_Tight } from "next/font/google";
import Footer from "./_kit/Footer";
import Header from "./_kit/Header";
import Analytics from "./components/Analytics";
import JsonLd from "./components/JsonLd";
import { organizationSchema, websiteSchema } from "./schema";
import { site } from "./site";
import "./globals.css";
import "./dark.css";

const sans = Inter_Tight({ variable: "--font-site", subsets: ["latin"] });
const mono = IBM_Plex_Mono({ variable: "--font-site-mono", subsets: ["latin"], weight: ["400", "500"] });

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
  themeColor: "#0d0d0d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${sans.variable} ${mono.variable} antialiased`}>
      {/* Extensions such as Grammarly add attributes to <body> before React loads. This ignores that, on this tag only. */}
      <body suppressHydrationWarning className="min-h-screen bg-white text-black [font-family:var(--font-site),sans-serif] [&_.font-mono-site]:[font-family:var(--font-site-mono),monospace] [&_h1]:[font-family:inherit] [&_h1]:font-medium [&_h2]:[font-family:inherit] [&_h2]:font-medium [&_h3]:[font-family:inherit] [&_h3]:font-medium">
        <Header />
        <main>{children}</main>
        <Footer />
        <JsonLd data={[organizationSchema, websiteSchema]} />
        <Analytics />
      </body>
    </html>
  );
}
