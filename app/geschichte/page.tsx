import type { Metadata } from "next"
import { ClosingAction } from "@/components/closing-action"
import { JsonLd } from "@/components/json-ld"
import { PageShell } from "@/components/page-shell"
import { Timeline } from "@/components/timeline"
import { billing } from "@/lib/billing"
import { facts } from "@/lib/facts"
import { pageMetadata } from "@/lib/metadata"
import { price } from "@/lib/prices"
import { routes } from "@/lib/site"
import { breadcrumbSchema, graph, webPageSchema } from "@/lib/structured-data"

const title = "Wie Vocafy entstanden ist"
const description =
  "Kevin Schmid erzählt, wie er Vocafy 2023 als Schüler angefangen hat: vom ersten Prototyp über die Hexagone und die Maturaarbeit bis zum Tag, an dem es Geld kostet."

export const metadata: Metadata = pageMetadata({ title, description, path: routes.story })

const thousands = (n: number) => n.toLocaleString("de-CH").replace(/[’']/g, "'")

/**
 * The story in Kevin's first person. Every date and number is in lib/facts.ts or in his project
 * notes. No other person is named. Where the notes say nothing, this page says nothing.
 */
export default function StoryPage() {
  const jsonLd = graph(
    webPageSchema({ title, description, path: routes.story }),
    breadcrumbSchema([
      { name: "Start", path: "/" },
      { name: "Geschichte", path: routes.story },
    ]),
  )

  return (
    <PageShell>
      <JsonLd data={jsonLd} />

      <section className="wrap pagehead" data-loc="page-head">
        <h1>{title}</h1>
        <p className="lead">
          Ich bin Kevin Schmid. Ich habe Vocafy 2023 als Schüler angefangen und programmiere es bis heute selbst.
        </p>
        {/* TODO:KEVIN photo: a photo of Kevin belongs here (his own, no stock picture). The slot renders nothing while empty. */}
      </section>

      <section className="sec" data-loc="story">
        <div className="wrap story">
          <div className="prose">
            <h2>Frühling 2023: ein Lernprogramm, das mich ärgerte</h2>
            <p>
              Für die Voci-Tests an der Kantonsschule lernte ich mit einem Programm, bei dem ich die Wörter tippen
              musste. Tippte ich eines falsch, zeigte es mir kurz die Lösung und ging zum nächsten Wort. Selbst richtig
              schreiben musste ich es nie. So blieb mir das Falsche im Kopf.
            </p>
            <p>
              Zwischen März und April 2023 baute ich darum einen ersten Prototyp: eine einzige Seite, die Wortlisten
              standen fest im Code. Auf der Liste für später stand schon damals der Punkt, um den es bis heute geht:
              falsch geschriebene Wörter nochmal schreiben.
            </p>

            <h2>{facts.onlineSince.label}: vocafy.ch geht online</h2>
            <p>
              Im {facts.onlineSince.label} stand die Seite im Netz. In den Monaten danach kamen ein Server, eine
              Datenbank und Konten dazu, damit der Fortschritt bleibt, wenn man die Seite schliesst.
            </p>
            <p>
              Vocafy war nie nur für Sprachen gedacht. Eine Kollegin hat damit über 400 Pflanzen gelernt, für ihre
              Lehrabschlussprüfung als Gärtnerin.
            </p>

            <h2>Dezember 2023: alles wird sechseckig</h2>
            <p>
              Die erste Fassung sah anderen Lernseiten zu ähnlich. Im Dezember 2023 habe ich das Design neu gemacht.
              Seither besteht Vocafy aus Hexagonen: die Navigation, die Kacheln, das Logo.
            </p>

            <h2>2024: Maturaarbeit und {facts.survey.answers} Antworten</h2>
            <p>
              Vocafy wurde meine Maturaarbeit an der {facts.survey.where}: ein Marketingkonzept für die eigene
              Lernseite. Im {facts.survey.when} fragte ich per E-Mail alle Klassen, was sie von einer Lernseite
              erwarten. {facts.survey.answers} Schülerinnen und Schüler antworteten. Am häufigsten auf dem ersten Platz
              stand: {facts.survey.topWish}, bei {facts.survey.topWishFirstPlace} von {facts.survey.answers}. Im Dezember{" "}
              {facts.thesis.year} habe ich die Arbeit abgegeben, sie bekam die Note {facts.thesis.grade}.
            </p>
            <p>
              Im selben Jahr startete ich ein TikTok-Konto für Vocafy. Die ersten Videos sah kaum jemand. Nach einem
              halben Jahr, gezählt im {facts.tiktok2024.asOf}, waren es {thousands(facts.tiktok2024.views)} Aufrufe.
            </p>

            <h2>{facts.productHunt}: Product Hunt</h2>
            <p>An diesem Tag habe ich Vocafy auf Product Hunt vorgestellt.</p>

            <h2>November 2026: warum Vocafy jetzt Geld kostet</h2>
            {/* TODO:KEVIN: the reason in this paragraph is written from the launch plan (low price, a price for pocket money) and the survey. Replace it with your own words if your reason is another one. */}
            <p>
              Seit {facts.onlineSince.label} hat Vocafy nichts gekostet. Jetzt testest du {billing.trialDays} Tage lang
              alles ohne Zahlungsdaten, danach kostet Core {price.coreMonthly} im Monat oder {price.coreYearly} im Jahr.
              In meiner Umfrage waren teure Abos einer der Punkte, über die sich viele bei Lernseiten geärgert haben.
              Darum soll Core ein Preis sein, den man vom Sackgeld bezahlen kann. Mit dem Geld bezahle ich den Server
              und die Zeit, in der ich an Vocafy weiterbaue.
            </p>

            <h2>Was ich vorhabe</h2>
            <p>
              Das sind Pläne, gebaut ist davon noch nichts. Wörter sollen nach ein paar Tagen von selbst wiederkommen,
              bevor du sie vergisst. Zu jedem Wort soll es einen Beispielsatz geben und die Aussprache zum Anhören. Und
              eine Klasse soll ihre Listen gemeinsam lernen können.
            </p>
          </div>

          <aside aria-labelledby="zeit">
            <h2 id="zeit">Die Jahre im Massstab</h2>
            <p className="muted small" style={{ marginTop: "0.5rem" }}>
              Jeder Monat ist gleich hoch, die Abstände stimmen also.
            </p>
            <Timeline />
          </aside>
        </div>
      </section>

      <ClosingAction />
    </PageShell>
  )
}
