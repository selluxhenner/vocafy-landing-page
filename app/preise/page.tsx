import type { Metadata } from "next"
import Link from "next/link"
import { ClosingAction } from "@/components/closing-action"
import { CoreBuy } from "@/components/core-buy"
import { FaqAccordion } from "@/components/faq-accordion"
import { MainAction, hexClass } from "@/components/hex"
import { NoPayReason } from "@/components/no-pay-reason"
import { JsonLd } from "@/components/json-ld"
import { OutLink } from "@/components/out-link"
import { PageShell } from "@/components/page-shell"
import { PriceTable } from "@/components/price-table"
import { billing } from "@/lib/billing"
import { cancelMailUrl, contactEmail, proInterestUrl } from "@/lib/links"
import { pageMetadata } from "@/lib/metadata"
import { buyable, price, proPlans, todayFeatures } from "@/lib/prices"
import { pricingFaqs } from "@/lib/site-faqs"
import { routes } from "@/lib/site"
import { breadcrumbSchema, faqPageSchema, graph, webPageSchema } from "@/lib/structured-data"

const title = `Preise: ${billing.trialDays} Tage testen, dann Core ab ${price.coreMonthly} im Monat`
const description = `Vocafy ${billing.trialDays} Tage kostenlos testen, ohne Zahlungsdaten. Danach Core für ${price.coreMonthly} im Monat oder ${price.coreYearly} im Jahr. Pro ist in Arbeit.`

export const metadata: Metadata = pageMetadata({ title, description, path: routes.pricing })

export default function PricingPage() {
  const { pro } = billing.plans
  const jsonLd = graph(
    webPageSchema({ title, description, path: routes.pricing }),
    faqPageSchema(pricingFaqs),
    breadcrumbSchema([
      { name: "Start", path: "/" },
      { name: "Preise", path: routes.pricing },
    ]),
  )

  return (
    <PageShell>
      <JsonLd data={jsonLd} />

      <section className="wrap pagehead" data-loc="page-head">
        <h1>Preise</h1>
        <p className="lead">
          {billing.trialDays} Tage testest du alles, ohne Zahlungsdaten. Danach kostet Core {price.coreMonthly} im Monat
          oder {price.coreYearly} im Jahr.
        </p>
        <MainAction size="l" />
      </section>

      <section className="sec" aria-labelledby="vergleich" data-loc="compare">
        <div className="wrap stack-l">
          <h2 id="vergleich">Test, Core und Pro im Vergleich</h2>
          <PriceTable full />
        </div>
      </section>

      <section className="sec" aria-label="Core und Pro" data-loc="plans">
        <div className="wrap">
          <hr className="rule" />
          <div className="buy">
            <CoreBuy />

            <div className="buy-col">
              <h2>
                {pro.name}: in Arbeit
              </h2>
              <p className="buy-price">
                {price.proMonthly} <small>im Monat, geplant</small>
              </p>
              <p>
                Pro kann noch nicht gekauft werden, weil es diese Funktionen in der App noch nicht gibt. Das ist
                geplant, fest ist es noch nicht:
              </p>
              <ul>
                {proPlans.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <OutLink href={proInterestUrl} className={hexClass("m", true)} event="pro_interest" hex>
                Ich will Pro
              </OutLink>
              <p className="small muted">Du sagst uns damit nur Bescheid. Es kostet nichts und du kaufst nichts.</p>
            </div>
          </div>
          <NoPayReason />
        </div>
      </section>

      <section className="sec" aria-labelledby="drin" data-loc="details">
        <div className="wrap">
          <div className="prose">
          <h2 id="drin">Das ist im Test und in Core drin</h2>
          <ul>
            {todayFeatures.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>Vocafy läuft im Browser auf Handy, Tablet und Computer. Zu installieren gibt es nichts.</p>

          <h2 id="unter-18">Unter 18</h2>
          <p>
            Für ein Abo brauchst du das Ja eines Elternteils. Zeig ihnen die Seite{" "}
            <Link href={routes.parents}>Für Eltern</Link>: Dort steht, was Vocafy ist, was es kostet und wie sie für dich
            bezahlen.
          </p>

          <h2 id="kuendigen">So kündigst du</h2>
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
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="fragen" data-loc="faq">
        <div className="wrap stack-l">
          <h2 id="fragen">Fragen zu den Preisen</h2>
          <FaqAccordion faqs={pricingFaqs} />
        </div>
      </section>

      <ClosingAction />
    </PageShell>
  )
}
