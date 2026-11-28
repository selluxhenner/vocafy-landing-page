/**
 * Helpers for the old English addresses in lib/redirects.ts.
 * Entries under /blog/ are served by app/blog/[slug], every other one by app/[...path],
 * so the two routes never claim the same address.
 */
import type { Metadata } from "next"
import { legacyRedirects, type LegacyRedirect } from "./redirects"
import { routes } from "./site"

const blogPrefix = `${routes.blog}/`

function isBlogPath(path: string): boolean {
  return path.startsWith(blogPrefix) && !path.slice(blogPrefix.length).includes("/")
}

/** Old addresses of blog articles, as { slug, to }. */
export const legacyBlog = legacyRedirects
  .filter((r) => isBlogPath(r.from))
  .map((r) => ({ slug: r.from.slice(blogPrefix.length), to: r.to }))

/** Every other old address. */
export const legacyPages: LegacyRedirect[] = legacyRedirects.filter((r) => !isBlogPath(r.from))

export function redirectMetadata(to: string): Metadata {
  return {
    title: "Diese Seite ist umgezogen",
    alternates: { canonical: to },
    robots: { index: false, follow: true },
  }
}
