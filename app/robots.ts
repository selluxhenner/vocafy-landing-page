import type { MetadataRoute } from "next"
import { site } from "@/lib/site"

/**
 * robots.txt served at /robots.txt. Allows all well-behaved crawlers —
 * including AI answer engines (GPTBot, ClaudeBot, PerplexityBot, Google-Extended)
 * which power GEO/AEO visibility — and points to the sitemap.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      // Explicitly welcome AI crawlers for Generative/Answer Engine Optimization.
      {
        userAgent: ["GPTBot", "ClaudeBot", "anthropic-ai", "PerplexityBot", "Google-Extended", "CCBot", "Applebot-Extended"],
        allow: "/",
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  }
}
