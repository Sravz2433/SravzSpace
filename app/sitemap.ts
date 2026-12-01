import type { MetadataRoute } from "next";
import { articles } from "@/data/articles";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: site.url, lastModified: now, priority: 1 },
    ...projects.map((p) => ({ url: `${site.url}/projects/${p.slug}`, lastModified: now, priority: 0.7 })),
    // Drafts are excluded on purpose.
    ...articles.filter((a) => a.status === "published").map((a) => ({ url: `${site.url}/articles/${a.slug}`, lastModified: now, priority: 0.6 })),
  ];
}
