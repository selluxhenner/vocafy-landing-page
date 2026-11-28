import type { Metadata } from "next"
import { site } from "./site"

/** Build per-page Metadata with a canonical URL and page-specific OpenGraph/Twitter. */
export function pageMetadata(input: {
  title: string
  description: string
  /** Site-relative path, e.g. "/preise" */
  path: string
  keywords?: string[]
  type?: "website" | "article"
  publishedTime?: string
  modifiedTime?: string
  /** Keep the page out of search results (legal drafts, the page after paying, redirects). */
  noindex?: boolean
}): Metadata {
  const { title, description, path, keywords, type = "website", publishedTime, modifiedTime, noindex } = input
  return {
    title,
    description,
    keywords: keywords ? [...keywords] : undefined,
    alternates: { canonical: path },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title,
      description,
      url: `${site.url}${path}`,
      siteName: site.name,
      type,
      locale: "de_CH",
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      site: site.twitter,
      creator: site.twitter,
    },
  }
}
