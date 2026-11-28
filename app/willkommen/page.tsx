import type { Metadata } from "next"
import { hexClass } from "@/components/hex"
import { OutLink } from "@/components/out-link"
import { PageShell } from "@/components/page-shell"
import { billing } from "@/lib/billing"
import { APP_ACTION, appHomeUrl, cancelMailUrl, contactEmail } from "@/lib/links"
import { pageMetadata } from "@/lib/metadata"
import { buyable } from "@/lib/prices"

/** Where Stripe sends people after paying (success URL of each payment link). */
export const metadata: Metadata = pageMetadata({
  title: "Danke, dein Abo läuft",
  description: "Die Zahlung ist angekommen. Hier geht es zur App.",
  path: billing.successPath,
  noindex: true,
})

export default function WelcomePage() {
  return (
    <PageShell>
      <section className="wrap pagehead" data-loc="page-head">
        <h1>Danke. Dein Abo läuft.</h1>
        <p className="lead">
          Die Zahlung ist bei Stripe angekommen, die Quittung kommt per E-Mail. Du lernst in der App einfach weiter.
        </p>
        <OutLink href={appHomeUrl} className={hexClass("l")} hex>
          {APP_ACTION}
        </OutLink>
      </section>

      <section className="sec" data-loc="details">
        <div className="wrap">
          <div className="prose">
          <h2>So kündigst du</h2>
          {buyable.portal ? (
            <p>
              Im Kundenportal von Stripe:{" "}
              <OutLink href={billing.portalUrl} event="portal_click">
                Abo verwalten und kündigen
              </OutLink>
              . Du meldest dich
              mit der E-Mail-Adresse an, mit der bezahlt wurde, und kannst dort jederzeit kündigen.
            </p>
          ) : (
            <p>
              Mit einer E-Mail an <a href={cancelMailUrl}>{contactEmail}</a>. Schreib die Adresse dazu, mit
              der bezahlt wurde. Kündigen kannst du jederzeit.
            </p>
          )}
          <h2>Etwas stimmt nicht</h2>
          <p>
            Schreib an <a href={`mailto:${contactEmail}`}>{contactEmail}</a>. Du bekommst eine
            Antwort von Kevin, der Vocafy gebaut hat.
          </p>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
