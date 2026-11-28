import type { Metadata } from "next"
import { PageShell } from "@/components/page-shell"
import { Prose } from "@/components/prose"
import { contactEmail } from "@/lib/links"
import { pageMetadata } from "@/lib/metadata"
import { site, routes } from "@/lib/site"

export const metadata: Metadata = pageMetadata({
  title: "Impressum",
  description: `Impressum von ${site.name}: Anbieter, Kontakt, Haftungsausschluss, Urheberrecht und Datenschutz.`,
  path: routes.impressum,
  noindex: true,
})

/** The wording of this page is the owner's and stays as it was; only the look changed. */
export default function ImpressumPage() {
  return (
    <PageShell>
      <section className="wrap pagehead">
        <h1>Impressum</h1>
        <p className="lead">
          Anbieterkennung gemäss Art. 3 lit. s UWG und Art. 13 DSG für {site.name} ({site.url}).
        </p>
      </section>

      <section className="sec" data-loc="legal">
        <div className="wrap">
          <Prose>
            <h2>Anbieter / Betreiber</h2>
            <p>
              <strong>Name:</strong> Kevin Schmid
              <br />
              <strong>Website:</strong> <a href="https://serviweb.ch">serviweb.ch</a>
              <br />
              <strong>Land:</strong> Schweiz
            </p>

            <h2>Kontakt</h2>
            <p>
              <strong>E-Mail:</strong> <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
              <br />
              <strong>Website:</strong> <a href={site.url}>{site.url}</a>
            </p>

            <h2>Haftungsausschluss</h2>
            <h3>Haftung für Inhalte</h3>
            <p>
              Alle Inhalte dieser Website werden mit grösster Sorgfalt erstellt. Dennoch kann keine Gewähr für
              Richtigkeit, Vollständigkeit oder Aktualität übernommen werden. Für Inhalte externer Links sind
              ausschliesslich deren Betreiber verantwortlich.
            </p>
            <h3>Haftung für Links</h3>
            <p>
              Diese Website enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Für
              die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber verantwortlich. Bei
              Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend entfernen.
            </p>

            <h2>Urheberrecht</h2>
            <p>
              Die durch den Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem
              schweizerischen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung
              ausserhalb der Grenzen des Urheberrechts bedürfen der schriftlichen Zustimmung des jeweiligen Autors.
              Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet. Name,
              Logo und Markenzeichen von {site.name} sind Eigentum ihrer jeweiligen Inhaber.
            </p>

            <h2>Datenschutz</h2>
            <p>
              {site.name} verarbeitet personenbezogene Daten ausschliesslich zur Bereitstellung des Dienstes und zur
              Verbesserung der Nutzererfahrung. Erhobene Daten werden vertraulich behandelt und nicht an Dritte
              verkauft. Bei Fragen zum Datenschutz kontaktieren Sie uns unter{" "}
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
            </p>
            <p>Stand: Juni 2026.</p>
          </Prose>
        </div>
      </section>
    </PageShell>
  )
}
