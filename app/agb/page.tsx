import type { Metadata } from "next"
import { LegalDocView } from "@/components/legal-doc"
import { agb } from "@/lib/legal"
import { pageMetadata } from "@/lib/metadata"
import { routes } from "@/lib/site"

// Not indexed: a legal text is not a search result, and this one is a draft while `reviewed` is false.
export const metadata: Metadata = pageMetadata({
  title: agb.title,
  description: "Allgemeine Geschäftsbedingungen von Vocafy: Testphase, Abo, Preise, Kündigung.",
  path: routes.terms,
  noindex: true,
})

export default function Page() {
  return <LegalDocView doc={agb} />
}
