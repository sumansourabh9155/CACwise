import type { Metadata } from "next";
import { site } from "./site";

/** Build page metadata with canonical, Open Graph and Twitter set consistently. */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  modifiedTime,
}: {
  title: string;
  description: string;
  /** Path with leading slash, e.g. "/services". Use "/" for the home page. */
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}): Metadata {
  const url = path === "/" ? site.url : `${site.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url,
      siteName: site.name,
      locale: "en_IN",
      title,
      description,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "CACwise: Scale your ad spend. Not your CAC." }],
      ...(type === "article" ? { publishedTime, modifiedTime } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
  };
}
