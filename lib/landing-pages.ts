/**
 * Content for the SEO landing pages (/vokabeln-lernen, /vokabeltest,
 * /sprachen-lernen, /quizlet-alternative). Reuses the blog Block model and pulls FAQ
 * subsets from the shared FAQ source so the FAQPage schema stays consistent site-wide.
 *
 * Landing pages are concise (~500–800 words) and scannable; the long-form content
 * lives in the blog.
 *
 * One search topic per page (December 2026), so no two pages compete for the same query:
 *  /vokabeln-lernen     "Vokabeln lernen", "wie lernt man am besten Vokabeln"
 *  /vokabeltest         "Vokabeltest üben / vorbereiten", "Vokabeln abfragen"
 *  /sprachen-lernen     "Englisch Vokabeln lernen" (Französisch has its own article)
 *  /quizlet-alternative "Quizlet Alternative"
 * The home page holds "Vokabeltrainer", the articles hold the narrower topics (see lib/blog.ts). Every product statement is checked against the app as it is
 * today (Vocafy 3.0); prices come from lib/billing.ts, other numbers from lib/facts.ts.
 */
import type { Block } from "./blog"
import { routes } from "./site"

export interface LandingSection {
  id: string
  heading: string
  blocks: Block[]
}

export interface LandingPage {
  slug: string
  path: string
  eyebrow: string
  h1: string
  lead: string
  metaTitle: string
  description: string
  keywords: string[]
  intro: Block[]
  sections: LandingSection[]
  /** Questions from lib/faqs.ts, by their exact wording. Each question belongs to one page only. */
  faqs: string[]
  related: { label: string; href: string }[]
  ctaTitle: string
  ctaDescription: string
}

export const landingPagesContent: LandingPage[] = [
  // ── /vokabeln-lernen ─────────────────────────────────────────────────────
  {
    slug: "vocabulary-learning",
    path: routes.vocabularyLearning,
    eyebrow: "Vokabeln lernen",
    h1: "Vokabeln lernen, die im Test noch da sind",
    lead: "Wie lernt man am besten Vokabeln? Indem du sie aus dem Kopf holst, statt sie zu lesen. Schreib jedes Wort selbst, schreib Fehler sofort richtig nach und lern in kleinen Runden an mehreren Tagen.",
    metaTitle: "Vokabeln lernen: so bleiben sie bis zum Test",
    description:
      "Wie lernt man am besten Vokabeln? Abfragen statt lesen, Fehler sofort richtig nachschreiben, Runden mit 8 Wörtern, mehrere Tage. Mit App oder auf Papier.",
    keywords: ["Vokabeln lernen", "wie lernt man am besten Vokabeln", "Vokabeln lernen online", "Vokabeln üben", "Wörter lernen"],
    intro: [
      {
        type: "p",
        text: "Kurz gesagt: Deck die Übersetzung ab, schreib das Wort aus dem Kopf und prüf erst dann. Was falsch war, schreibst du sofort richtig hin. Lern in Runden von 8 Wörtern statt die ganze Liste auf einmal, und frag die Liste an zwei, drei Tagen vor dem Test wieder ab. Vocafy ist ein Vokabeltrainer, der genau nach diesem Ablauf gebaut ist.",
      },
    ],
    sections: [
      {
        id: "warum-lesen-nicht-reicht",
        heading: "Warum Durchlesen nicht reicht",
        blocks: [
          {
            type: "p",
            text: "Wenn du eine Liste fünfmal durchliest, kommen dir die Wörter bekannt vor. Im Test musst du sie aber selbst hinschreiben, mit der richtigen Schreibweise. Wiedererkennen und Hinschreiben sind zwei verschiedene Dinge. Darum fühlt sich Lesen gut an und bringt im Test wenig.",
          },
          {
            type: "p",
            text: "Was hilft, ist Abrufen: Du versuchst, das Wort aus dem Gedächtnis zu holen, bevor du die Lösung siehst. Das ist anstrengender. Genau diese Anstrengung sorgt dafür, dass das Wort beim nächsten Mal schneller kommt. Auch ein falscher Versuch hilft, wenn du danach die Lösung siehst und das Wort richtig schreibst.",
          },
        ],
      },
      {
        id: "so-lernst-du-eine-liste",
        heading: "So lernst du eine Liste in Runden",
        blocks: [
          {
            type: "p",
            text: "Eine lange Liste von oben nach unten zu lernen, ist zu viel auf einmal. Beim letzten Wort ist das erste schon wieder weg. Mit kleinen Runden geht es besser:",
          },
          {
            type: "ol",
            items: [
              "Nimm 8 Wörter aufs Mal. Bei 8 Wörtern merkst du sofort, welche noch fehlen.",
              "Schreib jedes Wort aus dem Kopf. Kein Blick auf die Lösung, bevor du getippt hast.",
              "Ist ein Wort falsch, schreib es sofort richtig nach. So bleibt die richtige Form hängen und nicht dein Fehler.",
              "Schau am Ende der Runde, welche Wörter noch falsch sind. Die nimmst du in die nächste Runde mit.",
              "Hör auf, wenn jedes Wort einmal ohne Fehler kam. Am nächsten Tag fragst du die Liste nochmals ab.",
            ],
          },
        ],
      },
      {
        id: "so-macht-es-vocafy",
        heading: "So macht es Vocafy",
        blocks: [
          {
            type: "p",
            text: "Vocafy setzt diese Schritte im Lernmodus Study um. Du siehst ein Wort und tippst die Übersetzung. Ist sie richtig, geht es weiter. Ist sie falsch, zeigt Vocafy die Lösung und färbt die falschen Buchstaben rot. Weiter geht es erst, wenn du das Wort richtig nachgetippt hast. Das Nachtippen zählt nicht als richtige Antwort.",
          },
          {
            type: "ul",
            items: [
              "Eine Runde hat 8 Wörter. Danach siehst du, welche Wörter noch falsch sind.",
              "Vocafy führt für jedes Wort eine Punktzahl. Neue und falsche Wörter kommen in der nächsten Runde vor denen, die schon sitzen.",
              "Ein Wort, das du falsch hattest, muss im normalen Modus in zwei Runden richtig kommen, bevor es wieder als gelernt gilt.",
              "Stimmte deine Antwort eigentlich, zum Beispiel ein Synonym, das in der Liste anders steht, drückst du «Despite Correct». Dann wird der Fehler zurückgenommen.",
              "Gross- und Kleinschreibung und Akzente zählen. «house» ist nicht «House», «école» nicht «ecole».",
              "In der Wortliste zeigen Symbole, wie jedes Wort steht: zwei rote Kreuze, ein rotes Kreuz, eine Null, ein grüner Haken oder zwei grüne Haken.",
            ],
          },
        ],
      },
      {
        id: "mehrere-tage",
        heading: "Verteil das Lernen auf mehrere Tage",
        blocks: [
          {
            type: "p",
            text: "Was du an einem Abend lernst, ist am nächsten Tag zum Teil wieder weg. Wenn du die Liste am Tag danach nochmals abfragst, bleibt mehr davon hängen. Plane darum lieber drei kurze Einheiten an drei Tagen als eine lange am Abend vor dem Test. Der Schlaf zwischen den Tagen hilft dem Gedächtnis zusätzlich.",
          },
          {
            type: "p",
            text: "Vocafy plant diese Tage nicht für dich. Die App merkt sich aber für jedes Wort, wie es steht. Wenn du zurückkommst, fängt die nächste Runde bei den Wörtern an, die noch nicht sitzen.",
          },
        ],
      },
      {
        id: "liste-anlegen",
        heading: "Deine Liste in Vocafy anlegen",
        blocks: [
          {
            type: "p",
            text: "Du tippst die Wörter aus dem Heft oder dem Buch ab oder fügst sie als Text ein: eine Zeile das Wort, die nächste Zeile die Übersetzung. Listen kannst du später bearbeiten, mehrere Listen zu einer zusammenlegen, ausdrucken und per Link mit der Klasse teilen. Für eigene Listen und gespeicherten Fortschritt brauchst du ein Konto. Die Oberfläche der App ist auf Englisch, die Knöpfe heissen also «Study», «Test» und «Match».",
          },
        ],
      },
    ],
    faqs: [
      "Wie lernt man am besten Vokabeln für die Schule?",
      "Kann man Vokabeln auch ohne App gut lernen?",
      "Was ist aktives Abrufen beim Vokabeln lernen?",
      "Wie lerne ich mit Vocafy Vokabeln?",
      "Was passiert in Vocafy, wenn ich ein Wort falsch tippe?",
      "Wiederholt Vocafy die Wörter nach einem Zeitplan?",
      "Wie sehe ich in Vocafy meinen Fortschritt?",
    ],
    related: [
      { label: "Wie viele Vokabeln pro Tag? So teilst du die Liste auf", href: `${routes.blog}/wie-viele-vokabeln-pro-tag` },
      { label: "Lernmethoden für Vokabeln: was hilft und was nur so aussieht", href: `${routes.blog}/lernmethoden-vokabeln` },
      { label: "Vokabeln schnell lernen", href: `${routes.blog}/vokabeln-schneller-lernen` },
      { label: "Vokabeltest üben: dich selbst abfragen", href: routes.vocabularyTest },
      { label: "Englisch Vokabeln lernen", href: routes.languageLearning },
      { label: "Vocafy als Quizlet-Alternative", href: routes.quizletAlternative },
      { label: "Preise", href: routes.pricing },
      { label: "Wie Vocafy entstanden ist", href: routes.story },
    ],
    ctaTitle: "Lern deine nächste Liste in Runden",
    ctaDescription:
      "Leg deine Liste an und mach die erste Runde mit 8 Wörtern. Du testest 14 Tage, ohne Zahlungsdaten anzugeben. Danach kostet Core CHF 2.90 im Monat.",
  },

  // ── /vokabeltest ─────────────────────────────────────────────────────────
  {
    slug: "vocabulary-test",
    path: routes.vocabularyTest,
    eyebrow: "Vokabeltest",
    h1: "Vokabeltest üben: frag dich selbst ab, bevor es die Lehrperson tut",
    lead: "Die beste Vorbereitung auf einen Vokabeltest ist ein Vokabeltest. Frag dich so ab, wie die Lehrperson fragt: ohne Hilfe, schriftlich und in der richtigen Richtung.",
    metaTitle: "Vokabeltest üben: Vokabeln abfragen ohne Partner",
    description:
      "Vokabeltest üben und vorbereiten: Vokabeln zu Hause abfragen wie im Test, Fehler finden, gezielt nachlernen. Mit Plan ab drei Tagen vor dem Test.",
    keywords: ["Vokabeltest üben", "Vokabeltest vorbereiten", "Vokabeln abfragen", "Vokabeln abfragen online", "Vokabeltest"],
    intro: [
      {
        type: "p",
        text: "Kurz gesagt: Schreib die Wörter aus dem Kopf hin, in der Richtung, in der der Test fragt, und prüf erst am Schluss. Was falsch war, lernst du nach und fragst es nochmals ab. Fang damit zwei, drei Tage vor dem Test an. So weisst du vor der Lehrperson, welche Wörter noch fehlen.",
      },
    ],
    sections: [
      {
        id: "warum-abfragen-hilft",
        heading: "Warum Abfragen mehr bringt als nochmals Lesen",
        blocks: [
          {
            type: "p",
            text: "Jedes Mal, wenn du ein Wort aus dem Gedächtnis holst, findest du es beim nächsten Mal leichter. Ein Test ist darum mehr als eine Kontrolle. Er ist selbst eine der wirksamsten Arten zu lernen.",
          },
          {
            type: "p",
            text: "Dazu kommt, dass du ehrlich siehst, was du kannst. Beim Durchlesen denkst du schnell «kenn ich». Beim Abfragen merkst du, ob du das Wort wirklich hinschreiben kannst, mit jedem Buchstaben.",
          },
        ],
      },
      {
        id: "so-wie-im-test",
        heading: "Frag so ab, wie der Test fragt",
        blocks: [
          {
            type: "ul",
            items: [
              "Richtung: Fragt die Lehrperson Deutsch nach Englisch, übst du Deutsch nach Englisch. Die andere Richtung ist meist leichter und täuscht.",
              "Schriftlich: Tippen oder schreiben. Im Kopf aufsagen reicht nicht, denn im Test zählt jeder Buchstabe.",
              "Ohne Hilfe: Keine Lösung anschauen, bevor du fertig bist.",
              "Gemischt: Im Test kommen die Wörter nicht in der Reihenfolge aus dem Heft. Misch die Liste, damit du die Wörter lernst und nicht ihre Reihenfolge.",
            ],
          },
        ],
      },
      {
        id: "test-in-vocafy",
        heading: "So fragst du dich in Vocafy ab",
        blocks: [
          {
            type: "p",
            text: "Vocafy hat dafür zwei Modi. Im Test zieht Vocafy eine zufällige Auswahl aus deiner Liste. Du tippst alle Antworten und lässt am Schluss korrigieren. Dann siehst du, wie viel Prozent richtig waren, und unter jeder falschen Antwort steht die Lösung. Vor dem Start wählst du, ob das Wort oder die Übersetzung gezeigt wird. Auch im Test zählen Gross- und Kleinschreibung.",
          },
          {
            type: "p",
            text: "Match ist schneller: Du siehst ein Wort und wählst die passende Übersetzung aus mehreren Antworten, per Klick oder mit den Zifferntasten. Das eignet sich zum Aufwärmen. Für den Test zählt aber das Tippen, denn dort musst du das Wort selbst schreiben.",
          },
          {
            type: "p",
            text: "Test und Match speichern keinen Fortschritt. Sie zeigen dir, wo du stehst. Gelernt wird im Modus Study: Dort tippst du jeden Fehler sofort richtig nach, in Runden von 8 Wörtern.",
          },
        ],
      },
      {
        id: "abend-vorher",
        heading: "Wenn der Test schon morgen ist",
        blocks: [
          {
            type: "p",
            text: "Manchmal ist es trotzdem der Abend vorher. Dann hilft ein fester Ablauf mehr als Panik:",
          },
          {
            type: "ol",
            items: [
              "Mach die Liste vollständig: alle Wörter aus dem Heft, mit der Schreibweise aus dem Buch.",
              "Mach einen Test, bevor du lernst. So weisst du, welche Wörter du schon kannst.",
              "Lern nur die Fehler, in Runden von 8 Wörtern, und tipp jeden Fehler richtig nach.",
              "Mach eine Pause und dann nochmals einen Test über die ganze Liste.",
              "Geh schlafen. Am Morgen reicht ein kurzer Test.",
            ],
          },
          {
            type: "p",
            text: "Den ganzen Plan mit Zeiten findest du im Artikel «Vokabeltest morgen: so lernst du heute Abend noch».",
          },
        ],
      },
      {
        id: "wann-bist-du-bereit",
        heading: "Wann bist du bereit?",
        blocks: [
          {
            type: "p",
            text: "Du bist bereit, wenn du die ganze Liste in der Testrichtung ohne Fehler schreibst, und zwar an einem anderen Tag als dem, an dem du sie gelernt hast. Was nach einer Nacht noch da ist, hast du nicht bloss kurz im Kopf. In Vocafy siehst du es auch an den Symbolen: Zwei grüne Haken heissen, dass ein Wort mindestens zweimal in Folge richtig war.",
          },
        ],
      },
    ],
    faqs: [
      "Wie bereite ich mich auf einen Vokabeltest vor?",
      "Wie viele Tage vor dem Vokabeltest sollte ich anfangen zu lernen?",
      "Wie kann ich Vokabeln abfragen, wenn niemand mich abfragt?",
      "Soll ich Vokabeln von Deutsch nach Englisch oder umgekehrt üben?",
      "Wie lange dauert es, eine Vokabelliste zu lernen?",
      "Woran merke ich, dass ich für den Vokabeltest bereit bin?",
      "Wie funktioniert der Test-Modus in Vocafy?",
    ],
    related: [
      { label: "Vokabeltest morgen: so lernst du heute Abend noch", href: `${routes.blog}/vokabeltest-morgen` },
      { label: "Vokabeln für die Prüfung lernen", href: `${routes.blog}/vokabeln-pruefung-vorbereiten` },
      { label: "Vokabeln lernen in Runden", href: routes.vocabularyLearning },
      { label: "Englisch Vokabeln lernen", href: routes.languageLearning },
      { label: "Vocafy als Quizlet-Alternative", href: routes.quizletAlternative },
      { label: "Preise", href: routes.pricing },
      { label: "Wie Vocafy entstanden ist", href: routes.story },
    ],
    ctaTitle: "Mach deinen ersten Test heute",
    ctaDescription:
      "Leg die Liste an, mach einen Test und lern die Fehler in Runden nach. Du testest Vocafy 14 Tage, ohne Zahlungsdaten anzugeben.",
  },

  // ── /sprachen-lernen (Englisch; Französisch hat einen eigenen Artikel) ──
  {
    slug: "language-learning",
    path: routes.languageLearning,
    eyebrow: "Englisch Vokabeln",
    h1: "Englisch Vokabeln lernen, ohne in die üblichen Fallen zu tappen",
    lead: "Im Englisch kosten vor allem zwei Dinge Punkte: Wörter, die wie deutsche aussehen, und Wörter, die man anders schreibt, als man sie hört. Lern beides von Anfang an mit, dann musst du es vor dem Test nicht neu lernen.",
    metaTitle: "Englisch Vokabeln lernen: die typischen Fallen",
    description:
      "Englisch Vokabeln lernen für die Schule: falsche Freunde, schwierige Schreibweisen, unregelmässige Verben und feste Wendungen. So übst du sie richtig.",
    keywords: [
      "Englisch Vokabeln lernen",
      "Englisch Vokabeln",
      "falsche Freunde Englisch",
      "unregelmässige Verben Englisch",
      "englische Schreibweise",
    ],
    intro: [
      {
        type: "p",
        text: "Kurz gesagt: Lern jedes englische Wort mit der genauen Schreibweise, pass bei Wörtern auf, die wie deutsche aussehen, und lern unregelmässige Verben und feste Wendungen als Ganzes. Schreib alles so in deine Liste, wie es im Test richtig ist, und frag dich schriftlich ab, zum Schluss von Deutsch nach Englisch.",
      },
    ],
    sections: [
      {
        id: "englisch-falsche-freunde",
        heading: "Englisch: falsche Freunde",
        blocks: [
          {
            type: "p",
            text: "Falsche Freunde sind englische Wörter, die wie deutsche aussehen, aber etwas anderes heissen. Sie sind gefährlich, weil du glaubst, sie schon zu kennen. Ein paar Beispiele:",
          },
          {
            type: "ul",
            items: [
              "become heisst werden, nicht bekommen. «Bekommen» heisst get oder receive.",
              "gift heisst Geschenk. Das deutsche «Gift» heisst poison.",
              "eventually heisst schliesslich oder irgendwann. «Eventuell» heisst maybe oder possibly.",
              "sensible heisst vernünftig. «Sensibel» heisst sensitive.",
              "handy heisst praktisch. Das «Handy» heisst mobile phone oder cell phone.",
            ],
          },
          {
            type: "p",
            text: "Zwanzig solche Paare mit Beispielsätzen stehen im Artikel über falsche Freunde Englisch–Deutsch.",
          },
        ],
      },
      {
        id: "englisch-schreibweise",
        heading: "Englisch: Schreibweise",
        blocks: [
          {
            type: "p",
            text: "Viele englische Wörter schreibt man anders, als man sie hört. Typische Stolpersteine sind necessary (ein c, zwei s), definitely (ohne a), separate (mit a nach dem p), receive (e vor i nach dem c) und Wednesday (mit d in der Mitte). Wer solche Wörter nur liest, schreibt sie im Test trotzdem falsch. Es hilft, sie mehrmals selbst zu tippen und jeden Fehler sofort zu korrigieren.",
          },
        ],
      },
      {
        id: "unregelmaessige-verben",
        heading: "Englisch: unregelmässige Verben, jede Form ein Eintrag",
        blocks: [
          {
            type: "p",
            text: "Im Test wird oft nach der Vergangenheit gefragt, und genau dort passieren die Fehler. Lern darum zu jedem Verb alle Formen, also go, went, gone. In einer Wortliste geht das am besten mit einem Eintrag pro Form:",
          },
          {
            type: "ul",
            items: [
              "«go, simple past» mit der Lösung «went»",
              "«go, past participle» mit der Lösung «gone»",
              "«buy, simple past» mit der Lösung «bought»",
              "«write, past participle» mit der Lösung «written»",
            ],
          },
          {
            type: "p",
            text: "So ist jede Antwort entweder ganz richtig oder falsch, und du siehst genau, welche Form noch fehlt.",
          },
        ],
      },
      {
        id: "wendungen",
        heading: "Englisch: Wendungen als Ganzes lernen",
        blocks: [
          {
            type: "p",
            text: "Viele englische Wörter gehören zu einem bestimmten Partner. Man sagt make a decision, nicht do a decision, und take a photo statt make a photo. Bei Verben mit einer kleinen Ergänzung ändert sich oft die ganze Bedeutung: look after heisst aufpassen auf, give up heisst aufgeben, find out heisst herausfinden. Schreib solche Wendungen als Ganzes in die Liste, nicht Wort für Wort.",
          },
        ],
      },
      {
        id: "und-franzoesisch",
        heading: "Und Französisch?",
        blocks: [
          {
            type: "p",
            text: "Im Französisch sind es andere Fallen: der Artikel, der selten zum Deutschen passt, Akzente, die zum Wort gehören, und Wörter, die gleich klingen, aber anders geschrieben werden. Wie du damit umgehst und wie du Akzente auf der Schweizer Tastatur tippst, steht im Artikel «Französisch Vokabeln lernen».",
          },
        ],
      },
      {
        id: "so-hilft-vocafy",
        heading: "So hilft Vocafy dabei",
        blocks: [
          {
            type: "p",
            text: "In Vocafy zählt jeder Buchstabe, auch Gross- und Kleinschreibung. Tippst du «recieve» statt «receive», ist die Antwort falsch, und du tippst das Wort richtig nach, bevor es weitergeht. Die falschen Buchstaben färbt Vocafy rot, so siehst du genau, wo der Fehler war. Bei falschen Freunden hilft das besonders: Die falsche Gewohnheit wird sofort durch die richtige ersetzt.",
          },
          {
            type: "p",
            text: "Vocafy funktioniert mit jedem Sprachpaar, denn du schreibst die Listen selbst. Gedacht ist es vor allem für Englisch und Französisch in der Schule, es geht aber genauso mit Italienisch, Latein oder Fachbegriffen aus Bio. Achte darauf, dass in jedem Eintrag nur eine Lösung steht, denn Vocafy vergleicht die ganze Antwort Zeichen für Zeichen. Die Oberfläche der App ist auf Englisch.",
          },
        ],
      },
    ],
    faqs: [
      "Wie lerne ich am besten Englisch Vokabeln für die Schule?",
      "Wie merke ich mir, wie man englische Wörter richtig schreibt?",
      "Britische oder amerikanische Schreibweise: was gilt im Englischtest?",
      "Welche Sprachen kann ich mit Vocafy lernen?",
      "Kann ich Wortlisten mit meiner Klasse teilen?",
    ],
    related: [
      { label: "Falsche Freunde Englisch–Deutsch: 20 Wörter", href: `${routes.blog}/falsche-freunde-englisch-deutsch` },
      { label: "Französisch Vokabeln lernen: Artikel, Akzente, Verben", href: `${routes.blog}/franzoesisch-vokabeln-lernen` },
      { label: "Vokabeln lernen in Runden", href: routes.vocabularyLearning },
      { label: "Vokabeltest üben: dich selbst abfragen", href: routes.vocabularyTest },
      { label: "Vocafy als Quizlet-Alternative", href: routes.quizletAlternative },
      { label: "Preise", href: routes.pricing },
      { label: "Wie Vocafy entstanden ist", href: routes.story },
    ],
    ctaTitle: "Leg deine Englischliste an",
    ctaDescription:
      "Schreib die Wörter mit der Schreibweise aus dem Buch in die Liste und lern sie in Runden mit 8 Wörtern. Du testest 14 Tage, ohne Zahlungsdaten anzugeben.",
  },

  // ── /quizlet-alternative ─────────────────────────────────────────────────
  {
    slug: "quizlet-alternative",
    path: routes.quizletAlternative,
    eyebrow: "Quizlet-Alternative",
    h1: "Vocafy als Quizlet-Alternative: was gleich ist und was nicht",
    lead: "Vocafy ist eine Quizlet-Alternative für Schülerinnen und Schüler, die ihre eigenen Listen aus dem Unterricht lernen. Der grösste Unterschied: Ein falsch getipptes Wort tippst du in Vocafy richtig nach, bevor es weitergeht.",
    metaTitle: "Quizlet Alternative für die Schule: der Vergleich",
    description:
      "Quizlet Alternative für die Schule: was bei Vocafy gleich ist, wo es anders lernt (Fehler nachtippen), wo Quizlet vorne liegt und was beides kostet.",
    keywords: ["Quizlet Alternative", "Alternative zu Quizlet", "Quizlet Vergleich", "Vokabeltrainer", "Karteikarten online"],
    intro: [
      {
        type: "p",
        text: "Kurz gesagt: Wenn du vor allem eigene Listen aus der Schule lernst und willst, dass jeder Fehler sofort korrigiert wird, passt Vocafy. Wenn du fertige Lernsets von anderen, eine App aus dem Store oder viele Spielmodi suchst, ist Quizlet stärker. Hier steht beides nebeneinander, mit dem Stand von November 2026.",
      },
    ],
    sections: [
      {
        id: "warum-es-vocafy-gibt",
        heading: "Warum es Vocafy gibt",
        blocks: [
          {
            type: "p",
            text: "Kevin Schmid hat Vocafy 2023 als Schüler gebaut. Er lernte damals seine Vokabeln mit Quizlet. Im Lernmodus konnte er ein Wort falsch tippen, sah kurz die Lösung, und es ging weiter. Er wollte aber gezwungen sein, das Wort zuerst richtig zu schreiben. Also baute er eine eigene Website, auf der genau das passiert. Seit Mai 2023 ist Vocafy online.",
          },
          {
            type: "p",
            text: "Das ist seine Erfahrung mit Quizlet von damals. Quizlet hat sich seither weiterentwickelt. Wie der Lernmodus dort heute arbeitet, siehst du am besten, wenn du ihn selbst ausprobierst.",
          },
        ],
      },
      {
        id: "was-gleich-ist",
        heading: "Was gleich ist",
        blocks: [
          {
            type: "ul",
            items: [
              "Du lernst mit Listen aus Wort und Übersetzung, die du selbst anlegen kannst.",
              "Es gibt einen Lernmodus, in dem du die Antwort tippst, einen Test und ein Spiel zum Zuordnen.",
              "Beides läuft im Browser auf Handy, Tablet und Computer.",
              "Listen lassen sich per Link mit anderen teilen.",
            ],
          },
        ],
      },
      {
        id: "wo-vocafy-anders-ist",
        heading: "Wo Vocafy anders ist",
        blocks: [
          {
            type: "ul",
            items: [
              "Nachtippen ist Pflicht: Ein falsches Wort tippst du richtig nach, bevor das nächste kommt. Das Nachtippen zählt nicht als richtige Antwort.",
              "Kleine Runden: Eine Runde hat 8 Wörter. Neue und falsche Wörter kommen vor denen, die schon sitzen.",
              "«Despite Correct»: Stimmte deine Antwort eigentlich, etwa ein Synonym, nimmst du den Fehler mit einem Klick zurück.",
              "Preis: Nach 14 Tagen Test kostet Core CHF 2.90 im Monat oder CHF 24.– im Jahr.",
              "Keine Werbung: Vocafy zeigt keine Anzeigen.",
            ],
          },
        ],
      },
      {
        id: "wo-quizlet-vorne-liegt",
        heading: "Wo Quizlet vorne liegt",
        blocks: [
          {
            type: "ul",
            items: [
              "Fertige Lernsets: Auf Quizlet findest du sehr viele Sets, die andere schon erstellt haben. In Vocafy waren es im Februar 2026 80 Listen. Meist legst du deine Liste also selbst an.",
              "Apps in den Stores: Quizlet gibt es als App, zum Beispiel im App Store. Vocafy läuft nur im Browser.",
              "Mehr Modi: Quizlet bietet mehr Lern- und Spielmodi. Bei Vocafy sind Karteikarten, Memory und Gravity erst Prototypen.",
              "Sprache: Die Oberfläche von Vocafy ist auf Englisch.",
              "Import: Eine Liste aus Quizlet übernimmst du nicht mit einem Klick. In Vocafy fügst du Wörter als Text ein, eine Zeile das Wort, die nächste die Übersetzung.",
            ],
          },
        ],
      },
      {
        id: "was-es-kostet",
        heading: "Was es kostet",
        blocks: [
          {
            type: "p",
            text: "Vocafy testest du 14 Tage, ohne Zahlungsdaten anzugeben. Danach kostet Core CHF 2.90 im Monat oder CHF 24.– im Jahr, das sind CHF 2.– pro Monat. Core enthält alles, was Vocafy heute kann. Pro ist in Arbeit und noch nicht zu kaufen.",
          },
          {
            type: "p",
            text: "Quizlet Plus stand im Schweizer App Store mit CHF 8.00 und CHF 35.00 (Stand November 2026). Welcher Preis für welchen Zeitraum gilt, steht dort nicht. Laut der Beschreibung im App Store gehört werbefreies Lernen zu Quizlet Plus. Die aktuellen Preise siehst du direkt bei Quizlet.",
          },
        ],
      },
      {
        id: "welches-passt",
        heading: "Welches passt zu dir?",
        blocks: [
          {
            type: "p",
            text: "Nimm Quizlet, wenn du fertige Sets suchst oder eine App aus dem Store willst. Nimm Vocafy, wenn du die Listen aus deinem Unterricht lernst und willst, dass jeder Fehler sofort korrigiert wird. Am einfachsten probierst du es mit der Liste für deinen nächsten Test aus: 14 Tage, ohne Zahlungsdaten.",
          },
          {
            type: "p",
            text: "Quizlet ist eine Marke von Quizlet Inc. Vocafy ist ein eigenständiges Projekt und steht in keiner Verbindung zu Quizlet Inc.",
          },
        ],
      },
    ],
    faqs: [
      "Was ist eine gute Alternative zu Quizlet für die Schule?",
      "Kann ich meine Lernsets aus Quizlet in Vocafy übernehmen?",
      "Was ist Vocafy?",
      "Welche Lernmodi hat Vocafy?",
      "Hat Vocafy Karteikarten?",
      "Brauche ich ein Konto für Vocafy?",
    ],
    related: [
      { label: "Lernmethoden für Vokabeln: was hilft und was nur so aussieht", href: `${routes.blog}/lernmethoden-vokabeln` },
      { label: "Vokabeln lernen in Runden", href: routes.vocabularyLearning },
      { label: "Vokabeltest üben: dich selbst abfragen", href: routes.vocabularyTest },
      { label: "Englisch Vokabeln lernen", href: routes.languageLearning },
      { label: "Preise", href: routes.pricing },
      { label: "Wie Vocafy entstanden ist", href: routes.story },
    ],
    ctaTitle: "Probier den Unterschied mit deiner eigenen Liste",
    ctaDescription:
      "Leg eine Liste an, tipp ein Wort absichtlich falsch und schau, was passiert. Du testest Vocafy 14 Tage, ohne Zahlungsdaten anzugeben.",
  },
]

export function getLandingPage(slug: string): LandingPage | undefined {
  return landingPagesContent.find((p) => p.slug === slug)
}
