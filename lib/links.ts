/**
 * Links that leave the marketing site, and the labels of the actions that use them.
 * One label per action on the whole site (see README, "Wording").
 */
import { site } from "./site"

/** The main action. It always leads to the start flow at /start. */
export const MAIN_ACTION = "Kostenlos testen"

/** Opens the app for someone who already started. */
export const APP_ACTION = "Zur App"

/**
 * Entry into the app for a new visitor. The profile page of the live app holds log-in and
 * sign-up and sends the visitor on to `/<redirect>` once signed in (read from the public
 * script profile.js with plain GET requests on 28.11.2026; nothing was submitted).
 * The page opens on its "Login" tab; "Signup" is the second tab. That cannot be changed from here.
 */
export const appEntryUrl = `${site.appUrl}/profile?redirect=wordlists`

/** Where a returning visitor continues. */
export const appHomeUrl = `${site.appUrl}/wordlists`

/**
 * The one address a visitor writes to: the address of the Impressum.
 * (site.organization.email, support@vocafy.ch, is not confirmed as a working mailbox yet.
 * Once it is, change this one line.)
 */
export const contactEmail = "Kev.schmid2006@gmail.com"

/** Optional waiting list for Pro. Empty: the site falls back to an e-mail link. */
export const waitlistUrl = process.env.NEXT_PUBLIC_WAITLIST_URL ?? ""

export function mailto(subject: string, body?: string): string {
  const q = [`subject=${encodeURIComponent(subject)}`]
  if (body) q.push(`body=${encodeURIComponent(body)}`)
  return `mailto:${contactEmail}?${q.join("&")}`
}

/** "I want Pro": the waiting list if one is set, otherwise a prepared e-mail. */
export const proInterestUrl = waitlistUrl.startsWith("https://")
  ? waitlistUrl
  : mailto("Ich will Vocafy Pro", "Hoi Kevin, sag mir Bescheid, sobald es Pro gibt.")

/** Cancelling without the Stripe customer portal: a prepared e-mail. */
export const cancelMailUrl = mailto(
  "Vocafy Abo kündigen",
  "Bitte kündigt mein Vocafy-Abo. Die E-Mail-Adresse, mit der bezahlt wurde: ",
)
