import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { LandingPageView } from "@/components/landing-page-view"
import { RedirectPage } from "@/components/redirect-page"
import { landingPagesContent } from "@/lib/landing-pages"
import { legacyPages, redirectMetadata } from "@/lib/legacy"
import { pageMetadata } from "@/lib/metadata"

/**
 * Two kinds of pages live here, both generated from data:
 *  - the SEO pages of lib/landing-pages.ts (whatever entries exist: a page appears as soon as its entry does);
 *  - one small redirect page per old address in lib/redirects.ts (those under /blog/ are in app/blog/[slug]).
 * Fixed routes such as /preise or /blog always win over this catch-all.
 */
export const dynamicParams = false

const toPath = (segments: string[]) => `/${segments.join("/")}`
const toSegments = (path: string) => path.split("/").filter(Boolean)

export function generateStaticParams() {
  const landing = landingPagesContent.map((p) => p.path)
  const taken = new Set(landing)
  const legacy = legacyPages.map((r) => r.from).filter((from) => !taken.has(from))
  return [...landing, ...legacy].map((path) => ({ path: toSegments(path) }))
}

export function generateMetadata({ params }: { params: { path: string[] } }): Metadata {
  const path = toPath(params.path)
  const page = landingPagesContent.find((p) => p.path === path)
  if (page) {
    return pageMetadata({
      title: page.metaTitle,
      description: page.description,
      path: page.path,
      keywords: page.keywords,
    })
  }
  const legacy = legacyPages.find((r) => r.from === path)
  return legacy ? redirectMetadata(legacy.to) : {}
}

export default function CatchAllPage({ params }: { params: { path: string[] } }) {
  const path = toPath(params.path)
  const page = landingPagesContent.find((p) => p.path === path)
  if (page) return <LandingPageView page={page} />
  const legacy = legacyPages.find((r) => r.from === path)
  if (legacy) return <RedirectPage to={legacy.to} />
  notFound()
}
