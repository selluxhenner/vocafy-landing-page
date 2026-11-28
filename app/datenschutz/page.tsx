import type { Metadata } from "next"
import { LegalDocView } from "@/components/legal-doc"
import { datenschutz } from "@/lib/legal"
import { pageMetadata } from "@/lib/metadata"
import { routes } from "@/lib/site"

// Not indexed: a legal text is not a search result, and this one is a draft while `reviewed` is false.
export const metadata: Metadata = pageMetadata({
  title: datenschutz.title,
  description: "Datenschutzerklärung von Vocafy: welche Daten die Website und die App bearbeiten und wozu.",
  path: routes.privacy,
  noindex: true,
})

export default function Page() {
  return <LegalDocView doc={datenschutz} />
}
