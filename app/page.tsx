import Link from "next/link"
import { Band } from "@/components/band"
import { ClosingAction } from "@/components/closing-action"
import { FaqAccordion } from "@/components/faq-accordion"
import { MainAction } from "@/components/hex"
import { JsonLd } from "@/components/json-ld"
import { PageShell } from "@/components/page-shell"
import { PriceTable } from "@/components/price-table"
import { RoundStrip } from "@/components/round-strip"
import { TypingDemo } from "@/components/typing-demo"
import { facts } from "@/lib/facts"
import { price, termsLine } from "@/lib/prices"
import { homeFaqs } from "@/lib/site-faqs"
import { routes } from "@/lib/site"
import { faqPageSchema } from "@/lib/structured-data"

const thousands = (n: number) => n.toLocaleString("de-CH").replace(/[’']/g, "'")

export default function HomePage() {
  return (
    <PageShell>
      {/* FAQ schema for exactly the six questions this page shows */}
      <JsonLd data={faqPageSchema(homeFaqs)} />

      {/* Opening: the sentence, the typing demo, the action, the terms. Fits a 375 x 667 phone. */}
      <section className="hero" data-loc="hero">
        <Band />
        <div className="wrap hero-grid">
          <h1>
            <span>Falsch getippt?</span> <span>Dann tippst du es nochmal richtig.</span>
          </h1>
          <div className="hero-demo">
            <TypingDemo />
          </div>
          <div className="hero-action">
            <MainAction size="l" />
            <p className="terms num">{termsLine}</p>
          </div>
        </div>
      </section>

      {/* One round, in captures of the app */}
      <section className="sec" aria-labelledby="runde" data-loc="round">
        <div className="wrap round-head">
          <h2 id="runde">So läuft eine Runde im Vokabeltrainer</h2>
          <p className="measure muted">
            Fünf Aufnahmen aus der App am Handy. Ihre Knöpfe sind englisch beschriftet, deine Wörter sind die aus
            deinem Schulbuch.
          </p>
        </div>
        <RoundStrip />
      </section>

      {/* Prices */}
      <section className="sec" aria-labelledby="preise" data-loc="prices">
        <div className="wrap stack-l">
          <h2 id="preise">Was es kostet</h2>
          <PriceTable />
          <div className="prices-foot">
            <MainAction />
            <p className="measure">
              Der Test braucht keine Zahlungsdaten und verlängert sich nicht von selbst. Wie du Core kaufst und
              kündigst, steht bei den <Link href={routes.pricing}>Preisen</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* For parents: the one violet field of the site */}
      <section className="parents" aria-labelledby="eltern" data-loc="parents">
        <div className="wrap parents-in">
          <h2 id="eltern">Für Eltern</h2>
          <div className="stack">
            <p>
              Mit Vocafy tippt dein Kind seine Schulwörter, bis sie sitzen: Was falsch war, tippt es nochmal richtig.
              Die ersten {price.trialDays} Tage sind ein Test ohne Zahlungsdaten, danach kostet Core {price.coreMonthly}{" "}
              im Monat oder {price.coreYearly} im Jahr. Die Daten liegen auf einem Server in Deutschland, bezahlt wird
              über Stripe.
            </p>
            <p>
              <Link href={routes.parents} className="more">
                Alles für Eltern auf einer Seite
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Who built it */}
      <section className="sec" aria-labelledby="gebaut" data-loc="maker">
        <div className="wrap maker">
          <h2 id="gebaut">Von einem Schüler gebaut</h2>
          <div className="stack measure">
            {/* TODO:KEVIN photo: there is no photo of Kevin yet. It belongs here (his own photo, no stock picture). The slot renders nothing while empty. */}
            <p>
              Kevin Schmid ging an die Kantonsschule Wil, als er im Frühling 2023 mit Vocafy anfing. Das Lernprogramm,
              das er damals nutzte, liess ihn falsch getippte Wörter nicht nochmal schreiben. Also baute er eines,
              das genau das verlangt.
            </p>
            <p>
              Seit {facts.onlineSince.label} ist vocafy.ch online. Im {facts.wordLists.asOf} lagen{" "}
              <span className="num">{facts.wordLists.value}</span> Wortlisten mit rund{" "}
              <span className="num">{thousands(facts.wordPairs.value)}</span> Wortpaaren darin, und über 60 Konten
              waren angelegt.
            </p>
            <p>
              <Link href={routes.story} className="more">
                Die ganze Geschichte
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Questions */}
      <section className="sec" aria-labelledby="fragen" data-loc="faq">
        <div className="wrap stack-l">
          <h2 id="fragen">Fragen</h2>
          <FaqAccordion faqs={homeFaqs} />
        </div>
      </section>

      <ClosingAction />
    </PageShell>
  )
}
