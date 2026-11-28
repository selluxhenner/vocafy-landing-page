import { facts } from "@/lib/facts"

/**
 * One round in pictures. Every picture is a capture of the live app on a phone
 * (marketing_fabric/vocafy/captures, cropped to the top of the screen), never a rebuilt screen.
 */
const shots = [
  {
    file: "runde-1-frage",
    alt: "App-Aufnahme: Wort 1 von 8, «Astronom(in)», darunter ein leeres Antwortfeld.",
    text: `Eine Runde hat ${facts.roundSize} Wörter. Du siehst ein Wort und tippst die Übersetzung.`,
  },
  {
    file: "runde-2-fehler",
    alt: "App-Aufnahme: getippt wurde «astronomist». Darüber steht die richtige Antwort «astronomer», die letzten zwei Buchstaben rot.",
    text: "Falsch getippt: Die richtige Antwort erscheint, der Fehler ist rot.",
  },
  {
    file: "runde-3-nachtippen",
    alt: "App-Aufnahme: im Antwortfeld steht jetzt «astronomer».",
    text: "Du tippst das Wort nochmal richtig. Erst dann kommt das nächste.",
  },
  {
    file: "runde-4-fertig",
    alt: "App-Aufnahme nach der Runde: Übersicht «Wrong Answers», hier ohne Einträge.",
    text: "Runde fertig. Die Übersicht zeigt, welche Wörter noch nicht sitzen.",
  },
  {
    file: "runde-5-test",
    alt: "App-Aufnahme: «Prepare your test», Einstellungen vor dem Test.",
    text: "Dann der Test: eine zufällige Auswahl aus deiner Liste, am Ende steht, wie viel Prozent richtig waren.",
  },
] as const

export function RoundStrip() {
  return (
    <ol className="strip" aria-label="Eine Runde in fünf Bildern">
      {shots.map((shot, i) => (
        <li key={shot.file}>
          <figure>
            <picture>
              <source
                type="image/avif"
                srcSet={`/app/${shot.file}-480.avif 480w, /app/${shot.file}-780.avif 780w`}
                sizes="(min-width: 1180px) 18vw, 280px"
              />
              <img
                src={`/app/${shot.file}-780.webp`}
                srcSet={`/app/${shot.file}-480.webp 480w, /app/${shot.file}-780.webp 780w`}
                sizes="(min-width: 1180px) 18vw, 280px"
                width={780}
                height={947}
                alt={shot.alt}
                loading="lazy"
                decoding="async"
              />
            </picture>
            <figcaption>
              <span className="stepmark" aria-hidden="true">
                {i + 1}
              </span>
              <span>{shot.text}</span>
            </figcaption>
          </figure>
        </li>
      ))}
    </ol>
  )
}
