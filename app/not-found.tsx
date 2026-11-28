import type { Metadata } from "next"
import Link from "next/link"
import { MainAction } from "@/components/hex"
import { PageShell } from "@/components/page-shell"
import { routes } from "@/lib/site"

export const metadata: Metadata = {
  title: "Seite nicht gefunden",
  robots: { index: false, follow: true },
}

/** 404. As a static export this is written to 404.html; nginx serves it with `error_page 404 /404.html`. */
export default function NotFound() {
  return (
    <PageShell>
      <section className="wrap pagehead" data-loc="not-found">
        <h1>Diese Seite gibt es nicht</h1>
        <p className="lead">Die Adresse stimmt nicht, oder die Seite ist umgezogen. Hier geht es weiter:</p>
        <ul className="linklist" style={{ marginTop: "1.5rem" }}>
          <li>
            <Link href={routes.home}>Startseite</Link>
          </li>
          <li>
            <Link href={routes.pricing}>Preise</Link>
          </li>
          <li>
            <Link href={routes.blog}>Blog</Link>
          </li>
        </ul>
        <MainAction />
      </section>
    </PageShell>
  )
}
