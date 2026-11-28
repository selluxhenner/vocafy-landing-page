/**
 * Shared FAQ content. Consumed by the FAQ UI section, the landing pages and the
 * FAQPage JSON-LD structured data so rendered questions always match the schema
 * (Google penalises mismatches). Answers are written self-contained (60–120 words)
 * so AI answer engines (ChatGPT, Gemini, Claude, Perplexity) can quote one alone.
 * Prices must match lib/billing.ts; product statements must match the app as it is today.
 */
export type FaqCategory =
  | "vocabulary-learning"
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
    question: "Wie viele neue Wörter sollte ich pro Tag lernen?",
    answer:
      "Weniger, als du denkst, dafür jeden Tag. Lieber eine Runde mit 8 neuen Wörtern am Tag und die Wörter von gestern kurz wiederholen, als am Wochenende eine ganze Liste auf einmal. Neue Wörter brauchen mehrere Wiederholungen an verschiedenen Tagen, bis sie sitzen. Wenn die Wörter von gestern am nächsten Tag weg sind, nimm weniger neue und wiederhole mehr. Wenn sie sitzen, darfst du mehr nehmen. Für einen Test mit fester Liste rechnest du rückwärts: Teil die Liste auf die Tage bis zum Test auf und lass den letzten Tag für die Wiederholung frei.",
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
    question: "Hilft Schlaf beim Vokabeln lernen?",
    answer:
      "Ja. Im Schlaf festigt das Gehirn, was du am Tag gelernt hast. Darum lohnt es sich, am Abend eine kurze Runde zu machen und am Morgen zu prüfen, was noch da ist. Eine Nacht durchzulernen schadet dagegen: Du bist im Test müde, und das Gelernte hat keine Zeit, sich zu setzen. Wenn der Test morgen ist, hör rechtzeitig auf und geh schlafen. Eine kurze Abfrage am Morgen bringt mehr als eine zusätzliche Stunde in der Nacht. Wer an mehreren Tagen lernt, hat mehrere Nächte dazwischen und damit den grössten Vorteil.",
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
    question: "Was mache ich, wenn der Vokabeltest schon morgen ist?",
    answer:
      "Dann zählt ein fester Ablauf. Mach zuerst einen Test über die ganze Liste, damit du weisst, was du schon kannst. Lern danach nur die Fehler, in Runden von 8 Wörtern, und tipp jeden Fehler richtig nach. Mach eine Pause, dann nochmals einen Test über alles. Hör auf, bevor du völlig müde bist, denn Schlaf hilft dem Gedächtnis, das Gelernte festzuhalten. Am Morgen reicht ein kurzer Test über die Wörter, die am Abend am längsten gedauert haben. Ein Abend ersetzt keine drei Tage, aber so holst du das meiste heraus.",
    category: "exam-preparation",
  },
]

/** Return the FAQs that belong to one or more categories, preserving order. */
export function faqsByCategory(...categories: FaqCategory[]): Faq[] {
  return faqs.filter((faq) => categories.includes(faq.category))
}
