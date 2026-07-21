import type { MetadataRoute } from "next"
import { site, routes } from "@/lib/site"
import { articles, articlePath } from "@/lib/blog"
import { landingPagesContent } from "@/lib/landing-pages"

/** XML sitemap served at /sitemap.xml — covers the homepage, landing pages, blog and articles. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const url = (path: string) => `${site.url}${path === "/" ? "" : path}`

  const staticEntries: MetadataRoute.Sitemap = [
    { url: url(routes.home), lastModified: now, changeFrequency: "weekly", priority: 1 },
    ...landingPagesContent.map((p) => ({
      url: url(p.path),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    { url: url(routes.blog), lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: url(routes.impressum), lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ]

  const articleEntries: MetadataRoute.Sitemap = articles.map((a) => ({
    url: url(articlePath(a)),
    lastModified: new Date(a.dateModified ?? a.datePublished),
    changeFrequency: "monthly",
    priority: 0.8,
  }))

  return [...staticEntries, ...articleEntries]
}
