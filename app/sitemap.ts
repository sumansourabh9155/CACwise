import type { MetadataRoute } from "next";
import { site } from "./site";

// Update `lastModified` when a page's content meaningfully changes.
const pages: { path: string; priority: number; changeFrequency: "weekly" | "monthly"; lastModified: string }[] = [
  { path: "", priority: 1, changeFrequency: "weekly", lastModified: "2026-12-02" },
  { path: "/services", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-12-02" },
  { path: "/studio", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-02" },
  { path: "/book-call", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-12-02" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-02" },
  { path: "/cac-calculator", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-02" },
  { path: "/guides", priority: 0.8, changeFrequency: "weekly", lastModified: "2026-12-02" },
  { path: "/guides/how-to-reduce-cac", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-02" },
  { path: "/guides/meta-conversions-api-setup", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-02" },
  { path: "/guides/meta-andromeda-creative-testing", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-02" },
  { path: "/guides/break-even-roas-vs-cac", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-02" },
  { path: "/privacy", priority: 0.2, changeFrequency: "monthly", lastModified: "2026-12-01" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((p) => ({
    url: `${site.url}${p.path}`,
    lastModified: new Date(p.lastModified),
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));
}
