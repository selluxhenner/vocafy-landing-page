import type { MetadataRoute } from "next"
import { site, routes } from "@/lib/site"
import { articles, articlePath } from "@/lib/blog"
import { landingPagesContent } from "@/lib/landing-pages"

// Written once at build time: the site is a static export.
export const dynamic = "force-static"

/**
 * /sitemap.xml: home, pricing, start, parents, story, the SEO pages that exist, the blog and its articles.
 * Left out on purpose: legal pages, /willkommen and the redirect pages (all noindex).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const url = (path: string) => `${site.url}${path === "/" ? "" : path}`

  const staticEntries: MetadataRoute.Sitemap = [
    { url: url(routes.home), lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: url(routes.pricing), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: url(routes.start), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...landingPagesContent.map((p) => ({
      url: url(p.path),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    { url: url(routes.parents), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: url(routes.story), lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: url(routes.blog), lastModified: now, changeFrequency: "weekly", priority: 0.7 },
  ]

  const articleEntries: MetadataRoute.Sitemap = articles.map((a) => ({
    url: url(articlePath(a)),
    lastModified: new Date(a.dateModified ?? a.datePublished),
    changeFrequency: "monthly",
    priority: 0.8,
  }))

  return [...staticEntries, ...articleEntries]
}
