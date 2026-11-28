/**
 * Price sentences built from lib/billing.ts, so that every page says the same thing.
 * Swiss notation: CHF 2.90, CHF 24.–
 */
import { billing, canBuy } from "./billing"

const { core, pro } = billing.plans

/** Currency and amount stay on one line (non-breaking space). */
export const chf = (label: string): string => `${billing.currency}\u00a0${label}`

export const price = {
  trialDays: billing.trialDays,
  coreMonthly: chf(core.monthly.label),
  coreYearly: chf(core.yearly.label),
  coreYearlyPerMonth: chf(core.yearly.perMonthLabel),
  proMonthly: chf(pro.monthly.label),
} as const

/** The one line with the terms, used under the main action. */
export const termsLine = `${billing.trialDays} Tage, ohne Zahlungsdaten, danach ab ${price.coreMonthly} im Monat.`

/** True when a plan can be bought on the site right now. */
export const buyable = {
  coreMonthly: canBuy(core.monthly.link),
  coreYearly: canBuy(core.yearly.link),
  portal: canBuy(billing.portalUrl),
} as const

/** What exists in the app today. The test period and Core both include all of it. */
export const todayFeatures = [
  "Eigene Wortlisten: anlegen, als Text importieren, bearbeiten, zusammenlegen, drucken, teilen",
  "Lernen in Runden von 8 Wörtern, falsch getippte Wörter tippst du nochmal richtig",
  "«Despite Correct»: ein Tippfehler, der keiner war, zählt nicht als Fehler",
  "Fortschritt pro Wort",
  "Test und Zuordnen (in der App: Test und Match)",
] as const

/** What is planned for Pro. None of it exists yet. */
export const proPlans = [
  "Eine Buchseite fotografieren, daraus wird eine Wortliste",
  "Zu jedem Wort eine Merkhilfe und ein Beispielsatz",
  "Die Aussprache anhören",
  "Ein Lernplan auf das Datum deines Tests",
] as const
