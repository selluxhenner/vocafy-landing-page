import type { Metadata } from "next"
import { PageShell } from "@/components/page-shell"
import { Prose } from "@/components/prose"
import { Reveal } from "@/components/reveal"
import { pageMetadata } from "@/lib/metadata"
import { site, routes } from "@/lib/site"

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Impressum & Legal Notice",
    description: "Legal notice (Impressum) for Vocafy — company information, contact details, liability disclaimer, copyright and privacy notice.",
    path: routes.impressum,
  }),
  robots: { index: false, follow: true },
}

export default function ImpressumPage() {
  return (
    <PageShell>
      <section className="relative overflow-hidden py-16 md:py-20">
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />
        </div>
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <Reveal direction="up">
              <span className="eyebrow">Legal</span>
              <h1 className="font-display mt-4 text-4xl font-semibold text-white md:text-5xl">Impressum</h1>
              <p className="mt-4 text-gray-400">
                Anbieterkennung gemäss Art. 3 lit. s UWG und Art. 13 DSG für {site.name} ({site.url}).
              </p>
            </Reveal>

            <Reveal direction="up" delay={0.1}>
              <Prose className="mt-10">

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
                  <strong>E-Mail:</strong>{" "}
                  <a href="mailto:Kev.schmid2006@gmail.com">Kev.schmid2006@gmail.com</a>
                  <br />
                  <strong>Website:</strong> <a href={site.url}>{site.url}</a>
                </p>

                <h2>Haftungsausschluss</h2>
                <h3>Haftung für Inhalte</h3>
                <p>
                  Alle Inhalte dieser Website werden mit grösster Sorgfalt erstellt. Dennoch kann
                  keine Gewähr für Richtigkeit, Vollständigkeit oder Aktualität übernommen werden.
                  Für Inhalte externer Links sind ausschliesslich deren Betreiber verantwortlich.
                </p>
                <h3>Haftung für Links</h3>
                <p>
                  Diese Website enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss
                  haben. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber
                  verantwortlich. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend
                  entfernen.
                </p>

                <h2>Urheberrecht</h2>
                <p>
                  Die durch den Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem
                  schweizerischen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der
                  Verwertung ausserhalb der Grenzen des Urheberrechts bedürfen der schriftlichen Zustimmung des
                  jeweiligen Autors. Downloads und Kopien dieser Seite sind nur für den privaten, nicht
                  kommerziellen Gebrauch gestattet. Name, Logo und Markenzeichen von {site.name} sind Eigentum
                  ihrer jeweiligen Inhaber.
                </p>

                <h2>Datenschutz</h2>
                <p>
                  {site.name} verarbeitet personenbezogene Daten ausschliesslich zur Bereitstellung
                  des Dienstes und zur Verbesserung der Nutzererfahrung. Erhobene Daten werden
                  vertraulich behandelt und nicht an Dritte verkauft. Bei Fragen zum Datenschutz
                  kontaktieren Sie uns unter <a href="mailto:Kev.schmid2006@gmail.com">Kev.schmid2006@gmail.com</a>.
                </p>
                <p>
                  <em>Stand: Juni 2026.</em>
                </p>

              </Prose>
            </Reveal>
          </div>
        </div>
      </section>
    </PageShell>
  )
}