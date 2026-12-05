/**
 * Blog content model and articles. Content is stored as structured blocks so we
 * can auto-generate a table of contents (from section headings), compute word
 * counts for Article schema, and render consistent typography via <Prose>.
 *
 * German since the paid launch (November 2026). The four older articles keep their
 * first publication date; the old English slugs redirect (see lib/redirects.ts).
 */
import { facts } from "./facts"
import { routes } from "./site"

const round = facts.roundSize

export type Block =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }

export interface ArticleSection {
  /** Stable anchor id, also used by the table of contents */
  id: string
  /** Rendered as an <h2> */
  heading: string
  blocks: Block[]
}

export interface RelatedLink {
  label: string
  href: string
}

export interface Article {
  slug: string
  title: string
  /** <title> / meta + OG title */
  metaTitle: string
  description: string
  /** Short teaser for the blog index card */
  excerpt: string
  datePublished: string
  dateModified?: string
  readingTimeMinutes: number
  keywords: string[]
  intro: Block[]
  sections: ArticleSection[]
  related: RelatedLink[]
  /** Questions from lib/faqs.ts (exact wording), shown under the article and in its FAQPage schema. */
  faqs?: string[]
  /** Studies behind the learning claims of the article, listed under it. */
  sources?: RelatedLink[]
}

/** Studies the articles and answers rely on. Each link is the DOI of the published paper. */
export const studies = {
  roediger2006: {
    label: "Roediger & Karpicke (2006): Test-Enhanced Learning. Psychological Science",
    href: "https://doi.org/10.1111/j.1467-9280.2006.01693.x",
  },
  karpicke2008: {
    label: "Karpicke & Roediger (2008): The Critical Importance of Retrieval for Learning. Science",
    href: "https://doi.org/10.1126/science.1152408",
  },
  cepeda2006: {
    label: "Cepeda et al. (2006): Distributed practice in verbal recall tasks. Psychological Bulletin",
    href: "https://doi.org/10.1037/0033-2909.132.3.354",
  },
  dunlosky2013: {
    label: "Dunlosky et al. (2013): Improving Students' Learning With Effective Learning Techniques. Psychological Science in the Public Interest",
    href: "https://doi.org/10.1177/1529100612453266",
  },
  pashler2008: {
    label: "Pashler et al. (2008): Learning Styles: Concepts and Evidence. Psychological Science in the Public Interest",
    href: "https://doi.org/10.1111/j.1539-6053.2009.01038.x",
  },
  gais2006: {
    label: "Gais, Lucas & Born (2006): Sleep after learning aids memory recall. Learning & Memory",
    href: "https://doi.org/10.1101/lm.132106",
  },
  diekelmann2010: {
    label: "Diekelmann & Born (2010): The memory function of sleep. Nature Reviews Neuroscience",
    href: "https://doi.org/10.1038/nrn2762",
  },
  murre2015: {
    label: "Murre & Dros (2015): Replication and Analysis of Ebbinghaus' Forgetting Curve. PLOS ONE",
    href: "https://doi.org/10.1371/journal.pone.0120644",
  },
  macleod2010: {
    label: "MacLeod et al. (2010): The production effect. Journal of Experimental Psychology: Learning, Memory, and Cognition",
    href: "https://doi.org/10.1037/a0018785",
  },
} satisfies Record<string, RelatedLink>

function slugToPath(slug: string): string {
  return `${routes.blog}/${slug}`
}

export function articlePath(article: Pick<Article, "slug">): string {
  return slugToPath(article.slug)
}

/** Approximate word count across all blocks, used for Article schema. */
export function wordCount(article: Article): number {
  const blocks = [...article.intro, ...article.sections.flatMap((s) => s.blocks)]
  let words = 0
  for (const block of blocks) {
    if (block.type === "p" || block.type === "h3") words += block.text.split(/\s+/).length
    if (block.type === "ul" || block.type === "ol") words += block.items.join(" ").split(/\s+/).length
  }
  words += article.sections.reduce((n, s) => n + s.heading.split(/\s+/).length, 0)
  return words
}

export const articles: Article[] = [
  // ───────────────────────────────────────────────────────────────────────
  {
    slug: "vokabeln-schneller-lernen",
    title: "Vokabeln schnell lernen: weniger Zeit, mehr bleibt hängen",
    metaTitle: "Vokabeln schnell lernen: 4 Gewohnheiten für den Test",
    description:
      "Vokabeln schnell lernen heisst: abfragen statt lesen, kleine Runden, Fehler sofort korrigieren und auf mehrere Tage verteilen. So geht es konkret.",
    excerpt:
      "Wer Vokabeln schneller lernen will, braucht keine längeren Abende. Vier Gewohnheiten sparen Zeit und bringen mehr in den Test.",
    datePublished: "2025-09-15",
    dateModified: "2026-12-05",
    readingTimeMinutes: 5,
    keywords: ["Vokabeln schnell lernen", "Vokabeln schneller lernen", "schnell Vokabeln lernen", "am schnellsten Vokabeln lernen"],
    intro: [
      {
        type: "p",
        text: "Am schnellsten lernst du Vokabeln mit vier Gewohnheiten: Du fragst dich ab, statt zu lesen. Du lernst in kleinen Runden. Du korrigierst jeden Fehler sofort, indem du das Wort richtig hinschreibst. Und du verteilst die gleiche Zeit auf mehrere Tage. Jede dieser Gewohnheiten spart Zeit, weil weniger von deinem Lernen umsonst ist.",
      },
      {
        type: "p",
        text: "Unten steht, warum das so ist und wie du es mit einer gewöhnlichen Liste aus der Schule umsetzt. Du brauchst dafür nicht mehr Stunden. Du verteilst die gleichen Minuten anders.",
      },
    ],
    sections: [
      {
        id: "lesen-kostet-zeit",
        heading: "Warum Durchlesen Zeit kostet",
        blocks: [
          {
            type: "p",
            text: "Du liest die Liste zum dritten Mal, alles kommt dir bekannt vor, und du hörst zufrieden auf. Am nächsten Tag fehlt ein guter Teil davon. Das liegt an der Methode.",
          },
          {
            type: "p",
            text: "Beim Lesen erkennst du die Wörter wieder. Im Test musst du sie selbst hervorholen und richtig schreiben. Das sind zwei verschiedene Leistungen, und Lesen trainiert nur die leichtere. Die Zeit fürs Lesen ist nicht ganz verloren, aber sie bringt wenig für das, was der Test verlangt.",
          },
        ],
      },
      {
        id: "abfragen",
        heading: "Gewohnheit 1: Abfragen statt lesen",
        blocks: [
          {
            type: "p",
            text: "Deck die Übersetzung ab und schreib das Wort aus dem Kopf. Erst dann schaust du nach. Jedes Mal, wenn du ein Wort so hervorholst, findest du es beim nächsten Mal leichter. Das klappt auch, wenn du falsch liegst und danach die Lösung siehst: Der Versuch macht die Lösung einprägsamer, als wenn du sie nur gelesen hättest.",
          },
          {
            type: "ul",
            items: [
              "Schreib oder tipp die Antwort, statt nur «weiss ich» zu denken.",
              "Frag in der Richtung ab, in der der Test fragt.",
              "Misch die Reihenfolge, sonst lernst du die Liste auswendig und nicht die Wörter.",
            ],
          },
        ],
      },
      {
        id: "kleine-runden",
        heading: "Gewohnheit 2: Kleine Runden",
        blocks: [
          {
            type: "p",
            text: "Wer eine lange Liste von oben nach unten lernt, kommt beim letzten Wort an und hat das erste schon wieder vergessen. Lern darum in Runden von 8 Wörtern. Du gehst die 8 durch, schaust, welche falsch waren, und nimmst die in die nächste Runde mit. Neue Wörter kommen dazu, wenn die alten sitzen.",
          },
          {
            type: "p",
            text: "In Vocafy hat eine Runde im Modus Study 8 Wörter. Am Ende der Runde zeigt Vocafy die Wörter, die noch falsch sind. In der nächsten Runde kommen neue und falsche Wörter vor denen, die du schon kannst. Du musst dir also nicht merken, welche Wörter noch fehlen.",
          },
        ],
      },
      {
        id: "fehler-sofort-korrigieren",
        heading: "Gewohnheit 3: Jeden Fehler sofort richtig schreiben",
        blocks: [
          {
            type: "p",
            text: "Einen Fehler, den du nur anschaust, machst du leicht wieder. Beim nächsten Mal schreibst du wieder «recieve», weil du es schon einmal so geschrieben hast. Schreib das Wort darum sofort richtig hin, solange die Lösung vor dir steht. Dann ist die letzte Version in deinem Kopf die richtige.",
          },
          {
            type: "p",
            text: "Das ist der Grund, warum es Vocafy gibt. Kevin Schmid hat die App 2023 als Schüler gebaut, weil ihn sein damaliges Lernprogramm nach einem Fehler einfach weitermachen liess. In Vocafy geht es nach einem Fehler erst weiter, wenn du das Wort richtig nachgetippt hast. Die falschen Buchstaben sind rot markiert, so siehst du genau, wo du danebenlagst. Das Nachtippen zählt nicht als richtige Antwort, das Wort kommt also später nochmals.",
          },
        ],
      },
      {
        id: "mehrere-tage",
        heading: "Gewohnheit 4: Gleiche Zeit, mehrere Tage",
        blocks: [
          {
            type: "p",
            text: "Drei kurze Einheiten an drei Tagen bringen mehr als eine Einheit gleicher Länge am letzten Abend. Zwischen den Tagen vergisst du ein wenig. Das Abfragen am nächsten Tag holt das Wort zurück und macht es fester. Dazu kommt der Schlaf: Nachts festigt das Gehirn, was du am Tag gelernt hast.",
          },
          {
            type: "p",
            text: "Vocafy plant diese Tage nicht von selbst. Es merkt sich aber für jedes Wort, wie es steht. Wenn du am nächsten Tag zurückkommst, beginnt die Runde bei den Wörtern, die noch nicht sitzen, und die sicheren kommen erst zum Schluss.",
          },
        ],
      },
      {
        id: "liste-schnell-anlegen",
        heading: "Auch beim Anlegen Zeit sparen",
        blocks: [
          {
            type: "p",
            text: "Bevor du lernst, muss die Liste irgendwo stehen. Auch hier geht Zeit verloren, wenn alle in der Klasse dieselben Wörter einzeln abtippen. Sprecht euch ab: Eine Person legt die Liste an und schickt den Link in den Klassenchat, die anderen lernen damit.",
          },
          {
            type: "p",
            text: "In Vocafy legst du eine Liste schneller an, wenn du die Wörter als Text einfügst statt Karte für Karte: eine Zeile das Wort, die nächste Zeile die Übersetzung, leere Zeilen werden übersprungen. Prüf die Liste danach einmal gegen das Buch. Ein Tippfehler in der Liste kostet dich später mehr Zeit, weil du ihn mitlernst.",
          },
        ],
      },
      {
        id: "eine-woche",
        heading: "Eine Woche mit einer Liste",
        blocks: [
          {
            type: "p",
            text: "So sieht das mit einer Liste aus der Schule aus, wenn der Test in einer Woche ist:",
          },
          {
            type: "ol",
            items: [
              "Montag: Liste anlegen und die erste Hälfte in Runden lernen.",
              "Dienstag: die zweite Hälfte lernen, die erste kurz abfragen.",
              "Mittwoch: die ganze Liste abfragen und nur die Fehler nachlernen.",
              "Donnerstag: frei von dieser Liste.",
              "Freitag: Test über alles, Fehler nachlernen.",
              "Sonntag, am Abend vor dem Test: ein kurzer Test, dann aufhören.",
            ],
          },
          {
            type: "p",
            text: "Jeder dieser Tage dauert so lange, wie du für ein paar Runden brauchst. Insgesamt ist das kaum mehr Zeit als ein langer Abend. Die Zeit liegt nur anders, und darum bleibt mehr hängen.",
          },
        ],
      },
    ],
    related: [
      { label: "Vokabeln lernen in Runden: der ganze Ablauf", href: routes.vocabularyLearning },
      { label: "Wie viele Vokabeln pro Tag? So teilst du die Liste auf", href: `${routes.blog}/wie-viele-vokabeln-pro-tag` },
      { label: "Lernmethoden für Vokabeln", href: `${routes.blog}/lernmethoden-vokabeln` },
      { label: "Vokabeln merken", href: `${routes.blog}/neue-woerter-merken` },
      { label: "Preise", href: routes.pricing },
    ],
    faqs: [
      "Wie lernt man am schnellsten Vokabeln für einen Test?",
      "Bringt es etwas, Vokabeln fünfmal abzuschreiben, um sie zu lernen?",
      "Ist es besser, jeden Tag ein bisschen Vokabeln zu lernen?",
    ],
    sources: [studies.karpicke2008, studies.cepeda2006],
  },

  // ───────────────────────────────────────────────────────────────────────
  {
    slug: "lernmethoden-vokabeln",
    title: "Lernmethoden für Vokabeln: was hilft und was nur so aussieht",
    metaTitle: "Lernmethoden für Vokabeln: 8 Tipps, die im Test helfen",
    description:
      "Welche Lernmethoden für Vokabeln wirken? Abfragen, Abstände, kleine Portionen, Sätze, Eselsbrücken. Und welche nur nach Lernen aussehen.",
    excerpt:
      "Markieren und fünfmal Lesen fühlen sich fleissig an. Diese Lernmethoden für Vokabeln bringen im Test mehr, und so setzt du sie um.",
    datePublished: "2025-10-02",
    dateModified: "2026-12-05",
    readingTimeMinutes: 6,
    keywords: ["Lernmethoden Vokabeln", "Vokabeln lernen Methoden", "Vokabeln lernen Tipps", "Lerntechniken Vokabeln"],
    intro: [
      {
        type: "p",
        text: "Die Lernmethoden, die bei Vokabeln am meisten bringen, haben eines gemeinsam: Du musst das Wort selbst hervorholen. Dazu gehören Abfragen, Wiederholen an mehreren Tagen und sofortiges Korrigieren. Markieren, Abschreiben ohne Abdecken und langes Durchlesen sehen nach Lernen aus, bringen aber wenig. Hier sind die Methoden einzeln, mit dem, worauf es ankommt.",
      },
    ],
    sections: [
      {
        id: "abfragen",
        heading: "Abfragen",
        blocks: [
          {
            type: "p",
            text: "Die wichtigste Methode: Schreib das Wort aus dem Kopf, bevor du die Lösung siehst. Jedes erfolgreiche Abrufen macht das nächste leichter. Dass Abfragen besser hält als wiederholtes Lesen, gehört zu den am besten belegten Ergebnissen der Lernforschung. Mach das Abfragen darum zum Hauptteil deines Lernens und nicht zum Abschluss.",
          },
          {
            type: "p",
            text: "Auf Papier geht das mit einem gefalteten Blatt: links die Wörter, rechts die Übersetzung, die rechte Hälfte nach hinten geknickt. Du schreibst deine Antworten auf ein zweites Blatt und klappst erst am Schluss auf.",
          },
        ],
      },
      {
        id: "abstaende",
        heading: "In Abständen wiederholen",
        blocks: [
          {
            type: "p",
            text: "Wiederhol eine Liste am Tag nach dem ersten Lernen, dann ein paar Tage später, dann nach einer Woche. Jede Wiederholung kommt dann, wenn du das Wort schon ein wenig vergessen hast, und genau das macht sie wirksam. Wer alles am letzten Abend lernt, hat die Wörter für den Test, aber eine Woche später sind sie weg. Fang darum früh an, auch wenn es nur ein paar Minuten pro Tag sind.",
          },
        ],
      },
      {
        id: "kleine-portionen",
        heading: "Kleine Portionen",
        blocks: [
          {
            type: "p",
            text: "Eine ganze Seite auf einmal überfordert. Teil die Liste in Portionen, die du in einem Durchgang überblickst, zum Beispiel 8 Wörter. Wenn eine Portion sitzt, kommt die nächste. Am Schluss fragst du alle zusammen ab. In Vocafy ist das fest eingebaut: Eine Runde im Modus Study hat 8 Wörter.",
          },
        ],
      },
      {
        id: "fehler-korrigieren",
        heading: "Fehler sofort korrigieren",
        blocks: [
          {
            type: "p",
            text: "Wenn du ein Wort falsch geschrieben hast, schreib es sofort richtig hin. Nur die Lösung anzuschauen reicht nicht, denn dann ist deine falsche Version die letzte, die du selbst geschrieben hast. In Vocafy kannst du gar nicht anders: Nach einem Fehler geht es erst weiter, wenn du das Wort richtig nachgetippt hast.",
          },
        ],
      },
      {
        id: "saetze",
        heading: "Wörter in Sätzen lernen",
        blocks: [
          {
            type: "p",
            text: "Ein Wort allein ist schwerer zu merken als ein Wort in einem kurzen Satz. Ein Satz zeigt dir auch, wie das Wort gebraucht wird. Das ist wichtig bei Wörtern, die nur mit bestimmten anderen Wörtern zusammen passen.",
          },
          {
            type: "ul",
            items: [
              "Englisch: make a decision heisst eine Entscheidung treffen. «do a decision» gibt es nicht.",
              "Französisch: faire attention heisst aufpassen. Wer nur «attention» lernt, weiss nicht, welches Verb dazugehört.",
              "Schreib solche Wendungen als Ganzes in deine Liste, nicht Wort für Wort.",
            ],
          },
        ],
      },
      {
        id: "eselsbruecken",
        heading: "Eselsbrücken für die schwierigsten Wörter",
        blocks: [
          {
            type: "p",
            text: "Manche Wörter wollen einfach nicht bleiben. Für die hilft eine Eselsbrücke, ein Bild oder ein Satz, der das Wort mit etwas verbindet, das du schon kennst. Für die Schreibweise von necessary gibt es zum Beispiel die englische Eselsbrücke «one collar, two sleeves»: ein Kragen, also ein c, und zwei Ärmel, also zwei s. Eselsbrücken kosten Zeit beim Ausdenken. Spar sie dir für die paar Wörter auf, die du immer wieder falsch machst.",
          },
        ],
      },
      {
        id: "unregelmaessige-formen",
        heading: "Unregelmässige Formen als eigene Einträge",
        blocks: [
          {
            type: "p",
            text: "Bei unregelmässigen Verben reicht die Grundform nicht. Im Test wird oft nach der Vergangenheit gefragt, und genau da passieren die Fehler. Leg darum für jede Form einen eigenen Eintrag an, statt alle Formen in eine Zeile zu schreiben:",
          },
          {
            type: "ul",
            items: [
              "«go, simple past» mit der Lösung «went»",
              "«go, past participle» mit der Lösung «gone»",
              "«être, je» mit der Lösung «suis»",
            ],
          },
          {
            type: "p",
            text: "So fragst du jede Form einzeln ab, und eine Antwort ist entweder ganz richtig oder falsch. Das passt auch zu Vocafy, denn die App vergleicht die ganze Antwort Zeichen für Zeichen.",
          },
        ],
      },
      {
        id: "richtung",
        heading: "In beide Richtungen, zum Schluss in der Testrichtung",
        blocks: [
          {
            type: "p",
            text: "Von Englisch nach Deutsch ist meist leichter als umgekehrt, weil du das fremde Wort nur wiedererkennen musst. Im Test wird oft von Deutsch in die Fremdsprache gefragt. Lern darum zuerst in die leichte Richtung und zum Schluss in die Richtung, die der Test verlangt. In Vocafy wählst du vor jeder Runde, ob das Wort oder die Übersetzung gezeigt wird.",
          },
        ],
      },
      {
        id: "was-nur-so-aussieht",
        heading: "Was nur nach Lernen aussieht",
        blocks: [
          {
            type: "ul",
            items: [
              "Markieren: Die Liste wird bunt, aber du holst kein einziges Wort aus dem Kopf.",
              "Fünfmal durchlesen: Die Wörter kommen dir bekannt vor, das ist alles.",
              "Abschreiben, ohne abzudecken: Du überträgst Buchstaben, ohne dich zu erinnern.",
              "Immer dieselbe Reihenfolge: Du lernst, welches Wort nach welchem kommt, und im Test ist die Reihenfolge eine andere.",
            ],
          },
        ],
      },
      {
        id: "kombinieren",
        heading: "So kombinierst du die Methoden",
        blocks: [
          {
            type: "p",
            text: "Leg die Liste mit Sätzen und Wendungen an, wo es nötig ist. Lern sie in kleinen Runden, frag dich ab und korrigier jeden Fehler sofort. Wiederhol sie an mehreren Tagen. Erfinde Eselsbrücken nur für die hartnäckigsten Wörter. Einen Teil davon übernimmt Vocafy für dich: die Runden, das Abfragen und das Nachtippen. Die Abstände zwischen den Tagen planst du selbst, denn Vocafy legt keine Wiederholungstermine fest.",
          },
        ],
      },
    ],
    related: [
      { label: "Vokabeln lernen in Runden: der ganze Ablauf", href: routes.vocabularyLearning },
      { label: "Vokabeltest üben: dich selbst abfragen", href: routes.vocabularyTest },
      { label: "Vokabeln schnell lernen", href: `${routes.blog}/vokabeln-schneller-lernen` },
      { label: "Vokabeln für die Prüfung lernen", href: `${routes.blog}/vokabeln-pruefung-vorbereiten` },
      { label: "Vocafy als Quizlet-Alternative", href: routes.quizletAlternative },
    ],
    faqs: [
      "Welche Methode ist am besten, um Vokabeln zu lernen?",
      "Bringt Markieren oder mehrmaliges Lesen etwas beim Vokabeln lernen?",
      "Sind digitale Karteikarten besser als Karteikarten aus Papier?",
      "Muss ich Vokabeln so lernen, wie es zu meinem Lerntyp passt?",
    ],
    sources: [studies.dunlosky2013, studies.roediger2006, studies.pashler2008],
  },

  // ───────────────────────────────────────────────────────────────────────
  {
    slug: "neue-woerter-merken",
    title: "Vokabeln merken: so vergisst du neue Wörter nicht gleich wieder",
    metaTitle: "Vokabeln merken: so vergisst du sie nicht wieder",
    description:
      "Vokabeln merken und nicht vergessen: abrufen statt lesen, mit Bekanntem verknüpfen, selbst schreiben, nach einer Nacht prüfen und mit Abstand wiederholen.",
    excerpt:
      "Ein neues Wort zu lernen ist leicht. Schwierig ist, es nächste Woche noch zu wissen. So bleiben neue Wörter im Kopf.",
    datePublished: "2025-10-20",
    dateModified: "2026-12-05",
    readingTimeMinutes: 5,
    keywords: ["Vokabeln merken", "Vokabeln nicht vergessen", "neue Wörter merken", "Vokabeln vergessen"],
    intro: [
      {
        type: "p",
        text: "Neue Wörter merkst du dir, wenn du sie mehrmals aus dem Kopf holst, mit etwas verknüpfst, das du schon kennst, selbst schreibst und nach einer Nacht nochmals prüfst. Vergessen ist normal: Ohne Wiederholung verblasst ein neues Wort schnell. Jede Wiederholung zur richtigen Zeit bremst das Vergessen.",
      },
    ],
    sections: [
      {
        id: "vergessen-ist-normal",
        heading: "Vergessen ist normal",
        blocks: [
          {
            type: "p",
            text: "Schon im 19. Jahrhundert hat der Psychologe Hermann Ebbinghaus beschrieben, wie schnell Gelerntes ohne Wiederholung verblasst. Am Anfang geht es schnell, danach langsamer. Die gute Nachricht steckt im selben Befund: Jedes Mal, wenn du ein Wort wiederholst, vergisst du es danach langsamer.",
          },
          {
            type: "p",
            text: "Du brauchst also nicht endlos viele Wiederholungen. Du brauchst ein paar, die gut verteilt sind. Alles Weitere in diesem Artikel macht diese Wiederholungen wirksamer.",
          },
        ],
      },
      {
        id: "abrufen",
        heading: "Hervorholen statt anschauen",
        blocks: [
          {
            type: "p",
            text: "Am stärksten festigst du ein Wort, wenn du es aus dem Gedächtnis holst. Deck die Übersetzung ab, schreib das Wort und prüf erst dann. Auch ein falscher Versuch hilft, wenn du danach die Lösung siehst und das Wort richtig schreibst. Das leichte Unbehagen beim Suchen nach dem Wort ist kein schlechtes Zeichen. Genau in diesem Moment lernst du.",
          },
          {
            type: "p",
            text: "Darum ist es auch kein Problem, wenn du beim ersten Abfragen viele Fehler machst. Ein Test ganz am Anfang zeigt dir, wo du stehst. Jeder Fehler, den du danach richtig hinschreibst, ist ein Wort, das du gerade lernst.",
          },
        ],
      },
      {
        id: "verknuepfen",
        heading: "Verknüpfen: Wörter brauchen Haken",
        blocks: [
          {
            type: "p",
            text: "Ein Wort, das mit etwas Bekanntem verbunden ist, findest du leichter wieder. Oft hilft ein verwandtes Wort aus einer Sprache, die du schon kannst:",
          },
          {
            type: "ul",
            items: [
              "Französisch «la fenêtre» und Deutsch «Fenster» stammen beide vom lateinischen fenestra.",
              "Englisch «to borrow» ist mit dem deutschen «borgen» verwandt und heisst auch das: ausleihen.",
              "Ein Beispielsatz aus deinem Alltag hilft mehr als ein Satz aus dem Wörterbuch.",
            ],
          },
          {
            type: "p",
            text: "Vorsicht bei Wörtern, die nur ähnlich aussehen. become heisst nicht bekommen, und gift heisst nicht Gift. Solche falschen Freunde lernst du am besten als eigene Liste.",
          },
        ],
      },
      {
        id: "in-gruppen",
        heading: "In Gruppen und Familien lernen",
        blocks: [
          {
            type: "p",
            text: "Wörter, die zusammengehören, stützen sich gegenseitig. Wenn du eines weisst, kommt das nächste leichter. Ordne neue Wörter darum nach Thema oder nach Wortfamilie, statt sie in der zufälligen Reihenfolge aus dem Buch zu lassen.",
          },
          {
            type: "ul",
            items: [
              "Wortfamilie im Französisch: le pain (das Brot), le boulanger (der Bäcker), la boulangerie (die Bäckerei).",
              "Wortfamilie im Englisch: to decide (entscheiden), a decision (eine Entscheidung), decisive (entschlossen).",
              "Thema: alle Wörter rund ums Wetter oder rund um die Schule in einer Liste.",
            ],
          },
          {
            type: "p",
            text: "Beim Abfragen misch die Gruppe trotzdem durch. Sonst merkst du dir die Reihenfolge und nicht die Wörter.",
          },
        ],
      },
      {
        id: "selbst-schreiben",
        heading: "Selbst schreiben",
        blocks: [
          {
            type: "p",
            text: "Wer ein Wort nur liest, merkt sich das Schriftbild ungenau. Beim Schreiben merkst du, wo du unsicher bist: zwei s oder eins, ei oder ie, mit Akzent oder ohne. Für alle Wörter, die du im Test schreiben musst, gehört Schreiben oder Tippen darum zum Lernen dazu. Sprich das Wort dabei halblaut aus, dann lernst du die Aussprache gleich mit.",
          },
        ],
      },
      {
        id: "benutzen",
        heading: "Die Wörter benutzen",
        blocks: [
          {
            type: "p",
            text: "Ein Wort, das du selbst in einem Satz verwendest, sitzt fester als eines, das nur in der Liste steht. Schreib zu den schwierigsten neuen Wörtern je einen Satz, der etwas mit dir zu tun hat. Sag ihn laut. Bau neue Wörter in die nächste Aufgabe ein, in der du schreiben oder sprechen musst. Jede Verwendung ist eine weitere Wiederholung, und sie fühlt sich weniger nach Lernen an.",
          },
          {
            type: "p",
            text: "Nimm dir dabei nicht zu viel auf einmal vor. Lieber wenige Wörter pro Tag, die du wirklich benutzt, als eine lange Liste, die du einmal überfliegst.",
          },
        ],
      },
      {
        id: "schlaf",
        heading: "Schlafen und am Morgen prüfen",
        blocks: [
          {
            type: "p",
            text: "Im Schlaf festigt das Gehirn, was du am Tag gelernt hast. Eine kurze Runde am Abend und ein kurzer Test am nächsten Morgen sind darum ein gutes Paar. Am Morgen siehst du ehrlich, was die Nacht überstanden hat. Diese Wörter sitzen. Die anderen nimmst du in die nächste Runde mit.",
          },
        ],
      },
      {
        id: "mit-vocafy",
        heading: "Wie Vocafy dabei hilft",
        blocks: [
          {
            type: "p",
            text: "Vocafy übernimmt das Hervorholen und das Schreiben: Im Modus Study tippst du jede Antwort selbst, und nach einem Fehler tippst du das Wort richtig nach, bevor es weitergeht. Für jedes Wort zeigt ein Symbol, wie es steht, von zwei roten Kreuzen bis zu zwei grünen Haken. So siehst du am Morgen sofort, welche Wörter die Nacht überstanden haben.",
          },
          {
            type: "p",
            text: "Was Vocafy nicht macht: Es plant keine Wiederholungen über mehrere Tage. Wann du zurückkommst, entscheidest du. Die Verknüpfungen und Beispielsätze schreibst du ebenfalls selbst. Achte dabei darauf, dass in jedem Eintrag nur eine Lösung steht, denn Vocafy vergleicht die ganze Antwort.",
          },
        ],
      },
    ],
    related: [
      { label: "Vokabeln lernen in Runden: der ganze Ablauf", href: routes.vocabularyLearning },
      { label: "Vokabeln schnell lernen", href: `${routes.blog}/vokabeln-schneller-lernen` },
      { label: "Falsche Freunde Englisch–Deutsch", href: `${routes.blog}/falsche-freunde-englisch-deutsch` },
      { label: "Englisch Vokabeln lernen", href: routes.languageLearning },
      { label: "Preise", href: routes.pricing },
    ],
    faqs: [
      "Wie lernt man Vokabeln so, dass man sie nicht vergisst?",
      "Warum vergesse ich Vokabeln nach dem Test so schnell wieder?",
      "Hilft es beim Merken, Vokabeln laut auszusprechen?",
    ],
    sources: [studies.murre2015, studies.cepeda2006, studies.karpicke2008, studies.macleod2010],
  },

  // ───────────────────────────────────────────────────────────────────────
  {
    slug: "vokabeln-pruefung-vorbereiten",
    title: "Vokabeln für die Prüfung lernen: ein Plan für viele Listen",
    metaTitle: "Vokabeln für die Prüfung: ein Plan für viele Listen",
    description:
      "Vokabeln für eine grosse Prüfung lernen: Listen sammeln, aufteilen, rückwärts planen, mit Tests messen und am Schluss nur noch die Fehler lernen.",
    excerpt:
      "Semesterprüfung, Aufnahmeprüfung, viele Listen auf einmal: So planst du die Vokabeln rückwärts vom Prüfungstag und weisst jeden Tag, wo du stehst.",
    datePublished: "2025-11-08",
    dateModified: "2026-12-05",
    readingTimeMinutes: 5,
    keywords: ["Vokabeln für Prüfung lernen", "Vokabeln Prüfung", "Semesterprüfung Vokabeln", "viele Vokabeln lernen"],
    intro: [
      {
        type: "p",
        text: "Für eine grosse Prüfung mit vielen Vokabeln brauchst du einen Plan, der vom Prüfungstag aus rückwärts rechnet. Sammle alle Wörter in Listen, teil sie auf die Tage auf, frag jede Liste mehrmals mit Abstand ab und lern in den letzten Tagen nur noch die Wörter, bei denen du noch Fehler machst. So weisst du jeden Tag, wo du stehst.",
      },
    ],
    sections: [
      {
        id: "woerter-sammeln",
        heading: "Alle Wörter sammeln",
        blocks: [
          {
            type: "p",
            text: "Bevor du lernst, klär, was drankommt. Frag nach, wenn es nicht klar ist. Dann sammelst du:",
          },
          {
            type: "ul",
            items: [
              "die Wortlisten der Kapitel, die zur Prüfung gehören,",
              "Wörter aus Texten, die ihr im Unterricht gelesen habt,",
              "Wendungen, die in alten Tests vorkamen,",
              "deine eigenen Fehler aus früheren Tests. Die sind besonders wertvoll.",
            ],
          },
          {
            type: "p",
            text: "Schreib alles in der Form auf, in der es in der Prüfung verlangt wird: Nomen im Französisch mit Artikel, Verben mit den Formen, die abgefragt werden, englische Wörter in der britischen oder amerikanischen Schreibweise, je nachdem, was in deinem Unterricht gilt.",
          },
        ],
      },
      {
        id: "listen-aufteilen",
        heading: "In handliche Listen aufteilen",
        blocks: [
          {
            type: "p",
            text: "Eine riesige Liste lernt niemand gern. Teil die Wörter nach Kapitel oder Thema in mehrere Listen auf. Eine Liste sollte so lang sein, dass du sie an einem Tag in ein paar Runden durchbringst. Ähnliche Wörter in derselben Liste helfen einander, weil du sie zusammen siehst.",
          },
          {
            type: "p",
            text: "In Vocafy legst du jede Liste einzeln an. Für den Schluss kannst du mehrere Listen zu einer zusammenlegen und einen Test über alles machen.",
          },
        ],
      },
      {
        id: "rueckwaerts-planen",
        heading: "Rückwärts planen",
        blocks: [
          {
            type: "p",
            text: "Nimm einen Kalender und rechne vom Prüfungstag aus rückwärts. Ein Beispiel für zwei Wochen und vier Listen:",
          },
          {
            type: "ol",
            items: [
              "Woche 1: An vier Tagen je eine neue Liste in Runden lernen. An den Tagen dazwischen die Listen vom Vortag abfragen.",
              "Wochenende: Test über jede Liste. Fehler aufschreiben.",
              "Woche 2, erste Hälfte: nur die Fehler nachlernen, jeden Tag eine Liste abfragen.",
              "Zwei Tage vorher: Test über alle Listen zusammen.",
              "Am Abend vorher: ein kurzer Test über die Wörter, die zuletzt noch falsch waren. Dann aufhören.",
            ],
          },
          {
            type: "p",
            text: "Hast du weniger Zeit, kürz die Abstände, aber lass sie nicht ganz weg. Ein Tag Abstand ist besser als keiner.",
          },
        ],
      },
      {
        id: "prioritaeten",
        heading: "Wenn die Zeit knapp wird",
        blocks: [
          {
            type: "p",
            text: "Nicht jedes Wort ist gleich wichtig. Wenn die Zeit nicht für alles reicht, lern in dieser Reihenfolge:",
          },
          {
            type: "ol",
            items: [
              "Wörter, die du in früheren Tests falsch hattest. Einen Fehler, den du einmal gemacht hast, machst du leicht wieder.",
              "Wörter, die im Unterricht oft vorkamen oder an der Tafel standen.",
              "Wendungen und unregelmässige Formen, die in Sätzen gebraucht werden.",
              "Seltene Wörter aus Randkapiteln.",
            ],
          },
          {
            type: "p",
            text: "Lass lieber das Ende dieser Liste weg, als alles nur halb zu lernen.",
          },
        ],
      },
      {
        id: "testen",
        heading: "Mit Tests messen, wo du stehst",
        blocks: [
          {
            type: "p",
            text: "Ein Test zeigt dir ehrlich, was sitzt, und er ist gleichzeitig eine der wirksamsten Arten zu lernen. Im Test-Modus von Vocafy zieht die App eine zufällige Auswahl aus deiner Liste. Am Schluss siehst du, wie viel Prozent richtig waren, und unter jeder falschen Antwort die Lösung. Vocafy speichert die Testergebnisse nicht. Schreib dir das Ergebnis darum auf, so siehst du, ob es von Test zu Test besser wird.",
          },
        ],
      },
      {
        id: "letzte-tage",
        heading: "Die letzten Tage: nur noch Fehler",
        blocks: [
          {
            type: "p",
            text: "Je näher die Prüfung kommt, desto weniger lohnt es sich, Wörter zu wiederholen, die du sicher kannst. Steck die Zeit in die Wörter, die immer wieder falsch kommen. In Vocafy findest du sie mit dem Filter «Neg» in der Wortliste: Er zeigt nur die Wörter, die du zuletzt falsch hattest. Im Modus Study kommen diese Wörter ohnehin vor den sicheren. Halte die Einheiten kurz, damit du frisch bleibst.",
          },
        ],
      },
      {
        id: "mit-anderen",
        heading: "Mit anderen lernen",
        blocks: [
          {
            type: "p",
            text: "Eine Prüfung mit vielen Listen ist ein guter Grund, sich in der Klasse aufzuteilen. Jede Person legt eine oder zwei Listen an und teilt den Link. In Vocafy kopierst du ihn auf der Seite der Liste mit «Copy Link». Wer angemeldet ist, speichert beim Lernen den eigenen Fortschritt, auch auf Listen von anderen.",
          },
          {
            type: "p",
            text: "Vor der Prüfung könnt ihr euch gegenseitig abfragen, am besten schriftlich. Wer abfragt, lernt dabei mit, denn auch das Prüfen einer Antwort ist eine Wiederholung.",
          },
        ],
      },
      {
        id: "pruefungstag",
        heading: "Am Abend davor und am Prüfungstag",
        blocks: [
          {
            type: "p",
            text: "Am Abend vor der Prüfung machst du einen letzten kurzen Test und hörst dann auf. Lange in die Nacht lernen macht nervös und kostet den Schlaf, in dem dein Gedächtnis das Gelernte festigt. Am Morgen reicht ein kurzer Blick auf die schwierigsten Wörter.",
          },
          {
            type: "p",
            text: "Ein Plan hilft auch gegen die Nervosität. Wenn du die Listen mehrmals abgefragt und die Ergebnisse aufgeschrieben hast, weisst du, dass du vorbereitet bist. Du musst es nicht hoffen.",
          },
        ],
      },
    ],
    related: [
      { label: "Vokabeltest üben: dich selbst abfragen", href: routes.vocabularyTest },
      { label: "Wie viele Vokabeln pro Tag? So teilst du die Liste auf", href: `${routes.blog}/wie-viele-vokabeln-pro-tag` },
      { label: "Vokabeltest morgen: so lernst du heute Abend noch", href: `${routes.blog}/vokabeltest-morgen` },
      { label: "Lernmethoden für Vokabeln", href: `${routes.blog}/lernmethoden-vokabeln` },
      { label: "Preise", href: routes.pricing },
    ],
    faqs: [
      "Wie lerne ich viele Vokabeln für eine grosse Prüfung?",
      "Wie früh sollte ich mit den Vokabeln für die Prüfung anfangen?",
    ],
    sources: [studies.cepeda2006, studies.roediger2006],
  },

  // ───────────────────────────────────────────────────────────────────────
  {
    slug: "falsche-freunde-englisch-deutsch",
    title: "Falsche Freunde Englisch–Deutsch: 20 Wörter, die im Test Punkte kosten",
    metaTitle: "Falsche Freunde Englisch–Deutsch: 20 Wörter",
    description:
      "Falsche Freunde Englisch–Deutsch: become, gift, chef, handy und 16 weitere. Was das englische Wort heisst und was das deutsche auf Englisch heisst.",
    excerpt:
      "become heisst nicht bekommen, und ein gift will man gern haben. 20 falsche Freunde mit richtiger Übersetzung und Beispielsatz.",
    datePublished: "2026-11-28",
    dateModified: "2026-12-05",
    readingTimeMinutes: 6,
    keywords: ["falsche Freunde Englisch", "falsche Freunde Englisch Deutsch", "false friends", "Englisch Vokabeln"],
    intro: [
      {
        type: "p",
        text: "Falsche Freunde sind englische Wörter, die aussehen wie deutsche, aber etwas anderes bedeuten. Die bekanntesten sind become (werden, nicht bekommen), gift (Geschenk, nicht Gift) und chef (Koch, nicht Chef). Unten stehen 20 Paare, jeweils mit der richtigen Übersetzung, mit dem, was das deutsche Doppelgänger-Wort auf Englisch heisst, und mit einem Beispiel.",
      },
      {
        type: "p",
        text: "Gefährlich sind diese Wörter, weil du glaubst, sie schon zu kennen. Darum prüfst du sie nicht nach, und darum kosten sie im Test Punkte.",
      },
    ],
    sections: [
      {
        id: "warum-es-sie-gibt",
        heading: "Warum es falsche Freunde gibt",
        blocks: [
          {
            type: "p",
            text: "Englisch und Deutsch sind verwandte Sprachen. Viele Wörter haben dieselbe Wurzel, ihre Bedeutung hat sich aber in den beiden Sprachen verschieden entwickelt. Das deutsche «Gift» hiess früher einfach Gabe. Diese Bedeutung steckt heute noch im Wort «Mitgift». Im Englischen ist gift bei der Gabe geblieben, im Deutschen wurde daraus die gefährliche Gabe.",
          },
          {
            type: "p",
            text: "Andere falsche Freunde sind Zufall: Zwei Wörter sehen gleich aus, ohne etwas miteinander zu tun zu haben. Für den Test spielt der Grund keine Rolle. Wichtig ist, dass du die Wörter erkennst, bevor sie dich Punkte kosten.",
          },
        ],
      },
      {
        id: "die-klassiker",
        heading: "Die Klassiker",
        blocks: [
          {
            type: "ul",
            items: [
              "become heisst werden. «Bekommen» heisst auf Englisch get oder receive. I want to become a pilot: Ich will Pilot werden.",
              "gift heisst Geschenk. Das deutsche «Gift» heisst poison. A birthday gift: ein Geburtstagsgeschenk.",
              "chef heisst Koch oder Köchin. Der deutsche «Chef» heisst boss. The chef cooked for us: Der Koch hat für uns gekocht.",
              "handy heisst praktisch oder nützlich. Das «Handy» heisst mobile phone (britisch) oder cell phone (amerikanisch). This app is handy: Diese App ist praktisch.",
            ],
          },
        ],
      },
      {
        id: "woerter-die-den-satz-umdrehen",
        heading: "Wörter, die den Sinn eines Satzes umdrehen",
        blocks: [
          {
            type: "ul",
            items: [
              "eventually heisst schliesslich oder irgendwann. «Eventuell» heisst maybe oder possibly. Eventually he found the key: Schliesslich fand er den Schlüssel.",
              "actual heisst tatsächlich oder eigentlich. «Aktuell» heisst current oder up to date. The actual problem: das eigentliche Problem.",
              "also heisst auch. Das deutsche «also» heisst so oder therefore. I also play tennis: Ich spiele auch Tennis.",
              "fast heisst schnell. Das deutsche «fast» heisst almost oder nearly. A fast train: ein schneller Zug.",
              "bald heisst kahl oder glatzköpfig. Das deutsche «bald» heisst soon. He is bald: Er hat eine Glatze.",
            ],
          },
        ],
      },
      {
        id: "woerter-ueber-menschen",
        heading: "Wörter über Menschen",
        blocks: [
          {
            type: "ul",
            items: [
              "sensible heisst vernünftig. «Sensibel» heisst sensitive. A sensible decision: eine vernünftige Entscheidung.",
              "sympathetic heisst mitfühlend oder verständnisvoll. «Sympathisch» heisst nice oder likeable. She was very sympathetic: Sie hatte viel Verständnis.",
              "brave heisst mutig. «Brav» heisst well-behaved oder good. A brave firefighter: eine mutige Feuerwehrfrau.",
              "kind heisst als Adjektiv freundlich oder nett. Das deutsche «Kind» heisst child. Als Nomen heisst kind auch Art oder Sorte: a kind of fruit, eine Art Frucht.",
            ],
          },
        ],
      },
      {
        id: "schule-und-alltag",
        heading: "Schule und Alltag",
        blocks: [
          {
            type: "ul",
            items: [
              "note heisst Notiz oder Zettel, in der Musik auch Note. Die «Note» im Zeugnis heisst mark (britisch) oder grade (amerikanisch). I got a good mark: Ich habe eine gute Note bekommen.",
              "gymnasium, kurz gym, heisst Turnhalle oder Fitnessstudio. Das «Gymnasium» heisst auf Englisch am ehesten grammar school (britisch) oder high school (amerikanisch). I go to the gym: Ich gehe ins Fitnessstudio.",
              "map heisst Landkarte oder Stadtplan. Die «Mappe» heisst folder. A map of Zurich: ein Stadtplan von Zürich.",
              "art heisst Kunst. Das deutsche «Art» heisst kind, type oder way. Modern art: moderne Kunst.",
              "rat heisst Ratte. Der deutsche «Rat» heisst advice, wenn du einen Ratschlag meinst, oder council, wie im Bundesrat (Federal Council).",
              "billion heisst Milliarde, also tausend Millionen. Die deutsche «Billion» heisst trillion. A billion people: eine Milliarde Menschen.",
              "spend heisst ausgeben (Geld) oder verbringen (Zeit). «Spenden» heisst donate. I spent the weekend in Bern: Ich habe das Wochenende in Bern verbracht.",
            ],
          },
        ],
      },
      {
        id: "so-lernst-du-sie",
        heading: "So lernst du falsche Freunde",
        blocks: [
          {
            type: "p",
            text: "Falsche Freunde lernst du am besten in beide Richtungen und als eigene Liste. Wer nur «become: werden» lernt, schreibt im Test trotzdem «I become a present», wenn nach «ich bekomme ein Geschenk» gefragt wird. Richtig wäre «I get a present».",
          },
          {
            type: "ol",
            items: [
              "Leg eine Liste «Falsche Freunde» an, mit dem englischen Wort und seiner richtigen Übersetzung.",
              "Nimm die deutschen Doppelgänger als eigene Einträge dazu: «bekommen: get», «Gift: poison», «eventuell: maybe».",
              "Schreib pro Eintrag nur eine Lösung, damit die Abfrage eindeutig ist.",
              "Frag die Liste in beide Richtungen ab, zum Schluss in der Richtung, in der dein Test fragt.",
            ],
          },
          {
            type: "p",
            text: "In Vocafy tippst du jedes Wort selbst. Schreibst du bei «bekommen» aus Gewohnheit «become», zeigt Vocafy «get» als Lösung, und du tippst «get» richtig nach, bevor das nächste Wort kommt. Genau bei falschen Freunden hilft das, denn die falsche Gewohnheit wird sofort durch die richtige ersetzt.",
          },
        ],
      },
    ],
    related: [
      { label: "Englisch Vokabeln lernen: Schreibweise, Verben, Wendungen", href: routes.languageLearning },
      { label: "Vokabeln merken", href: `${routes.blog}/neue-woerter-merken` },
      { label: "Französisch Vokabeln lernen", href: `${routes.blog}/franzoesisch-vokabeln-lernen` },
      { label: "Preise", href: routes.pricing },
    ],
    faqs: [
      "Was sind die häufigsten falschen Freunde zwischen Englisch und Deutsch?",
      "Wie lernt man falsche Freunde, damit man sie im Test nicht verwechselt?",
    ],
  },

  // ───────────────────────────────────────────────────────────────────────
  {
    slug: "vokabeltest-morgen",
    title: "Vokabeltest morgen: so lernst du heute Abend noch",
    metaTitle: "Vokabeltest morgen: dein Plan für heute Abend",
    description:
      "Vokabeltest morgen und noch nichts gelernt? Ein Plan für heute Abend in Runden von 8 Wörtern: zuerst testen, Fehler lernen, schlafen, am Morgen prüfen.",
    excerpt:
      "Es ist Abend, morgen ist der Vokabeltest, und die Liste liegt noch im Rucksack. Mit diesem Plan holst du aus dem Abend das meiste heraus.",
    datePublished: "2026-11-28",
    dateModified: "2026-12-05",
    readingTimeMinutes: 5,
    keywords: ["Vokabeltest morgen", "Vokabeln lernen für Test morgen", "Vokabeln lernen über Nacht", "Vokabeln am Abend vorher lernen"],
    intro: [
      {
        type: "p",
        text: "Wenn der Vokabeltest morgen ist, mach zuerst einen Test, um zu sehen, was du schon kannst. Lern dann nur die Fehler, in Runden von 8 Wörtern, mach eine Pause, teste nochmals alles und geh rechtzeitig schlafen. Am Morgen reicht ein kurzer Test. Ein Abend ersetzt keine drei Tage, aber mit diesem Plan holst du das meiste heraus.",
      },
    ],
    sections: [
      {
        id: "vorher-klaeren",
        heading: "Bevor du anfängst: drei Fragen",
        blocks: [
          {
            type: "ul",
            items: [
              "Welche Wörter genau? Die ganze Seite oder nur ein Teil? Schau im Heft oder frag im Klassenchat.",
              "In welche Richtung wird gefragt? Deutsch nach Englisch ist schwieriger als umgekehrt.",
              "Was zählt alles? Schreibweise, Artikel im Französisch, Akzente, unregelmässige Formen.",
            ],
          },
          {
            type: "p",
            text: "Diese drei Antworten bestimmen, was du heute Abend übst. Ein paar Minuten dafür sparen dir später viel Zeit mit den falschen Wörtern.",
          },
        ],
      },
      {
        id: "der-plan",
        heading: "Der Plan für heute Abend",
        blocks: [
          {
            type: "ol",
            items: [
              "Liste anlegen, etwa 15 Minuten. Tipp die Wörter ab oder füg sie als Text ein. In Vocafy steht im Import eine Zeile das Wort und die nächste Zeile die Übersetzung. Schreib Artikel und Akzente so, wie sie im Buch stehen.",
              "Einmal testen, etwa 10 Minuten. Mach einen Test über die Liste, in der Richtung, in der morgen gefragt wird. Das Ergebnis ist dein Startpunkt. Schreib dir die Prozentzahl auf.",
              "Fehler lernen, etwa 30 Minuten. Lern die Liste im Modus Study in Runden von 8 Wörtern. Jeden Fehler tippst du richtig nach. Ein Wort, das du beim ersten Versuch richtig hast, kommt erst wieder, wenn in einer Runde Platz übrig ist. So geht die meiste Zeit in die Wörter, die noch fehlen.",
              "Pause, 10 Minuten. Weg vom Bildschirm, etwas trinken, kurz bewegen.",
              "Zweiter Test, etwa 10 Minuten. Wieder über die ganze Liste, wieder in der Testrichtung. Vergleich mit der ersten Zahl.",
              "Letzte Runde. Nur noch die Wörter, die im zweiten Test falsch waren. Dann hörst du auf.",
              "Schlafen. Im Schlaf festigt dein Gedächtnis, was du am Abend gelernt hast.",
              "Am Morgen, 5 Minuten. Ein kurzer Test oder eine Runde mit den schwierigsten Wörtern. Nicht mehr.",
            ],
          },
        ],
      },
      {
        id: "runden-von-acht",
        heading: "Warum Runden von 8 Wörtern",
        blocks: [
          {
            type: "p",
            text: "Acht Wörter überblickst du. Du merkst am Ende der Runde sofort, welche noch fehlen, und musst nicht die ganze Liste von vorn beginnen. In Vocafy ist das die Grösse einer Runde im Modus Study. Nach jeder Runde zeigt Vocafy die Wörter, die noch falsch sind.",
          },
          {
            type: "p",
            text: "Lass den Modus heute Abend auf «Normal». Dann muss ein Wort, das du einmal falsch hattest, in zwei Runden richtig kommen, bevor es wieder als gelernt gilt. Das ist strenger als der schnelle Modus, aber genau das willst du am Abend vor dem Test.",
          },
        ],
      },
      {
        id: "lange-liste",
        heading: "Wenn die Liste lang ist",
        blocks: [
          {
            type: "p",
            text: "Bei einer langen Liste reicht ein Abend vielleicht nicht für alles. Dann entscheidet der erste Test, wo du anfängst. Teil die Liste in zwei Hälften und beginn mit der Hälfte, in der du mehr Fehler hattest. Lern wenn nötig nur in der Richtung, in der morgen gefragt wird. Das ist die Richtung, die Punkte bringt.",
          },
          {
            type: "p",
            text: "Und wenn es knapp wird: Hör trotzdem zur geplanten Zeit auf. Eine Stunde mehr in der Nacht bringt weniger als ausgeschlafen in den Test zu gehen.",
          },
        ],
      },
      {
        id: "was-nichts-bringt",
        heading: "Was heute Abend nichts bringt",
        blocks: [
          {
            type: "ul",
            items: [
              "Bis Mitternacht oder länger lernen. Müde lernst du schlechter, und morgen fehlt dir der Schlaf.",
              "Die Liste zehnmal durchlesen. Danach kommen dir die Wörter bekannt vor, mehr nicht.",
              "Zwischen den Runden aufs Handy schauen. Leg es in einen anderen Raum, ausser du lernst damit.",
              "Neue Wörter dazunehmen, die nicht im Test kommen.",
            ],
          },
        ],
      },
      {
        id: "auf-papier",
        heading: "Der gleiche Plan auf Papier",
        blocks: [
          {
            type: "p",
            text: "Der Plan funktioniert auch ohne App. Statt des Tests faltest du ein Blatt: links die Wörter, rechts die Übersetzung, die rechte Seite nach hinten geknickt. Schreib deine Antworten auf ein zweites Blatt und vergleich erst am Schluss. Streich die richtigen Wörter ab und lern die übrigen in Gruppen von 8. Jeden Fehler schreibst du sofort einmal richtig hin.",
          },
          {
            type: "p",
            text: "Was auf Papier fehlt, ist die genaue Kontrolle. Wer sich selbst korrigiert, übersieht leicht einen fehlenden Buchstaben oder Akzent. Vocafy vergleicht jede Antwort Zeichen für Zeichen und zeigt dir im Modus Study die falschen Buchstaben in Rot.",
          },
        ],
      },
      {
        id: "beim-naechsten-mal",
        heading: "Beim nächsten Test: drei Tage statt ein Abend",
        blocks: [
          {
            type: "p",
            text: "Der gleiche Plan, auf drei Tage verteilt, bringt mehr: am ersten Tag Liste anlegen und in Runden lernen, am zweiten Tag testen und Fehler nachlernen, am dritten Tag nochmals testen. Zwischen den Tagen liegen zwei Nächte, und jede festigt, was du gelernt hast. Du brauchst dafür nicht mehr Zeit, nur einen früheren Start. Wenn du die Liste gleich am Tag anlegst, an dem ihr sie in der Schule bekommt, ist die schwierigste Hürde schon genommen.",
          },
        ],
      },
    ],
    related: [
      { label: "Vokabeltest üben: dich selbst abfragen", href: routes.vocabularyTest },
      { label: "Vokabeln für die Prüfung lernen", href: `${routes.blog}/vokabeln-pruefung-vorbereiten` },
      { label: "Wie viele Vokabeln pro Tag? So teilst du die Liste auf", href: `${routes.blog}/wie-viele-vokabeln-pro-tag` },
      { label: "Preise", href: routes.pricing },
    ],
    faqs: [
      "Wie lerne ich am besten Vokabeln für einen Test morgen?",
      "Hilft es, Vokabeln direkt vor dem Schlafen zu lernen?",
      "Soll ich die ganze Nacht durchlernen, wenn der Test morgen ist?",
      "Was soll ich am Morgen vor dem Vokabeltest noch machen?",
    ],
    sources: [studies.gais2006, studies.diekelmann2010, studies.roediger2006],
  },

  // ───────────────────────────────────────────────────────────────────────
  {
    slug: "wie-viele-vokabeln-pro-tag",
    title: "Wie viele Vokabeln pro Tag? So teilst du deine Liste bis zum Test auf",
    metaTitle: "Wie viele Vokabeln pro Tag? Ein Plan bis zum Test",
    description:
      "Wie viele Vokabeln pro Tag? Keine feste Zahl, aber eine Rechnung: Liste in Runden teilen, auf die Tage bis zum Test verteilen, den Vortag wiederholen.",
    excerpt:
      "Eine Zahl, die für alle stimmt, gibt es nicht. Eine Rechnung, die für deine Liste und deinen Testtermin stimmt, schon.",
    datePublished: "2026-12-05",
    readingTimeMinutes: 4,
    keywords: ["wie viele Vokabeln pro Tag", "Vokabeln pro Tag lernen", "wie viele Vokabeln am Tag", "Vokabeln einteilen", "Lernplan Vokabeltest"],
    intro: [
      {
        type: "p",
        text: `Eine feste Zahl, die für alle stimmt, gibt es nicht. Wie viele Vokabeln du pro Tag schaffst, hängt davon ab, wie schwer die Wörter sind, wie viele du schon halb kennst und wie viel Zeit du hast. Verlässlicher als eine Zahl ist eine Rechnung: Teil die Liste in Runden von ${round} Wörtern, verteil die Runden auf die Tage bis zum Test, frag jeden Tag zuerst die Wörter vom Vortag ab und lass den letzten Tag für die Wiederholung frei.`,
      },
      {
        type: "p",
        text: "Unten steht, wie du das für deine Liste ausrechnest, woran du merkst, dass du zu viel auf einmal nimmst, und was du tust, wenn die Zeit knapp ist.",
      },
    ],
    sections: [
      {
        id: "keine-feste-zahl",
        heading: "Warum es keine feste Zahl gibt",
        blocks: [
          {
            type: "p",
            text: "Im Netz stehen viele Faustregeln für die Zahl neuer Wörter pro Tag. Sie unterscheiden sich stark, und keine passt auf jede Liste. Wörter aus einem Kapitel, das ihr im Unterricht schon gelesen habt, sind schneller gelernt als Wörter, die du noch nie gesehen hast. Ein unregelmässiges Verb mit drei Formen zählt eigentlich wie drei Wörter.",
          },
          {
            type: "p",
            text: "Dazu kommt: Die neuen Wörter sind nur die halbe Rechnung. Jedes neue Wort braucht in den Tagen danach Wiederholungen, bis es sitzt. Wer jeden Tag viele neue Wörter nimmt, hat bald mehr zu wiederholen, als in die Zeit passt.",
          },
        ],
      },
      {
        id: "rechnung",
        heading: "So rechnest du es für deine Liste aus",
        blocks: [
          {
            type: "ol",
            items: [
              "Zähl die Wörter auf deiner Liste. Unregelmässige Formen, die im Test gefragt werden, zählen als eigene Einträge.",
              `Teil die Zahl durch ${round}. Das ist die Zahl der Runden, die du brauchst.`,
              "Zähl die Tage bis zum Test und nimm den letzten Tag weg. Der gehört einem Test über die ganze Liste.",
              "Teil die Runden durch die übrigen Tage und rund auf. Das ist deine Zahl neuer Runden pro Tag.",
              "Fang jeden Tag mit einer kurzen Abfrage der Wörter vom Vortag an und lern erst dann neue.",
            ],
          },
          {
            type: "p",
            text: `Ein Beispiel: Eine Liste mit ${6 * round} Wörtern sind 6 Runden. Der Test ist in vier Tagen. Den vierten Tag hältst du frei, bleiben drei Tage, also zwei neue Runden pro Tag. Am zweiten und dritten Tag fragst du zuerst die Runden vom Vortag ab, am vierten Tag machst du einen Test über alles und lernst nur noch die Fehler.`,
          },
          {
            type: "p",
            text: "Auf vocafy.ch/start rechnet Vocafy das für dich aus: Du gibst die Anzahl Wörter und das Datum deines Tests ein und siehst, wie viele Runden das pro Tag sind.",
          },
        ],
      },
      {
        id: "zu-viel",
        heading: "Woran du merkst, dass es zu viel ist",
        blocks: [
          {
            type: "ul",
            items: [
              "Die Wörter vom Vortag sind am nächsten Morgen grösstenteils weg.",
              "Du verwechselst Wörter, die du am selben Tag gelernt hast, zum Beispiel zwei ähnliche Verben.",
              "Eine Runde dauert immer länger, weil dieselben Wörter immer wieder falsch kommen.",
              "Für die Abfrage vom Vortag bleibt keine Zeit mehr.",
            ],
          },
          {
            type: "p",
            text: "Dann nimm am nächsten Tag weniger neue Wörter und wiederhol mehr. Wenn die Wörter vom Vortag sitzen, darfst du mehr nehmen. So findest du nach ein paar Tagen selbst heraus, wie viel für dich passt.",
          },
        ],
      },
      {
        id: "wiederholen-zaehlt",
        heading: "Wiederholen zählt mehr als neue Wörter",
        blocks: [
          {
            type: "p",
            text: "Dieselbe Lernzeit auf mehrere Tage verteilt hält deutlich länger als eine lange Einheit am Stück. Eine grosse Auswertung von Studien zum verteilten Lernen zeigt ausserdem: Je länger du die Wörter behalten willst, desto grösser dürfen die Abstände sein. Für einen Vokabeltest in ein paar Tagen reicht ein Tag Abstand. Für eine Semesterprüfung lohnen sich Wiederholungen nach ein paar Tagen und nach einer Woche.",
          },
          {
            type: "p",
            text: "Wiederholen heisst dabei abfragen, nicht durchlesen. Das zeigen Versuche mit Wortpaaren aus einer Fremdsprache: Wer sich immer wieder selbst testete, wusste eine Woche später deutlich mehr als wer die Paare nur wieder las.",
          },
        ],
      },
      {
        id: "wenig-zeit",
        heading: "Wenn der Test schon bald ist",
        blocks: [
          {
            type: "p",
            text: "Bleibt nur ein Tag oder ein Abend, gilt die Rechnung trotzdem, nur enger: Mach zuerst einen Test über die ganze Liste und lern danach nur die Wörter, die falsch waren. So zählst du nur die Wörter, die dir wirklich fehlen. Wie so ein Abend aussieht, steht im Artikel «Vokabeltest morgen: so lernst du heute Abend noch».",
          },
        ],
      },
      {
        id: "mit-vocafy",
        heading: "Wie Vocafy beim Einteilen hilft",
        blocks: [
          {
            type: "p",
            text: `In Vocafy hat eine Runde im Modus Study ${round} Wörter. Neue und falsche Wörter kommen vor denen, die schon sitzen, darum fängt jede Runde dort an, wo du noch Fehler machst. In der Wortliste zeigt ein Symbol pro Wort, wie es steht, und der Filter «N.l.» zeigt nur die Wörter, die du noch nicht gelernt hast.`,
          },
          {
            type: "p",
            text: "Was Vocafy nicht macht: Es plant keine Wiederholungen auf bestimmte Tage. Wann du zurückkommst, entscheidest du selbst, zum Beispiel mit dem Plan aus der Rechnung oben.",
          },
        ],
      },
    ],
    related: [
      { label: "Vokabeln lernen in Runden: der ganze Ablauf", href: routes.vocabularyLearning },
      { label: "Vokabeltest morgen: so lernst du heute Abend noch", href: `${routes.blog}/vokabeltest-morgen` },
      { label: "Vokabeln für die Prüfung lernen", href: `${routes.blog}/vokabeln-pruefung-vorbereiten` },
      { label: "Preise", href: routes.pricing },
    ],
    faqs: [
      "Wie viele neue Vokabeln sollte man pro Tag lernen?",
      "Wie viele Vokabeln kann man in einer Stunde lernen?",
      "Wie teile ich eine lange Vokabelliste bis zum Test auf?",
    ],
    sources: [studies.cepeda2006, studies.karpicke2008],
  },

  // ───────────────────────────────────────────────────────────────────────
  {
    slug: "franzoesisch-vokabeln-lernen",
    title: "Französisch Vokabeln lernen: Artikel, Akzente und Verben richtig üben",
    metaTitle: "Französisch Vokabeln lernen: Artikel, Akzente, Verben",
    description:
      "Französisch Vokabeln lernen: Nomen mit Artikel, Akzente, Verben mit Präposition und gleich klingende Wörter. Dazu Akzente tippen auf der Schweizer Tastatur.",
    excerpt:
      "Das Auto ist im Französisch weiblich, ou ist nicht où, und vert, verre und vers klingen gleich. So lernst du das von Anfang an mit.",
    datePublished: "2026-12-05",
    readingTimeMinutes: 6,
    keywords: ["Französisch Vokabeln lernen", "Französisch Vokabeln", "französische Akzente", "Französisch Artikel lernen", "Französisch Vokabeltest"],
    intro: [
      {
        type: "p",
        text: "Französisch Vokabeln lernst du am besten so, wie sie im Test richtig sind: jedes Nomen mit Artikel, jedes Wort mit seinen Akzenten, jedes Verb mit der Präposition und den Formen, die gefragt werden. Wer nur «voiture: Auto» lernt, weiss im Test nicht, ob es le oder la heisst. Darum gehört all das von Anfang an in deine Liste.",
      },
      {
        type: "p",
        text: "Dazu kommen zwei Dinge, die im Englisch seltener stören: Wörter, die gleich klingen, aber verschieden geschrieben werden, und Buchstaben, die man schreibt, aber nicht hört.",
      },
    ],
    sections: [
      {
        id: "artikel",
        heading: "Nomen immer mit Artikel",
        blocks: [
          {
            type: "p",
            text: "Ob ein Nomen männlich oder weiblich ist, lässt sich selten erraten, und es stimmt oft nicht mit dem Deutschen überein:",
          },
          {
            type: "ul",
            items: [
              "la voiture ist weiblich, das Auto sächlich.",
              "le soleil ist männlich, die Sonne weiblich.",
              "la mer ist weiblich, das Meer sächlich.",
              "le pont ist männlich, die Brücke weiblich.",
              "la dent ist weiblich, der Zahn männlich.",
              "le lait ist männlich, die Milch weiblich.",
            ],
          },
          {
            type: "p",
            text: "Lern darum nie voiture allein, immer la voiture. Bei Wörtern, die mit einem Vokal oder einem stummen h beginnen, verrät l' das Geschlecht nicht: l'école kann alles sein. Schreib in solchen Fällen une école oder un hôtel in die Liste, dann lernst du das Geschlecht mit.",
          },
        ],
      },
      {
        id: "akzente",
        heading: "Akzente gehören zum Wort",
        blocks: [
          {
            type: "p",
            text: "Im Französisch ist der Akzent ein Teil des Wortes, und manchmal ändert er die Bedeutung:",
          },
          {
            type: "ul",
            items: [
              "ou heisst oder, où heisst wo.",
              "a ist eine Form von avoir (er hat), à heisst nach, in oder zu.",
              "la heisst die, là heisst dort.",
              "du heisst vom oder des, dû ist das Partizip von devoir.",
            ],
          },
          {
            type: "p",
            text: "Ob ein fehlender Akzent im Test als Fehler zählt, entscheidet deine Lehrperson. Lern die Akzente trotzdem von Anfang an mit, denn eine falsch gelernte Form später zu ändern, kostet mehr Zeit.",
          },
        ],
      },
      {
        id: "tastatur",
        heading: "Akzente tippen auf der Schweizer Tastatur",
        blocks: [
          {
            type: "ul",
            items: [
              "é, à und è: Umschalttaste und ö, ä oder ü.",
              "ç: Umschalttaste und 4.",
              "ê, â, î, ô und û: zuerst die Taste ^, dann den Buchstaben.",
              "ù: Umschalttaste und die Taste ^, dann u.",
              "Am Handy: den Buchstaben gedrückt halten, bis die Auswahl mit den Akzenten erscheint.",
            ],
          },
          {
            type: "p",
            text: "Am Anfang geht das langsam. Nach ein paar Listen tippst du die Akzente, ohne nachzudenken.",
          },
        ],
      },
      {
        id: "gleich-klingend",
        heading: "Gleich klingen, anders schreiben",
        blocks: [
          {
            type: "p",
            text: "Viele französische Wörter klingen gleich und werden verschieden geschrieben. Im Diktat oder im Vokabeltest musst du die richtige Form wählen:",
          },
          {
            type: "ul",
            items: [
              "vert (grün), verre (Glas), vers (gegen, nach), ver (Wurm)",
              "cent (hundert), sans (ohne), sang (Blut)",
              "mer (Meer), mère (Mutter), maire (Bürgermeister)",
              "cour (Hof), cours (Kurs, Unterricht), court (kurz)",
            ],
          },
          {
            type: "p",
            text: "Lern solche Wörter mit einem kurzen Beispiel, etwa «un verre d'eau» für das Glas. Ein Wort im Satz ist leichter zu unterscheiden als ein Wort allein.",
          },
        ],
      },
      {
        id: "stumme-buchstaben",
        heading: "Buchstaben, die man nicht hört",
        blocks: [
          {
            type: "p",
            text: "Viele Endungen schreibt man, spricht sie aber nicht aus: das t in petit, das s in temps, das x in prix. Wer ein Wort nur hört oder liest, vergisst sie leicht. Hier hilft nur Schreiben: Tipp oder schreib jedes Wort selbst, und schreib es nach einem Fehler sofort richtig hin.",
          },
        ],
      },
      {
        id: "verben",
        heading: "Verben mit ihren Formen und ihrer Präposition",
        blocks: [
          {
            type: "p",
            text: "Bei Verben reicht der Infinitiv selten. Unregelmässige Verben wie être, avoir, aller und faire lernst du mit den Formen, die ihr im Unterricht behandelt habt, und zwar mit einem Eintrag pro Form:",
          },
          {
            type: "ul",
            items: [
              "«être, je» mit der Lösung «suis»",
              "«aller, nous» mit der Lösung «allons»",
              "«faire, ils» mit der Lösung «font»",
            ],
          },
          {
            type: "p",
            text: "Viele Verben brauchen eine bestimmte Präposition, die im Deutschen anders ist: penser à (denken an), jouer au football (Fussball spielen), jouer du piano (Klavier spielen), s'intéresser à (sich interessieren für). Lern die Präposition mit, sonst fehlt sie dir im Satz.",
          },
        ],
      },
      {
        id: "so-lernst-du",
        heading: "So lernst du eine Französischliste",
        blocks: [
          {
            type: "ol",
            items: [
              "Schreib die Liste vollständig: Artikel, Akzente und die gefragten Formen genau wie im Buch.",
              `Lern sie in Runden von ${round} Wörtern und schreib jedes Wort aus dem Kopf, bevor du die Lösung siehst.`,
              "Schreib jeden Fehler sofort richtig hin, mit Akzent.",
              "Frag die Liste am nächsten Tag nochmals ab, zum Schluss von Deutsch nach Französisch.",
              "Lern die Wörter, die du immer wieder falsch schreibst, mit einem Beispielsatz.",
            ],
          },
        ],
      },
      {
        id: "mit-vocafy",
        heading: "Wie Vocafy dabei hilft",
        blocks: [
          {
            type: "p",
            text: "In Vocafy zählen Akzente sowie Gross- und Kleinschreibung. Tippst du ecole statt école, ist die Antwort falsch, und du tippst das Wort mit Akzent nach, bevor es weitergeht. Die falschen Buchstaben färbt Vocafy rot, so siehst du, ob nur der Akzent fehlte. Wenn du die Artikel in die Liste schreibst, fragt Vocafy sie automatisch mit ab.",
          },
          {
            type: "p",
            text: "Achte darauf, dass in jedem Eintrag nur eine Lösung steht, denn Vocafy vergleicht die ganze Antwort Zeichen für Zeichen. Gilt eine andere Antwort in deinem Unterricht auch, nimmst du den Fehler mit «Despite Correct» zurück. Die Oberfläche der App ist auf Englisch.",
          },
        ],
      },
    ],
    related: [
      { label: "Vokabeln lernen in Runden: der ganze Ablauf", href: routes.vocabularyLearning },
      { label: "Englisch Vokabeln lernen", href: routes.languageLearning },
      { label: "Vokabeltest üben: dich selbst abfragen", href: routes.vocabularyTest },
      { label: "Preise", href: routes.pricing },
    ],
    faqs: [
      "Wie lerne ich am besten Französisch Vokabeln für die Schule?",
      "Muss ich bei Französisch Vokabeln den Artikel immer mitlernen?",
      "Zählen fehlende Akzente im Französisch-Vokabeltest als Fehler?",
      "Wie tippe ich französische Akzente auf der Schweizer Tastatur?",
    ],
  },

]

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug)
}
