import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Analytics from "./components/Analytics";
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
  title: { default: "CACwise: Scale your ad spend. Not your CAC.", template: "%s" },
  description:
    "We fix your tracking, launch new ad creative every week and run your Meta and Google ads. One team, led by the founder.",
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "CACwise: Scale your ad spend. Not your CAC.",
    description:
      "Fix your tracking, fresh ad creative every week, and Meta + Google ads run by one founder-led team. Start with a free 20-point audit.",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable} antialiased`}>
      <body className="min-h-screen bg-canvas font-sans text-ink">{children}
        <Analytics />
      </body>
    </html>
  );
}
