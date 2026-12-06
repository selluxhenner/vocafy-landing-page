/**
 * The questions shown on the home page and on the pricing page.
 *
 * They are taken from lib/faqs.ts by their question, so the same question is never answered
 * two different ways on the site. Each pick has a fallback built from lib/billing.ts, used only
 * if the entry is ever renamed or removed there, so the build never breaks on a text change.
 */
import { billing } from "./billing"
import { faqs } from "./faqs"
import { price } from "./prices"

export interface QA {
  question: string
  answer: string
}

function pick(question: string, fallback: string): QA {
  const found = faqs.find((faq) => faq.question === question)
  return { question, answer: found ? found.answer : fallback }
}

const cost = pick(
  "Was kostet Vocafy?",
  `Du kannst Vocafy ${billing.trialDays} Tage kostenlos testen, ohne Zahlungsdaten anzugeben. Danach kostet Core ${price.coreMonthly} im Monat oder ${price.coreYearly} im Jahr, das sind ${price.coreYearlyPerMonth} im Monat. Pro ist in Arbeit und kann noch nicht gekauft werden.`,
)

const cancel = pick(
  "Wie kündige ich mein Vocafy-Abo?",
  "Du kannst Core jederzeit kündigen. Wie das geht, steht auf vocafy.ch/preise unter «So kündigst du».",
)

const devices = pick(
  "Gibt es Vocafy als App?",
  "Nicht im App Store und nicht bei Google Play. Vocafy läuft im Browser auf Handy, Tablet und Computer. Installieren musst du nichts.",
)

const lists = pick(
  "Wie erstelle oder importiere ich eine Wortliste?",
  "Du legst eigene Wortlisten an: Wörter einzeln eintippen oder eine ganze Liste als Text einfügen. Danach kannst du die Liste bearbeiten, mit anderen zusammenlegen und ausdrucken.",
)

const data = pick(
  "Wo liegen meine Daten?",
  "Auf einem Server von Hetzner in Deutschland. Gespeichert werden dein Konto, deine Wortlisten und dein Fortschritt pro Wort. Bezahlt wird über Stripe, deine Zahlungsdaten gibst du dort ein.",
)

/** Not in lib/faqs.ts: who is behind Vocafy. */
const maker: QA = {
  question: "Wer steckt hinter Vocafy?",
  answer:
    "Kevin Schmid aus der Schweiz. Er hat Vocafy 2023 als Schüler gebaut, weil er falsch getippte Wörter nochmal tippen wollte, bis sie sitzen. Wie es dazu kam, steht auf der Seite Geschichte. Seine Adresse steht im Impressum.",
}

/** The long question the home page answers: which app to learn vocabulary with (topic "Vokabeltrainer"). */
const whichApp = pick(
  "Welche App ist gut zum Vokabeln lernen für die Schule?",
  "Eine, mit der du die Wörter aus deinem Unterricht abfragst und selbst schreibst, statt sie nur anzuschauen. Vocafy ist dafür gebaut: Du tippst jede Antwort und tippst Fehler richtig nach.",
)

/** Home: which app, cost, cancelling, devices, lists from the school book, data, who is behind it. */
export const homeFaqs: QA[] = [whichApp, cost, cancel, devices, lists, data, maker]

export const pricingFaqs: QA[] = [
  cost,
  pick(
    "Was passiert nach den 14 Tagen Test?",
    `Die Testphase dauert ${billing.trialDays} Tage und beginnt, wenn du sie auf vocafy.ch startest. Du gibst keine Zahlungsdaten an, darum verlängert sich nichts von selbst und es wird nichts abgebucht.`,
  ),
  cancel,
  pick(
    "Kann ich mit TWINT bezahlen?",
    "Die Zahlung läuft über Stripe. Welche Zahlungsarten es gibt, siehst du auf der Zahlungsseite, bevor du etwas eingibst.",
  ),
  pick(
    "Brauche ich als Jugendliche oder Jugendlicher die Erlaubnis meiner Eltern?",
    "Für ein Abo ja: Wenn du unter 18 bist, brauchst du das Einverständnis deiner Eltern. Zeig ihnen vocafy.ch/eltern.",
  ),
  pick(
    "Für wen ist Vocafy Pro?",
    `Pro ist in Arbeit und kann noch nicht gekauft werden. Geplant ist ein Preis von ${price.proMonthly} im Monat.`,
  ),
  pick(
    "In welcher Sprache ist Vocafy?",
    "Die Oberfläche der App ist auf Englisch. Die Website vocafy.ch ist auf Deutsch. Deine Wortlisten schreibst du selbst, in jeder Sprache.",
  ),
  devices,
]
