import type { Metadata } from "next"
import { PageShell } from "@/components/page-shell"
import { StartFlow } from "@/components/start-flow"
import { billing } from "@/lib/billing"
import { pageMetadata } from "@/lib/metadata"
import { routes } from "@/lib/site"

export const metadata: Metadata = pageMetadata({
  title: "Kostenlos testen: drei Fragen, dann dein Lernplan",
  description: `Sag, welche Sprache du lernst, wann dein Test ist und wie viele Wörter es sind. Du siehst, wie viele Runden das pro Tag sind, und startest deine ${billing.trialDays} Testtage.`,
  path: routes.start,
})

export default function StartPage() {
  return (
    <PageShell>
      <StartFlow />
    </PageShell>
  )
}
