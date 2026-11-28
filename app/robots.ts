import type { MetadataRoute } from "next"
import { site } from "@/lib/site"

// Written once at build time: the site is a static export.
export const dynamic = "force-static"

/**
 * /robots.txt. All crawlers are welcome, the AI answer engines by name. Pages that should not
 * be found (legal drafts, the page after paying, redirects) carry a noindex of their own.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      {
        userAgent: ["GPTBot", "ClaudeBot", "anthropic-ai", "PerplexityBot", "Google-Extended", "CCBot", "Applebot-Extended"],
        allow: "/",
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  }
}
