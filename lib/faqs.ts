/**
 * Shared FAQ content. Consumed by the FAQ UI section, the landing pages and the
 * FAQPage JSON-LD structured data so rendered questions always match the schema
 * (Google penalises mismatches). Answers are written self-contained (60–120 words)
 * so AI answer engines (ChatGPT, Gemini, Claude, Perplexity) can quote one alone.
 * Prices must match lib/billing.ts; product statements must match the app as it is today.
 *
 * Every page picks its questions by their exact wording (faqsByQuestion), so a question is answered
 * once and shown on the one page whose topic it fits. Claims about learning rest on these studies
 * (also listed under the articles that use them, see `studies` in lib/blog.ts):
 *  - retrieval practice: Roediger & Karpicke 2006; Karpicke & Roediger 2008 (Swahili-English word pairs)
 *  - spacing: Cepeda et al. 2006 (meta-analysis, verbal recall); bigger gaps for longer retention
 *  - which techniques work: Dunlosky et al. 2013 (testing and spacing high, rereading and highlighting low)
 *  - learning styles: Pashler et al. 2008 (no adequate evidence for matching instruction to a style)
 *  - sleep: Gais, Lucas & Born 2006 (school pupils, vocabulary); Diekelmann & Born 2010
 *  - reading aloud: MacLeod et al. 2010 (production effect)
 *  - forgetting: Ebbinghaus 1885, replicated by Murre & Dros 2015
 */
import { billing } from "./billing"
import { facts } from "./facts"
import { price } from "./prices"

const round = facts.roundSize
export type FaqCategory =
  | "vocabulary-learning"
  | "english"
  | "french"
  | "parents"
  | "vocabulary-tests"
  | "vocabulary-practice"
  | "flashcards"
  | "language-learning"
  | "exam-preparation"
  | "study-techniques"
  | "online-learning"
  | "product"

export interface Faq {
  question: string
  answer: string
  category: FaqCategory
}

export const faqs: Faq[] = [
  // ── Produkt, Preis, Abo ──────────────────────────────────────────────────
  {
    question: "Was ist Vocafy?",
    answer:
      "Vocafy ist ein Vokabeltrainer im Browser für Schülerinnen und Schüler. Du legst eigene Wortlisten an und lernst sie im Modus Study: Du siehst ein Wort, tippst die Übersetzung, und wenn sie falsch ist, tippst du sie richtig nach, bevor es weitergeht. Eine Runde hat 8 Wörter. Wörter, die noch nicht sitzen, kommen in der nächsten Runde vor denen, die du schon kannst. Dazu gibt es einen Test mit Ergebnis in Prozent und das Zuordnen-Spiel Match. Vocafy kommt aus der Schweiz, wurde von Kevin Schmid als Schüler gebaut und ist seit Mai 2023 online. Du kannst es 14 Tage kostenlos testen.",
    category: "product",
  },
  {
    question: "Was kostet Vocafy?",
    answer:
      "Du kannst Vocafy 14 Tage kostenlos testen, ohne Zahlungsdaten anzugeben. Danach wählst du Core: Es kostet CHF 2.90 im Monat oder CHF 24.– im Jahr. Mit dem Jahresabo zahlst du umgerechnet CHF 2.– pro Monat. Core enthält alles, was Vocafy heute kann: eigene Listen, Study mit Nachtippen, Test, Match und deinen Fortschritt pro Wort. Pro ist in Arbeit und noch nicht zu kaufen; geplant ist ein Preis von CHF 7.90 im Monat. Vocafy zeigt keine Werbung, weder in der Testphase noch im Abo.",
    category: "product",
  },
  {
    question: "Was passiert nach den 14 Tagen Test?",
    answer:
      "Die Testphase dauert 14 Tage und beginnt, wenn du sie auf vocafy.ch startest. Du gibst dafür keine Zahlungsdaten an. Darum verlängert sich danach nichts von selbst, und es wird nichts abgebucht. Nach den 14 Tagen bitten wir dich, Core zu wählen, wenn du weiter mit Vocafy lernen willst: CHF 2.90 im Monat oder CHF 24.– im Jahr. Das Abo schliesst du auf einer Zahlungsseite von Stripe ab, unserem Zahlungsanbieter. Wenn du unter 18 bist, brauchst du dafür das Einverständnis deiner Eltern.",
    category: "product",
  },
  {
    question: "Wie kündige ich mein Vocafy-Abo?",
    answer:
      "Du kannst Core jederzeit kündigen. Das geht über das Kundenportal von Stripe, unserem Zahlungsanbieter. Den Link dazu findest du auf vocafy.ch/preise. Dort meldest du dich mit der E-Mail-Adresse an, mit der du bezahlt hast, und beendest das Abo. Du kannst bis zum Ende der Periode weiterlernen, die du schon bezahlt hast; danach wird nichts mehr abgebucht. Beim Monatsabo ist das das Ende des bezahlten Monats, beim Jahresabo das Ende des bezahlten Jahres. Wenn etwas nicht klappt, schreib uns an die E-Mail-Adresse im Impressum.",
    category: "product",
  },
  {
    question: "Kann ich mit TWINT bezahlen?",
    answer:
      "Das zeigt dir die Zahlungsseite. Vocafy nimmt Zahlungen über Stripe entgegen, einen Zahlungsanbieter. Wenn du Core wählst, öffnet sich eine Seite von Stripe, und dort stehen alle Zahlungsarten, die gerade verfügbar sind, zum Beispiel Karten. Ob TWINT dabei ist, können wir hier nicht versprechen. Schau auf der Zahlungsseite nach, bevor du etwas eingibst. Deine vollständigen Kartendaten gehen direkt an Stripe, Vocafy sieht sie nicht. Wenn du noch keine eigene Karte hast, können deine Eltern das Abo für dich abschliessen.",
    category: "product",
  },
  {
    question: "Brauche ich als Jugendliche oder Jugendlicher die Erlaubnis meiner Eltern?",
    answer:
      "Für ein Abo ja. Wenn du unter 18 bist, brauchst du das Einverständnis deiner Eltern, bevor du Core abschliesst. Am einfachsten zeigst du ihnen vocafy.ch/eltern und die Preise und schliesst das Abo zusammen mit ihnen ab. Für die 14 Tage Test brauchst du keine Zahlungsdaten. Ein Konto zum Lernen kannst du auch als Jugendliche oder Jugendlicher anlegen; wir möchten, dass deine Eltern davon wissen. Eltern können uns bei Fragen jederzeit schreiben. Die E-Mail-Adresse steht im Impressum.",
    category: "product",
  },
  {
    question: "Für wen ist Vocafy Pro?",
    answer:
      "Pro ist in Arbeit und kann noch nicht gekauft werden. Geplant ist ein Preis von CHF 7.90 im Monat. Was Pro genau enthalten wird, steht noch nicht fest, darum versprechen wir hier nichts. Für das Lernen mit deinen Listen brauchst du Pro nicht: Core enthält alles, was Vocafy heute kann, also eigene Listen, Study mit Nachtippen, Test, Match und den Fortschritt pro Wort. Sobald Pro bereit ist, steht es auf vocafy.ch/preise. Wer Core hat, entscheidet dann selbst, ob er wechseln will.",
    category: "product",
  },
  {
    question: "Brauche ich ein Konto für Vocafy?",
    answer:
      "Ohne Konto kannst du die Listen in Vocafy ansehen und damit lernen, aber dein Fortschritt wird nicht gespeichert: Jede Runde beginnt wieder so, als hättest du noch kein Wort gelernt. Mit einem Konto speichert Vocafy für jedes Wort, wie es steht, und du kannst eigene Listen anlegen, bearbeiten und zusammenlegen. Für das Konto gibst du einen Namen, einen Benutzernamen, eine E-Mail-Adresse und ein Passwort an. Dein Benutzername steht bei den Listen, die du erstellst, und ist für andere sichtbar. Wähl darum einen Benutzernamen, der nicht dein voller Name ist.",
    category: "product",
  },
  {
    question: "Wo liegen meine Daten?",
    answer:
      "Die Daten von Vocafy liegen auf einem Server von Hetzner in Deutschland. Dazu gehören dein Konto (Name, Benutzername, E-Mail-Adresse, Passwort), deine Wortlisten und dein Fortschritt pro Wort. Bezahlt wird über Stripe: Deine Zahlungsdaten gibst du direkt bei Stripe ein, und Stripe bearbeitet sie nach eigenen Regeln. Wortlisten sind in Vocafy für alle sichtbar, zusammen mit dem Benutzernamen der Person, die sie erstellt hat. Schreib darum nichts Persönliches in eine Liste. Wenn du dein Konto löschen lassen willst, schreib uns. Alles Weitere steht in der Datenschutzerklärung.",
    category: "product",
  },
  {
    question: "Kann ich Ideen für Vocafy vorschlagen?",
    answer:
      "Ja, gern. Vocafy wird von Kevin Schmid entwickelt, der die App als Schüler für sich selbst gebaut hat. Viele Funktionen sind aus eigenen Problemen beim Lernen entstanden, zum Beispiel das Nachtippen nach einem Fehler und der Knopf «Despite Correct». Wenn dir ein Modus fehlt, etwas nicht funktioniert oder du eine Idee für den Unterricht hast, schreib eine E-Mail an die Adresse im Impressum. Wann ein Vorschlag umgesetzt wird, können wir nicht versprechen. Am meisten helfen Ideen von Leuten, die mit Vocafy für ihre Tests lernen.",
    category: "product",
  },

  // ── App, Geräte, Sprache ─────────────────────────────────────────────────
  {
    question: "Gibt es Vocafy als App?",
    answer:
      "Nicht im App Store und nicht bei Google Play. Vocafy ist eine Web-App und läuft im Browser auf Handy, Tablet und Computer. Du öffnest app.vocafy.ch, meldest dich an und lernst. Installieren musst du nichts. Wenn du Vocafy wie eine App starten willst, legst du die Seite auf den Home-Bildschirm: Auf dem iPhone geht das in Safari über «Teilen» und «Zum Home-Bildschirm», auf Android über das Menü des Browsers. Dein Fortschritt hängt an deinem Konto, so kannst du am Computer anfangen und am Handy weitermachen.",
    category: "online-learning",
  },
  {
    question: "In welcher Sprache ist Vocafy?",
    answer:
      "Die Oberfläche der App ist auf Englisch. Die Knöpfe heissen zum Beispiel «Study», «Test», «Match» oder «Despite Correct». Mit Schulenglisch kommst du gut zurecht, aber du solltest es vorher wissen. Die Website vocafy.ch mit Preisen, Fragen und Blog ist auf Deutsch. Deine Wortlisten schreibst du selbst, darum kannst du damit jede Sprache lernen: Englisch, Französisch, Italienisch, Latein oder Fachwörter aus anderen Fächern. Beim Abfragen zählen Akzente sowie Gross- und Kleinschreibung.",
    category: "online-learning",
  },
  {
    question: "Warum online lernen statt mit einer Papierliste?",
    answer:
      "Eine Papierliste kannst du lesen oder abdecken. Ob deine Antwort stimmt, prüfst du selbst, und dabei übersieht man leicht einen fehlenden Buchstaben. Vocafy prüft jede Antwort Zeichen für Zeichen, färbt falsche Buchstaben rot und lässt dich das Wort richtig nachtippen. Es merkt sich, welche Wörter noch nicht sitzen, und bringt sie in der nächsten Runde vor die Wörter, die du schon kannst. Und du hast die Liste auf dem Handy dabei, im Bus oder in der Pause. Papier bleibt gut zum ersten Abschreiben, denn dabei siehst du jedes Wort einmal bewusst an.",
    category: "online-learning",
  },

  // ── Vokabeln lernen ──────────────────────────────────────────────────────
  {
    question: "Wie lerne ich mit Vocafy Vokabeln?",
    answer:
      "Leg zuerst eine Liste an: Tipp die Wörter ab oder füg sie als Text ein, eine Zeile das Wort, die nächste die Übersetzung. Starte dann den Modus Study. Vorher wählst du, ob das Wort oder die Übersetzung gezeigt wird und ob die Reihenfolge gemischt ist. Du tippst jede Antwort aus dem Kopf. Bei einem Fehler tippst du das Wort richtig nach. Nach 8 Wörtern ist eine Runde fertig, und du siehst, was noch falsch ist. Mach so lange Runden, bis alles sitzt, und frag die Liste am nächsten Tag mit dem Test nochmals ab.",
    category: "vocabulary-learning",
  },
  {
    question: "Was passiert in Vocafy, wenn ich ein Wort falsch tippe?",
    answer:
      "Vocafy zeigt dir die richtige Lösung und färbt die Buchstaben rot, die bei dir falsch waren. Dann tippst du das Wort richtig nach. Erst danach kommt das nächste Wort. Das Nachtippen zählt nicht als richtige Antwort, das Wort gilt also weiter als Fehler und kommt in einer späteren Runde wieder. Im normalen Modus muss es in zwei Runden richtig kommen, bis es wieder als gelernt gilt. War deine Antwort eigentlich richtig, etwa ein Synonym, das anders in der Liste steht, drückst du «Despite Correct». Dann wird der Fehler zurückgenommen.",
    category: "vocabulary-learning",
  },
  {
    question: "Wie lange dauert es, eine Vokabelliste zu lernen?",
    answer:
      "Das hängt von der Länge der Liste ab und davon, wie viele Wörter du schon kennst. Eine Regel hilft: Plane mindestens zwei Tage ein. Am ersten Tag lernst du die Liste in Runden von 8 Wörtern, bis jedes Wort einmal ohne Fehler kam. Am zweiten Tag fragst du sie mit einem Test ab und lernst nur die Fehler nach. Was nach einer Nacht noch da ist, hast du nicht bloss kurz im Kopf. In Vocafy siehst du an den Symbolen neben jedem Wort, wie weit du bist: Zwei grüne Haken heissen, dass ein Wort mindestens zweimal in Folge richtig war.",
    category: "vocabulary-learning",
  },
  {
    question: "Wie sehe ich in Vocafy meinen Fortschritt?",
    answer:
      "In jeder Wortliste steht neben jedem Wort ein Symbol. Zwei rote Kreuze oder ein rotes Kreuz zeigen Wörter, die du falsch hattest. Eine Null heisst, dass du das Wort noch nicht gelernt hast. Ein grüner Haken heisst einmal richtig, zwei grüne Haken heissen mindestens zweimal in Folge richtig. Mit den Filtern «Neg», «Pos» und «N.l.» siehst du nur die falschen, die richtigen oder die noch nicht gelernten Wörter. Nach jeder Runde im Modus Study zeigt Vocafy die Wörter, die noch falsch sind. Gespeichert wird der Fortschritt nur, wenn du angemeldet bist.",
    category: "vocabulary-learning",
  },
  {
    question: "Wie viele neue Vokabeln sollte man pro Tag lernen?",
    answer:
      `Weniger, als du denkst, dafür jeden Tag. Lieber eine Runde mit ${round} neuen Wörtern am Tag und die Wörter von gestern kurz wiederholen, als am Wochenende eine ganze Liste auf einmal. Neue Wörter brauchen mehrere Wiederholungen an verschiedenen Tagen, bis sie sitzen. Wenn die Wörter von gestern am nächsten Tag weg sind, nimm weniger neue und wiederhole mehr. Wenn sie sitzen, darfst du mehr nehmen. Für einen Test mit fester Liste rechnest du rückwärts: Teil die Liste auf die Tage bis zum Test auf und lass den letzten Tag für die Wiederholung frei.`,
    category: "vocabulary-learning",
  },

  // ── Lerntechniken ────────────────────────────────────────────────────────
  {
    question: "Was ist aktives Abrufen beim Vokabeln lernen?",
    answer:
      "Aktives Abrufen heisst, dass du ein Wort aus dem Gedächtnis holst, bevor du die Lösung siehst. Du deckst die Übersetzung ab, schreibst das Wort und prüfst erst dann. Das ist anstrengender als Lesen, und genau darum wirkt es: Jedes Abrufen macht den Weg zum Wort kürzer. Dass Abfragen besser hält als wiederholtes Lesen, gehört zu den am besten belegten Ergebnissen der Lernforschung. In Vocafy tippst du die Antwort in Study und Test selbst, in Match wählst du sie aus. Die Lösung siehst du immer erst nach deinem Versuch.",
    category: "study-techniques",
  },
  {
    question: "Wiederholt Vocafy die Wörter nach einem Zeitplan?",
    answer:
      "Nein, nicht über mehrere Tage. Vocafy führt für jedes Wort eine Punktzahl. Ein richtiges Wort steigt, ein falsches fällt ins Minus. Daraus baut Vocafy die nächste Runde: Neue und falsche Wörter kommen vor denen, die schon sitzen. Das ist kein Spaced Repetition, denn Vocafy merkt sich nicht, wann du ein Wort zuletzt gesehen hast, und plant keine Wiederholung auf einen bestimmten Tag. Den Abstand machst du selbst: Komm an mehreren Tagen zurück und frag die Liste wieder ab. Lernen mit Abständen hält länger als eine lange Einheit am Stück.",
    category: "study-techniques",
  },
  {
    question: "Hilft es, Vokabeln direkt vor dem Schlafen zu lernen?",
    answer:
      "Ja, eine kurze Runde am Abend lohnt sich. In einer Studie mit Schülerinnen und Schülern blieben Vokabeln besser hängen, wenn nach dem Lernen bald Schlaf kam, als wenn danach noch ein ganzer Tag wach folgte. Im Schlaf festigt das Gehirn, was du am Tag gelernt hast. Lern also am Abend, hör rechtzeitig auf und prüf am Morgen mit einem kurzen Test, was die Nacht überstanden hat. Zu spät darf es aber nicht werden: Wer bis tief in die Nacht lernt, sitzt am nächsten Tag müde im Test.",
    category: "study-techniques",
  },

  // ── Übungsmodi und Listen ────────────────────────────────────────────────
  {
    question: "Welche Lernmodi hat Vocafy?",
    answer:
      "Vocafy hat drei Modi, die fertig sind. Study ist der Lernmodus: Du tippst die Antwort, bei Fehlern tippst du das Wort richtig nach, und eine Runde hat 8 Wörter. Test fragt eine zufällige Auswahl aus deiner Liste ab und zeigt am Ende, wie viel Prozent richtig waren. Match ist ein Zuordnen-Spiel: Du wählst aus mehreren Antworten die richtige Übersetzung. Nur Study speichert deinen Fortschritt pro Wort. Karteikarten, Memory und Gravity gibt es erst als Prototypen. Sie sind noch nicht fertig, darum zählen wir sie nicht zu dem, was Vocafy heute kann.",
    category: "vocabulary-practice",
  },
  {
    question: "Wie erstelle oder importiere ich eine Wortliste?",
    answer:
      "Melde dich an und leg eine neue Liste an («Create new Wordlist»). Gib ihr einen Titel und füll die Karten aus: Begriff («Term») und Übersetzung («Definition»). Schneller geht es mit dem Import: Du fügst Text ein, in dem sich die Zeilen abwechseln, zuerst das Wort, in der nächsten Zeile die Übersetzung. Leere Zeilen werden übersprungen, und vor dem Speichern siehst du eine Vorschau. Text, der mit Tabulator oder Semikolon getrennt ist, erkennt der Import nicht. Fertige Listen kannst du später bearbeiten, mit anderen Listen zusammenlegen oder ausdrucken.",
    category: "vocabulary-practice",
  },

  // ── Vokabeltests ─────────────────────────────────────────────────────────
  {
    question: "Wie funktioniert der Test-Modus in Vocafy?",
    answer:
      "Im Test zieht Vocafy eine zufällige Auswahl von Wörtern aus deiner Liste. Vorher wählst du, ob das Wort oder die Übersetzung gezeigt wird. Du tippst alle Antworten ohne Hinweise und lässt am Schluss mit «Correct test» korrigieren. Dann siehst du, wie viel Prozent richtig waren, und unter jeder falschen Antwort die Lösung. Der Test vergleicht genau: Gross- und Kleinschreibung zählen, und auch ein Leerzeichen am Ende macht eine Antwort falsch. Das Ergebnis wird nicht gespeichert, schreib es dir also auf. Die Fehler lernst du danach im Modus Study nach.",
    category: "vocabulary-tests",
  },
  {
    question: "Wie kann ich Vokabeln abfragen, wenn niemand mich abfragt?",
    answer:
      "Du brauchst niemanden, der das Heft hält. Auf Papier deckst du die Übersetzung mit einem Blatt ab, schreibst die Antwort und prüfst erst danach. Oder du lässt Vocafy abfragen: Im Test tippst du die Antworten, und Vocafy vergleicht jede genau mit der Lösung. Das ist strenger als jemand am Küchentisch, der «ungefähr richtig» gelten lässt. Frag in der Richtung ab, in der der Test fragt, und misch die Reihenfolge. Was falsch war, lernst du im Modus Study in Runden von 8 Wörtern nach und fragst es später nochmals ab.",
    category: "vocabulary-tests",
  },

  // ── Karteikarten ─────────────────────────────────────────────────────────
  {
    question: "Hat Vocafy Karteikarten?",
    answer:
      "Es gibt einen Karteikarten-Modus, aber erst als Prototyp. Er ist auf der Seite der Wortliste nicht verlinkt und noch nicht fertig. Das Kernstück von Vocafy ist der Modus Study: Statt eine Karte umzudrehen und dir selbst zu glauben, dass du das Wort gewusst hast, tippst du die Antwort, und Vocafy prüft sie. Das ist strenger als Karteikarten, weil auch die Schreibweise zählt. Wenn du Karteikarten magst, kannst du sie für den ersten Durchgang auf Papier schreiben und die Liste danach mit Vocafy abfragen.",
    category: "flashcards",
  },
  {
    question: "Sind digitale Karteikarten besser als Karteikarten aus Papier?",
    answer:
      "Beides funktioniert, wenn du dich dabei abfragst. Papier hat einen Vorteil: Wer Karten von Hand schreibt, beschäftigt sich schon beim Schreiben mit jedem Wort. Digital hat andere Vorteile: Du hast die Liste immer auf dem Handy dabei, sie geht nicht verloren, und die App prüft die Antwort statt du selbst. Bei Papierkarten ist die Versuchung gross, ein Wort als gewusst zu zählen, das du nur ungefähr wusstest. Eine gute Mischung: Schreib die Wörter einmal von Hand ab und frag sie dann digital ab, bis jede Schreibweise stimmt.",
    category: "flashcards",
  },

  // ── Sprachen und Listen teilen ───────────────────────────────────────────
  {
    question: "Welche Sprachen kann ich mit Vocafy lernen?",
    answer:
      "Jede Sprache, denn du schreibst deine Listen selbst. Gedacht ist Vocafy vor allem für Englisch und Französisch in der Schule, es geht aber genauso mit Italienisch, Spanisch, Latein oder mit Fachwörtern aus Bio oder Geschichte. Vocafy prüft jede Antwort genau: Akzente sowie Gross- und Kleinschreibung zählen. «ecole» ohne Akzent ist falsch, und «house» ist nicht dasselbe wie «House». Wichtig ist, dass in jedem Eintrag nur eine Lösung steht, denn Vocafy vergleicht die ganze Antwort. Die Oberfläche der App selbst ist auf Englisch.",
    category: "language-learning",
  },
  {
    question: "Kann ich Wortlisten mit meiner Klasse teilen?",
    answer:
      "Ja. Auf der Seite einer Liste kopierst du mit «Copy Link» den Link und schickst ihn in den Klassenchat. Wer den Link öffnet, kann die Liste ansehen und damit lernen. Wer angemeldet ist, speichert dabei den eigenen Fortschritt. So muss nur eine Person die Liste abtippen. Beachte: Alle Listen in Vocafy sind öffentlich. Man findet sie auch ohne Link über die Suche, zusammen mit dem Benutzernamen der Person, die sie erstellt hat. Schreib darum nichts Persönliches in eine Liste.",
    category: "language-learning",
  },

  // ── Prüfungsvorbereitung ─────────────────────────────────────────────────
  {
    question: "Wie bereite ich mich auf einen Vokabeltest vor?",
    answer:
      "Fang zwei bis drei Tage vorher an. Am ersten Tag legst du die Liste an und lernst sie in Runden von 8 Wörtern, bis jedes Wort einmal ohne Fehler kam. Am zweiten Tag machst du zuerst einen Test über die ganze Liste und lernst nur die Fehler nach. Am letzten Abend machst du nochmals einen Test, lernst die letzten Fehler und gehst früh schlafen. Frag immer in der Richtung ab, in der die Lehrperson fragt, und achte auf die Schreibweise. So siehst du schon vor dem Test, welche Wörter noch fehlen.",
    category: "exam-preparation",
  },
  {
    question: "Wie lerne ich am besten Vokabeln für einen Test morgen?",
    answer:
      "Mit einem festen Ablauf für den Abend. Mach zuerst einen Test über die ganze Liste, damit du weisst, was du schon kannst. Lern danach nur die Fehler, in Runden von 8 Wörtern, und tipp jeden Fehler richtig nach. Mach eine Pause, dann nochmals einen Test über alles. Hör auf, bevor du völlig müde bist, denn Schlaf hilft dem Gedächtnis, das Gelernte festzuhalten. Am Morgen reicht ein kurzer Test über die Wörter, die am Abend am längsten gedauert haben. Ein Abend ersetzt keine drei Tage, aber so holst du das meiste heraus.",
    category: "exam-preparation",
  },

  // ── Lange Fragen, Dezember 2026 ──────────────────────────────────────────
  // Gefragt wie bei Google, jeweils auf der Seite, deren Thema sie trifft.

  // /vokabeln-lernen
  {
    question: "Wie lernt man am besten Vokabeln für die Schule?",
    answer: `Am besten, indem du dich abfragst, statt die Liste zu lesen. Deck die Übersetzung ab, schreib das Wort aus dem Kopf und prüf erst dann. Was falsch war, schreibst du sofort richtig hin. Lern in kleinen Runden von etwa ${round} Wörtern und frag die Liste an zwei, drei Tagen vor dem Test wieder ab. Abfragen und Lernen mit Abständen gehören zu den am besten belegten Lernmethoden überhaupt, Markieren und mehrmaliges Lesen bringen deutlich weniger.`,
    category: "vocabulary-learning",
  },
  {
    question: "Kann man Vokabeln auch ohne App gut lernen?",
    answer:
      "Ja. Ein gefaltetes Blatt reicht: links die Wörter, rechts die Übersetzung, die rechte Hälfte nach hinten geknickt. Du schreibst die Antworten auf ein zweites Blatt und vergleichst erst am Schluss. Was eine App wie Vocafy dazu bringt, ist die genaue Kontrolle: Sie prüft jeden Buchstaben und jeden Akzent, lässt dich Fehler sofort richtig nachtippen und merkt sich, welche Wörter noch nicht sitzen. Auf Papier musst du das selbst im Blick behalten.",
    category: "online-learning",
  },

  // Startseite
  {
    question: "Welche App ist gut zum Vokabeln lernen für die Schule?",
    answer: `Eine, mit der du die Wörter aus deinem Unterricht abfragst und selbst schreibst, statt sie nur anzuschauen. Achte darauf, dass du eigene Listen anlegen kannst, dass die App deine Antwort genau prüft, auch die Schreibweise, und dass sie dir zeigt, welche Wörter noch fehlen. Vocafy ist für genau das gebaut: Du tippst jede Antwort, tippst Fehler richtig nach und lernst in Runden von ${round} Wörtern. Suchst du fertige Lernsets von anderen, passt Quizlet besser. Probier eine App am besten mit der Liste für deinen nächsten Test aus.`,
    category: "product",
  },

  // /vokabeltest
  {
    question: "Wie viele Tage vor dem Vokabeltest sollte ich anfangen zu lernen?",
    answer:
      "Fang zwei bis drei Tage vorher an, bei einer langen Liste früher. Wichtiger als die gesamte Zeit ist ihre Verteilung: Dieselbe Zeit auf mehrere Tage verteilt bringt mehr als ein langer Abend, weil jede Wiederholung nach einer Nacht kommt. Ein einfacher Plan: am ersten Tag lernen, am zweiten Tag testen und die Fehler nachlernen, am letzten Abend nochmals kurz testen. Je länger du die Wörter behalten willst, desto grösser dürfen die Abstände sein.",
    category: "vocabulary-tests",
  },
  {
    question: "Soll ich Vokabeln von Deutsch nach Englisch oder umgekehrt üben?",
    answer:
      "Üb zum Schluss in der Richtung, in der dein Test fragt, und das ist meist Deutsch in die Fremdsprache. Diese Richtung ist schwieriger, weil du das fremde Wort selbst hervorholen und richtig schreiben musst. Von der Fremdsprache ins Deutsche musst du es nur wiedererkennen. Am Anfang darfst du mit der leichten Richtung beginnen, dann wechselst du. In Vocafy wählst du vor jeder Runde und vor jedem Test, ob das Wort oder die Übersetzung gezeigt wird.",
    category: "vocabulary-tests",
  },
  {
    question: "Woran merke ich, dass ich für den Vokabeltest bereit bin?",
    answer:
      "Du bist bereit, wenn du die ganze Liste in der Testrichtung ohne Fehler schreibst, und zwar an einem anderen Tag als dem, an dem du sie gelernt hast. Was nach einer Nacht noch da ist, sitzt. Mach dafür einen Test über die ganze Liste in gemischter Reihenfolge, ohne vorher nochmals hineinzuschauen. In Vocafy zeigt dir der Test, wie viel Prozent richtig waren, und in der Wortliste stehen zwei grüne Haken bei jedem Wort, das mindestens zweimal in Folge richtig kam.",
    category: "vocabulary-tests",
  },

  // /sprachen-lernen (Englisch)
  {
    question: "Wie lerne ich am besten Englisch Vokabeln für die Schule?",
    answer:
      "Lern jedes englische Wort mit der genauen Schreibweise, denn im Test zählt jeder Buchstabe. Frag dich schriftlich ab, zum Schluss von Deutsch nach Englisch. Lern unregelmässige Verben mit allen Formen, die im Test gefragt werden, und Wendungen wie make a decision als Ganzes. Pass bei Wörtern auf, die wie deutsche aussehen: become heisst werden, nicht bekommen. Und verteil das Lernen auf mehrere Tage, statt alles am Abend vor dem Test zu machen.",
    category: "english",
  },
  {
    question: "Wie merke ich mir, wie man englische Wörter richtig schreibt?",
    answer:
      "Indem du sie selbst schreibst oder tippst, statt sie nur zu lesen. Beim Lesen erkennst du das Wort, beim Schreiben merkst du, wo du unsicher bist: ein c oder zwei, ie oder ei. Schreib jedes falsche Wort sofort richtig hin, solange die Lösung vor dir steht. Für die paar Wörter, die du immer wieder falsch schreibst, hilft eine Eselsbrücke, etwa für necessary: one collar, two sleeves, also ein c und zwei s. Vocafy färbt falsche Buchstaben rot und lässt dich das Wort nachtippen.",
    category: "english",
  },
  {
    question: "Britische oder amerikanische Schreibweise: was gilt im Englischtest?",
    answer:
      "Das bestimmt deine Lehrperson, frag also nach. Wichtig ist vor allem, dass du bei einer Schreibweise bleibst. Typische Unterschiede sind colour und color, centre und center, travelled und traveled. Schreib die Wörter so in deine Liste, wie sie in deinem Schulbuch stehen. Vocafy vergleicht die Antwort genau mit dem Eintrag in der Liste. Hast du die andere Schreibweise getippt und gilt sie in deinem Unterricht auch, nimmst du den Fehler mit «Despite Correct» zurück.",
    category: "english",
  },

  // /quizlet-alternative
  {
    question: "Was ist eine gute Alternative zu Quizlet für die Schule?",
    answer: `Das hängt davon ab, was dir an Quizlet fehlt. Wenn du vor allem die Listen aus deinem Unterricht lernst und willst, dass jeder Fehler sofort korrigiert wird, ist Vocafy eine Alternative: Ein falsch getipptes Wort tippst du richtig nach, bevor das nächste kommt, und gelernt wird in Runden von ${round} Wörtern. Vocafy zeigt keine Werbung und kostet nach ${billing.trialDays} Tagen Test ${price.coreMonthly} im Monat. Fertige Lernsets von anderen und eine App im Store hat Vocafy nicht, da ist Quizlet stärker.`,
    category: "product",
  },
  {
    question: "Kann ich meine Lernsets aus Quizlet in Vocafy übernehmen?",
    answer:
      "Nicht mit einem Klick. Vocafy hat einen Import für Text, in dem sich die Zeilen abwechseln: zuerst das Wort, in der nächsten Zeile die Übersetzung. Text, der mit Tabulator oder Semikolon getrennt ist, erkennt der Import nicht. Wenn du deine Wörter als Text aus Quizlet kopierst, bringst du sie also zuerst in diese Form. Bei kurzen Listen geht Abtippen oft genauso schnell. Prüf die Liste danach einmal gegen dein Schulbuch.",
    category: "product",
  },

  // /eltern
  {
    question: "Wie kann ich meinem Kind beim Vokabeln lernen helfen?",
    answer:
      "Am meisten hilft es, wenn du dein Kind schriftlich abfragst, statt es die Liste nur lesen zu lassen. Frag in der Richtung, in der der Test fragt, meist Deutsch in die Fremdsprache, und lass jedes falsche Wort sofort richtig hinschreiben. Hilf beim Planen: lieber an drei Tagen kurz als am Abend vorher lang, und anfangen, sobald die Liste verteilt wird. Mit der Zeit übernimmt dein Kind das Abfragen selbst, auf Papier oder mit einer App wie Vocafy.",
    category: "parents",
  },
  {
    question: "Muss ich die Fremdsprache selbst können, um mein Kind abzufragen?",
    answer:
      "Nein. Du brauchst nur die Liste mit den Lösungen. Lass dein Kind die Antworten aufschreiben und vergleich sie Buchstabe für Buchstabe mit der Liste, dann musst du nichts aussprechen und nichts selbst wissen. Bei Französisch achtest du auf Akzente und den Artikel, bei Englisch auf die Schreibweise. Wenn du das nicht übernehmen willst: Vocafy prüft jede Antwort Zeichen für Zeichen und zeigt deinem Kind die falschen Buchstaben in Rot.",
    category: "parents",
  },
  {
    question: "Soll ich mein Kind am Abend vor dem Vokabeltest noch abfragen?",
    answer:
      "Ja, kurz, und dann ist Schluss. Ein schriftlicher Test über die Liste zeigt, welche Wörter noch fehlen. Die lernt dein Kind nach, danach geht es rechtzeitig schlafen. Schlaf nach dem Lernen hilft dem Gedächtnis, die Wörter festzuhalten, eine lange Nacht macht dagegen müde und nervös. Am Morgen reicht eine kurze Abfrage der schwierigsten Wörter. Wie ein solcher Abend genau aussieht, steht im Artikel «Vokabeltest morgen» im Blog von Vocafy.",
    category: "parents",
  },

  // /blog/vokabeltest-morgen
  {
    question: "Soll ich die ganze Nacht durchlernen, wenn der Test morgen ist?",
    answer:
      "Nein. Wer die Nacht durchlernt, sitzt müde im Test, und das Gelernte hat keine Zeit, sich zu setzen, denn das Gedächtnis festigt neue Wörter im Schlaf. Besser ist ein fester Plan für den Abend: zuerst testen, dann nur die Fehler lernen, nochmals testen und zu einer festen Zeit aufhören. Eine kurze Abfrage am Morgen bringt mehr als eine zusätzliche Stunde in der Nacht.",
    category: "exam-preparation",
  },
  {
    question: "Was soll ich am Morgen vor dem Vokabeltest noch machen?",
    answer:
      "Einen kurzen Test, und zwar nur über die Wörter, die am Abend am längsten gedauert haben. Neue Wörter lernst du am Morgen nicht mehr. Ein paar Minuten reichen: Schreib die schwierigsten Wörter in der Testrichtung aus dem Kopf und schau dir die Fehler nochmals an. Wenn du die Liste in Vocafy hast, zeigt dir der Filter «Neg» in der Wortliste genau die Wörter, die du zuletzt falsch hattest.",
    category: "exam-preparation",
  },

  // /blog/vokabeln-schneller-lernen
  {
    question: "Wie lernt man am schnellsten Vokabeln für einen Test?",
    answer: `Mit Abfragen statt Lesen, in kleinen Runden und mit sofortigem Korrigieren. Schreib jedes Wort aus dem Kopf, bevor du die Lösung siehst, und schreib jeden Fehler gleich richtig hin. Lern ${round} Wörter aufs Mal statt die ganze Liste und nimm nur die Fehler in die nächste Runde mit. So geht deine Zeit in die Wörter, die noch fehlen, und nicht in die, die du schon kannst. Am meisten bleibt hängen, wenn du dieselbe Zeit auf zwei, drei Tage verteilst.`,
    category: "vocabulary-learning",
  },
  {
    question: "Bringt es etwas, Vokabeln fünfmal abzuschreiben, um sie zu lernen?",
    answer:
      "Wenig, solange die Lösung dabei offen vor dir liegt. Beim Abschreiben überträgst du Buchstaben, ohne das Wort aus dem Gedächtnis zu holen, und genau dieses Hervorholen macht ein Wort fest. Einmal abschreiben ist gut, um die Liste anzulegen und jedes Wort bewusst anzusehen. Danach deckst du die Lösung ab und schreibst aus dem Kopf. Einen Fehler schreibst du dann einmal bewusst richtig hin, statt fünfmal ohne Nachdenken.",
    category: "study-techniques",
  },
  {
    question: "Ist es besser, jeden Tag ein bisschen Vokabeln zu lernen?",
    answer:
      "Ja. Dieselbe Lernzeit auf mehrere Tage verteilt hält länger als eine lange Einheit am Stück. Das gehört zu den am besten belegten Ergebnissen der Lernforschung. Zwischen den Tagen vergisst du ein wenig, und das Abfragen am nächsten Tag holt das Wort zurück und macht es fester. Ein paar Runden am Tag reichen. Wichtig ist, dass du die Wörter vom Vortag kurz abfragst, bevor neue dazukommen.",
    category: "study-techniques",
  },

  // /blog/lernmethoden-vokabeln
  {
    question: "Welche Methode ist am besten, um Vokabeln zu lernen?",
    answer:
      "Abfragen, verteilt auf mehrere Tage. Eine grosse Übersichtsarbeit über Lerntechniken hat genau diese zwei als die wirksamsten eingestuft: sich selbst testen und das Lernen auf mehrere Zeitpunkte verteilen. Für Vokabeln heisst das: Wort aus dem Kopf schreiben, erst dann die Lösung ansehen, Fehler sofort richtig hinschreiben und die Liste an mehreren Tagen wiederholen. Eselsbrücken und Beispielsätze helfen bei einzelnen schwierigen Wörtern, ersetzen das Abfragen aber nicht.",
    category: "study-techniques",
  },
  {
    question: "Bringt Markieren oder mehrmaliges Lesen etwas beim Vokabeln lernen?",
    answer:
      "Wenig. In derselben Übersichtsarbeit über Lerntechniken schnitten Markieren und wiederholtes Lesen schwach ab. Nach dem dritten Durchlesen kommen dir die Wörter bekannt vor, aber im Test musst du sie selbst hervorholen und richtig schreiben, und genau das übt Lesen nicht. Markieren kann helfen, die schwierigen Wörter zu finden. Gelernt werden sie danach durch Abfragen.",
    category: "study-techniques",
  },
  {
    question: "Muss ich Vokabeln so lernen, wie es zu meinem Lerntyp passt?",
    answer:
      "Nein, dafür gibt es keine guten Belege. Forschende haben die Idee geprüft, dass man besser lernt, wenn der Stoff zum eigenen Lerntyp passt, etwa visuell oder auditiv, und keinen überzeugenden Nachweis gefunden. Für Vokabeln wirkt bei allen dasselbe: abfragen, Fehler korrigieren, auf mehrere Tage verteilen. Laut sprechen, Bilder oder Bewegung dürfen dazukommen, wenn sie dir helfen dranzubleiben. Das schriftliche Abfragen ersetzen sie nicht.",
    category: "study-techniques",
  },

  // /blog/neue-woerter-merken
  {
    question: "Wie lernt man Vokabeln so, dass man sie nicht vergisst?",
    answer:
      "Indem du sie mehrmals aus dem Kopf holst, mit Tagen Abstand dazwischen. Vergessen lässt sich nicht verhindern, aber jede Wiederholung bremst es: Nach jedem erfolgreichen Abrufen vergisst du das Wort langsamer. Frag die Liste am Tag nach dem Lernen ab, dann ein paar Tage später und nochmals nach einer Woche. Verknüpf schwierige Wörter mit etwas Bekanntem und benutz sie in eigenen Sätzen. Was du nur am Abend vor dem Test gelernt hast, ist eine Woche später meist weg.",
    category: "vocabulary-learning",
  },
  {
    question: "Warum vergesse ich Vokabeln nach dem Test so schnell wieder?",
    answer:
      "Weil sie meist kurz vor dem Test in einem Zug gelernt wurden. Pauken am Stück reicht, um die Wörter am nächsten Tag zu wissen, aber es hält nicht lange. Wörter, die du an mehreren Tagen mit Abstand wiederholt hast, bleiben deutlich länger. Wenn du die Wörter später noch brauchst, etwa für eine Semesterprüfung, frag die Liste eine Woche nach dem Test nochmals ab. Das dauert ein paar Minuten und spart dir später das Neulernen.",
    category: "vocabulary-learning",
  },
  {
    question: "Hilft es beim Merken, Vokabeln laut auszusprechen?",
    answer:
      "Ja, ein wenig. In Versuchen blieben Wörter, die laut gelesen wurden, besser im Gedächtnis als Wörter, die nur still gelesen wurden. Dazu lernst du gleich die Aussprache. Sprich das Wort also halblaut, während du es tippst oder schreibst. Für den Test zählt aber vor allem, dass du es richtig schreiben kannst. Laut sprechen ergänzt das schriftliche Abfragen, es ersetzt es nicht.",
    category: "vocabulary-learning",
  },

  // /blog/vokabeln-pruefung-vorbereiten
  {
    question: "Wie lerne ich viele Vokabeln für eine grosse Prüfung?",
    answer:
      "Mit einem Plan, der vom Prüfungstag rückwärts rechnet. Sammle alle Wörter, teil sie in mehrere kleinere Listen und lern jeden Tag eine davon. An den Tagen danach fragst du die Listen vom Vortag ab. Etwa eine Woche vor der Prüfung machst du einen Test über jede Liste und lernst danach nur noch die Fehler. Am Abend vorher reicht ein kurzer Test über die Wörter, die zuletzt noch falsch waren. So siehst du jeden Tag, wo du stehst.",
    category: "exam-preparation",
  },
  {
    question: "Wie früh sollte ich mit den Vokabeln für die Prüfung anfangen?",
    answer:
      "So früh, dass du jede Liste mindestens zweimal an verschiedenen Tagen abfragen kannst, bevor die Prüfung kommt. Für eine Semesterprüfung mit mehreren Listen heisst das eher Wochen als Tage. Die Forschung zum verteilten Lernen zeigt: Je länger du etwas behalten willst, desto grösser dürfen die Abstände zwischen den Wiederholungen sein. Fängst du spät an, kürz die Abstände, aber lass sie nicht ganz weg. Ein Tag Abstand ist besser als keiner.",
    category: "exam-preparation",
  },

  // /blog/falsche-freunde-englisch-deutsch
  {
    question: "Was sind die häufigsten falschen Freunde zwischen Englisch und Deutsch?",
    answer:
      "Zu den bekanntesten gehören become (werden, nicht bekommen), gift (Geschenk, nicht Gift), chef (Koch, nicht Chef), handy (praktisch, nicht Handy), eventually (schliesslich, nicht eventuell) und also (auch, nicht also). Gefährlich sind sie, weil du glaubst, sie schon zu kennen, und sie darum nicht nachprüfst. Im Artikel oben stehen 20 solche Paare, jeweils mit Beispielsatz und mit dem, was das deutsche Wort auf Englisch heisst.",
    category: "english",
  },
  {
    question: "Wie lernt man falsche Freunde, damit man sie im Test nicht verwechselt?",
    answer:
      "Als eigene Liste und in beide Richtungen. Leg die englischen Wörter mit ihrer richtigen Übersetzung an und nimm die deutschen Doppelgänger als eigene Einträge dazu, zum Beispiel «bekommen: get» und «Gift: poison». Frag die Liste schriftlich ab, zum Schluss in der Richtung, in der dein Test fragt. Wer nur «become: werden» lernt, schreibt bei «ich bekomme» trotzdem schnell «I become». Erst die Gegenrichtung ersetzt die falsche Gewohnheit.",
    category: "english",
  },

  // /blog/wie-viele-vokabeln-pro-tag
  {
    question: "Wie viele Vokabeln kann man in einer Stunde lernen?",
    answer: `Eine feste Zahl gibt es nicht, und eine Stunde am Stück ist ohnehin nicht die beste Einteilung. Wie viele Wörter nach einer Stunde sitzen, hängt davon ab, wie schwer sie sind und wie viele du schon halb kennst. Zähl lieber in Runden: Eine Runde in Vocafy hat ${round} Wörter, und nach jeder Runde siehst du, was noch fehlt. Teil die Stunde besser auf zwei, drei Tage auf. Dann sitzen am Ende mehr Wörter, als wenn du alles am Stück lernst.`,
    category: "vocabulary-learning",
  },
  {
    question: "Wie teile ich eine lange Vokabelliste bis zum Test auf?",
    answer: `Teil die Wörter auf die Tage bis zum Test auf und lass den letzten Tag für die Wiederholung frei. Ein Beispiel: ${6 * round} Wörter sind 6 Runden zu ${round} Wörtern. Hast du vier Tage, lernst du an drei Tagen je zwei neue Runden, fragst jeweils die Wörter vom Vortag ab und machst am vierten Tag einen Test über alles. Auf vocafy.ch/start rechnet Vocafy das für deine Liste aus, wenn du die Anzahl Wörter und das Datum deines Tests angibst.`,
    category: "exam-preparation",
  },

  // /blog/franzoesisch-vokabeln-lernen
  {
    question: "Wie lerne ich am besten Französisch Vokabeln für die Schule?",
    answer:
      "Lern jedes Nomen mit Artikel, jedes Wort mit seinen Akzenten und jedes Verb mit den Formen, die im Test gefragt werden. Schreib die Wörter genau so in deine Liste, wie sie im Buch stehen, und frag dich schriftlich ab, zum Schluss von Deutsch nach Französisch. Wörter, die gleich klingen, aber anders geschrieben werden, wie vert, verre und vers, lernst du am besten mit einem kurzen Beispiel. Und verteil das Lernen auf mehrere Tage.",
    category: "french",
  },
  {
    question: "Muss ich bei Französisch Vokabeln den Artikel immer mitlernen?",
    answer:
      "Ja. Ob ein Nomen männlich oder weiblich ist, lässt sich selten erraten, und es stimmt oft nicht mit dem Deutschen überein: la voiture ist weiblich, das Auto sächlich; le soleil ist männlich, die Sonne weiblich. Das Geschlecht brauchst du in fast jedem Satz, beim Adjektiv und beim Pronomen. Schreib darum la voiture in die Liste, nicht voiture. Bei Wörtern mit l' nimmst du un oder une dazu: une école, un hôtel.",
    category: "french",
  },
  {
    question: "Zählen fehlende Akzente im Französisch-Vokabeltest als Fehler?",
    answer:
      "Das entscheidet deine Lehrperson, frag also nach. Oft gilt der Akzent als Teil des Wortes, und das hat einen Grund: ou heisst oder, où heisst wo; a ist eine Form von avoir, à heisst nach oder zu. Lern die Akzente darum von Anfang an mit, dann bist du auf der sicheren Seite. In Vocafy zählen Akzente immer: Tippst du ecole statt école, ist die Antwort falsch, und du tippst das Wort mit Akzent nach.",
    category: "french",
  },
  {
    question: "Wie tippe ich französische Akzente auf der Schweizer Tastatur?",
    answer:
      "Auf der Schweizer Tastatur liegen é, à und è mit der Umschalttaste auf den Tasten ö, ä und ü. Das ç tippst du mit der Umschalttaste und der 4. Für ê, â oder î drückst du zuerst die Taste ^ und danach den Buchstaben. Für ù drückst du dieselbe Taste zusammen mit der Umschalttaste und danach das u. Am Handy hältst du den Buchstaben gedrückt, bis die Auswahl mit den Akzenten erscheint.",
    category: "french",
  },

]

/** Return the FAQs that belong to one or more categories, preserving order. */
export function faqsByCategory(...categories: FaqCategory[]): Faq[] {
  return faqs.filter((faq) => categories.includes(faq.category))
}

/**
 * Return the FAQs with exactly these questions, in the order given. A question that is not in the list
 * stops the build, so a renamed question can never leave a page (or its FAQPage schema) half empty.
 */
export function faqsByQuestion(...questions: string[]): Faq[] {
  return questions.map((question) => {
    const found = faqs.find((faq) => faq.question === question)
    if (!found) throw new Error(`lib/faqs.ts has no question "${question}"`)
    return found
  })
}
