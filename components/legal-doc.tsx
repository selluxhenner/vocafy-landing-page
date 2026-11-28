import { PageShell } from "@/components/page-shell"
import { Prose } from "@/components/prose"
import type { LegalDoc } from "@/lib/legal"

/** A legal page rendered from lib/legal.ts. While `reviewed` is false, a visible note says the text is a draft. */
export function LegalDocView({ doc }: { doc: LegalDoc }) {
  const empty = doc.sections.length === 0 && doc.intro === ""
  return (
    <PageShell>
      <section className="wrap pagehead">
        <h1>{doc.title}</h1>
        {!doc.reviewed ? (
          <p className="note" style={{ marginTop: "1.5rem" }}>
            Entwurf: Dieser Text ist noch nicht rechtlich geprüft. Er kann sich ändern, bevor Vocafy Geld annimmt.
          </p>
        ) : null}
      </section>
      <section className="sec" data-loc="legal">
        <div className="wrap">
          <Prose>
            {empty ? <p>Dieser Text ist in Arbeit.</p> : null}
            {doc.intro ? <p>{doc.intro}</p> : null}
            {doc.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </section>
            ))}
            <p className="muted small">Stand: {doc.updated}</p>
          </Prose>
        </div>
      </section>
    </PageShell>
  )
}
