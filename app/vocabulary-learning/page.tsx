import type { Metadata } from "next"
import { LandingPageView } from "@/components/landing-page-view"
import { getLandingPage } from "@/lib/landing-pages"
import { pageMetadata } from "@/lib/metadata"

const page = getLandingPage("vocabulary-learning")!

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.description,
  path: page.path,
  keywords: page.keywords,
})

export default function VocabularyLearningPage() {
  return <LandingPageView page={page} />
}
