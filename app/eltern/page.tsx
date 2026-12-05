import type { Metadata } from "next"
import Link from "next/link"
import { ClosingAction } from "@/components/closing-action"
import { FaqAccordion } from "@/components/faq-accordion"
import { JsonLd } from "@/components/json-ld"
import { TrackOnOpen } from "@/components/measure"
import { OutLink } from "@/components/out-link"
import { PageShell } from "@/components/page-shell"
import { billing } from "@/lib/billing"
import { facts } from "@/lib/facts"
import { faqsByQuestion } from "@/lib/faqs"
import { cancelMailUrl, contactEmail } from "@/lib/links"
import { pageMetadata } from "@/lib/metadata"
import { buyable, price } from "@/lib/prices"
import { routes } from "@/lib/site"
import { breadcrumbSchema, faqPageSchema, graph, webPageSchema } from "@/lib/structured-data"

// Topic of this page: parents who want to help their child learn vocabulary ("Kind Vokabeln lernen helfen").
const title = "Kind beim Vokabeln lernen helfen: für Eltern"
const description = `So hilfst du deinem Kind beim Vokabeln lernen, auch ohne die Sprache zu können. Und was Vocafy ist und kostet: ${billing.trialDays} Tage testen, dann ${price.coreMonthly} im Monat.`

/** Questions parents ask, answered on this page (lib/faqs.ts). */
const parentFaqs = faqsByQuestion(
  "Wie kann ich meinem Kind beim Vokabeln lernen helfen?",
  "Muss ich die Fremdsprache selbst können, um mein Kind abzufragen?",
  "Soll ich mein Kind am Abend vor dem Vokabeltest noch abfragen?",
)

export const metadata: Metadata = pageMetadata({ title, description, path: routes.parents })

export default function ParentsPage() {
  const jsonLd = graph(
    webPageSchema({ title, description, path: routes.parents }),
    breadcrumbSchema([
      { name: "Start", path: "/" },
      { name: "Für Eltern", path: routes.parents },
    ]),
    faqPageSchema(parentFaqs),
  )

  return (
    <PageShell>
      <JsonLd data={jsonLd} />
      <TrackOnOpen event="parents_open" />

      {/* The violet field: the colour of everything addressed to parents */}
      <section className="parents" data-loc="page-head">
        <div className="wrap pagehead">
          <h1>Für Eltern: wenn dein Kind Vokabeln lernen muss</h1>
          <p className="lead">
            Dein Kind hat dir diese Seite gezeigt, weil es mit Vocafy für die Schule lernen will. Hier steht kurz, was
            das ist, was es kostet, wo die Daten liegen und wie du beim Vokabeln lernen helfen kannst, auch ohne die
            Sprache selbst zu können.
          </p>
        </div>
      </section>

      <section className="sec" data-loc="details">
        <div className="wrap">
          <div className="prose">
          <h2>Was Vocafy ist</h2>
          <p>
            Ein Vokabeltrainer im Browser, für Englisch, Französisch und jede andere Sprache, in der es in der Schule
            Wörter zu lernen gibt. Gebaut hat ihn Kevin Schmid aus der Schweiz, als er selbst noch Schüler war. Online
            ist Vocafy seit {facts.onlineSince.label}.
          </p>

          <h2>Was dein Kind darin macht</h2>
          <p>
            Es tippt die Wörter aus seinem Schulbuch als Liste ein oder fügt sie als Text ein. Dann lernt es in Runden
            von {facts.roundSize} Wörtern: Vocafy zeigt ein Wort, dein Kind tippt die Übersetzung. Ist sie falsch,
            erscheint die richtige Antwort, und das Wort muss nochmal richtig getippt werden, bevor es weitergeht. Zu
            jeder Liste gibt es einen Test und eine Übung zum Zuordnen, und Vocafy merkt sich pro Wort, wie gut es
            sitzt.
          </p>
          <p>Es gibt keine Werbung, keine Chats und keine Käufe innerhalb der App. Die Oberfläche der App ist auf Englisch.</p>

          <h2>Was es kostet</h2>
          <p>
            Die ersten {billing.trialDays} Tage sind ein Test. Er braucht keine Zahlungsdaten und geht nicht von selbst
            in ein Abo über. Danach kostet Vocafy Core {price.coreMonthly} im Monat oder {price.coreYearly} im Jahr, das
            sind {price.coreYearlyPerMonth} im Monat. Ein teureres Abo mit dem Namen Pro ist in Arbeit und kann noch
            nicht gekauft werden.
          </p>

          <h2>So bezahlst du für dein Kind</h2>
          <p>
            Auf der Seite <Link href={routes.pricing}>Preise</Link> wählst du Monat oder Jahr und bezahlst bei Stripe,
            einem Zahlungsanbieter. Gib dort die E-Mail-Adresse an, an die die Quittung gehen soll. Solange auf der
            Seite Preise noch kein Kaufknopf steht, ist der Kauf noch nicht eingeschaltet: Dann kann dein Kind erst
            testen.
          </p>

          <h2>So kündigst du</h2>
          {buyable.portal ? (
            <p>
              Jederzeit im Kundenportal von Stripe:{" "}
              <OutLink href={billing.portalUrl} event="portal_click">
                Abo verwalten und kündigen
              </OutLink>
              . Du
              meldest dich mit der E-Mail-Adresse an, mit der bezahlt wurde.
            </p>
          ) : (
            <p>
              Jederzeit mit einer E-Mail an <a href={cancelMailUrl}>{contactEmail}</a>. Schreib die Adresse
              dazu, mit der bezahlt wurde.
            </p>
          )}

          <h2>Wo die Daten liegen</h2>
          <p>
            Vocafy läuft auf einem Server von Hetzner in Deutschland. Gespeichert werden das Konto deines Kindes, seine
            Wortlisten und sein Lernfortschritt. Die Zahlung läuft über Stripe, die Zahlungsdaten bleiben dort.
          </p>
          <p>
            Wortlisten sind in der App für andere sichtbar, damit man sie teilen kann. In eine Wortliste gehören darum
            keine persönlichen Angaben. Mehr steht in der <Link href={routes.privacy}>Datenschutzerklärung</Link>.
          </p>

          <h2>Kontakt</h2>
          <p>
            Schreib an <a href={`mailto:${contactEmail}`}>{contactEmail}</a>. Die Antwort kommt
            von Kevin selbst. Wie Vocafy entstanden ist, steht in der <Link href={routes.story}>Geschichte</Link>.
          </p>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="fragen" data-loc="faq">
        <div className="wrap stack-l">
          <h2 id="fragen">Häufige Fragen von Eltern</h2>
          <FaqAccordion faqs={parentFaqs} />
          <p className="measure">
            Mehr dazu im Blog:{" "}
            <Link href={`${routes.blog}/vokabeltest-morgen`}>Vokabeltest morgen: so lernst du heute Abend noch</Link> und{" "}
            <Link href={`${routes.blog}/wie-viele-vokabeln-pro-tag`}>Wie viele Vokabeln pro Tag?</Link>
          </p>
        </div>
      </section>

      <ClosingAction
        title="Erst testen, dann entscheiden"
        text="Dein Kind kann sofort anfangen. Zahlungsdaten braucht es dafür nicht."
      />
    </PageShell>
  )
}
