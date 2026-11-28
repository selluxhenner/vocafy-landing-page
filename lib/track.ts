/**
 * Measuring. The site talks to Vocafy's own collector; there is no third-party counting script.
 *
 *   NEXT_PUBLIC_STATS_URL   address of the collector, e.g. https://stats.vocafy.ch. Empty: nothing is sent.
 *
 * The collector is cookieless. This file stores nothing for it: no cookie, no localStorage. The only
 * thing reused is where the visitor came from (utm_* and the reel format `f` of the landing URL),
 * which stays in sessionStorage so it can travel on to the app and to Stripe. That is why no consent
 * bar belongs to this part. (The TikTok and Meta pixels are a different matter: lib/pixels.ts, only
 * with an id set and only after a yes in the consent bar.)
 *
 * Every hit is one request: POST {STATS_URL}/e, JSON in a text/plain body, sent with sendBeacon
 * (fetch keepalive as fallback). Fire and forget: it never blocks a navigation and never throws.
 *
 *   t = "pageview"   every route, client-side navigations included
 *   t = "engage"     ms the page was visible since the last engage hit (at most 30 minutes a page)
 *   t = "event"      a named event, see TrackEvent
 *
 * Named events:
 *   demo_start                    first keystroke in the typing demo
 *   demo_wrong     { word }       a wrong answer in the demo
 *   demo_done                     all three words through
 *   cta_click      { loc }        the main action «Kostenlos testen», wherever it stands
 *   start_step     { step, value }  a step of /start (the date step sends only "set" or "unknown")
 *   start_result   { rounds, perDay }
 *   trial_start                   the visitor leaves for the app sign-up
 *   checkout_click { plan, ref }  a buy button; plan is "core-monthly" or "core-yearly"
 *   pro_interest, parents_open, portal_click
 *   no_pay_reason  { reason }     the one question after the test is over
 *   click          { label, href, loc }  every other press on a link or button (components/measure.tsx)
 *
 * Nothing a visitor types into a field is ever sent.
 */

export type TrackEvent =
  | "demo_start"
  | "demo_wrong"
  | "demo_done"
  | "cta_click"
  | "start_step"
  | "start_result"
  | "trial_start"
  | "checkout_click"
  | "pro_interest"
  | "parents_open"
  | "portal_click"
  | "no_pay_reason"
  | "click"

export type TrackProps = Record<string, string | number>

export const statsUrl = (process.env.NEXT_PUBLIC_STATS_URL ?? "").replace(/\/+$/, "")
export const hasStats = statsUrl !== ""

export const pixels = {
  tiktok: process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID ?? "",
  meta: process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "",
} as const

export const hasPixels = pixels.tiktok !== "" || pixels.meta !== ""

const CONSENT_KEY = "vy_consent"
const SOURCE_KEY = "vy_source"
const MAX_ENGAGE_MS = 30 * 60 * 1000

declare global {
  interface Window {
    ttq?: { track: (event: string, props?: TrackProps) => void }
    fbq?: (...args: unknown[]) => void
  }
}

/* ───────── Where the visitor came from ───────── */

/** utm_source, utm_medium, utm_campaign, utm_content, utm_term, and f (reel format). */
function isSourceParam(key: string): boolean {
  return key === "f" || key.startsWith("utm_")
}

/** Reads utm_* and f from the current URL and keeps them for this browser session. Later values win. */
export function captureSource(): void {
  try {
    const found: Record<string, string> = {}
    new URLSearchParams(window.location.search).forEach((value, key) => {
      if (isSourceParam(key) && value !== "") found[key] = value.slice(0, 120)
    })
    if (Object.keys(found).length === 0) return
    window.sessionStorage.setItem(SOURCE_KEY, JSON.stringify({ ...readSource(), ...found }))
  } catch {
    // No storage: links simply leave without the parameters.
  }
}

export function readSource(): Record<string, string> {
  try {
    const raw = window.sessionStorage.getItem(SOURCE_KEY)
    if (!raw) return {}
    const parsed: unknown = JSON.parse(raw)
    if (typeof parsed !== "object" || parsed === null) return {}
    const out: Record<string, string> = {}
    for (const [key, value] of Object.entries(parsed)) {
      if (isSourceParam(key) && typeof value === "string") out[key] = value
    }
    return out
  } catch {
    return {}
  }
}

/** The source as the collector wants it: utm_* without the prefix, plus f. */
function sourceForHit(): Record<string, string> {
  const out: Record<string, string> = {}
  for (const [key, value] of Object.entries(readSource())) {
    out[key === "f" ? "f" : key.slice(4)] = value
  }
  return out
}

/** First touch for the test cookie: the source and the reel format, or empty strings. */
export function firstTouch(): { src: string; f: string } {
  const source = typeof window === "undefined" ? {} : readSource()
  return { src: source.utm_source ?? "", f: source.f ?? "" }
}

/** Appends the stored source parameters (and any extra ones) to an outgoing link. Parameters the link already has are kept. */
export function withSource(href: string, extra: Record<string, string> = {}): string {
  if (typeof window === "undefined" || !/^https?:\/\//.test(href)) return href
  const params = { ...readSource(), ...extra }
  if (Object.keys(params).length === 0) return href
  try {
    const url = new URL(href)
    for (const [key, value] of Object.entries(params)) {
      if (!url.searchParams.has(key)) url.searchParams.set(key, value)
    }
    return url.toString()
  } catch {
    return href
  }
}

/** A random 16-digit hex id. Made in memory, stored nowhere. */
export function randomId(): string {
  try {
    const bytes = new Uint8Array(8)
    window.crypto.getRandomValues(bytes)
    return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("")
  } catch {
    return Array.from({ length: 16 }, () => Math.floor(Math.random() * 16).toString(16)).join("")
  }
}

/* ───────── Sending ───────── */

let pageLoadId = ""
let referrerSent = false

interface Hit {
  t: "pageview" | "engage" | "event"
  n?: string
  d?: TrackProps
  ms?: number
  /** Path the hit belongs to; the current one if left out. */
  p?: string
}

function send(hit: Hit): void {
  if (!hasStats || typeof window === "undefined") return
  try {
    if (pageLoadId === "") pageLoadId = randomId()
    const body: Record<string, unknown> = { v: 1, t: hit.t }
    if (hit.n) body.n = hit.n
    body.p = hit.p ?? window.location.pathname
    const q = sourceForHit()
    if (Object.keys(q).length > 0) body.q = q
    if (hit.t === "pageview" && !referrerSent) {
      referrerSent = true
      const referrer = document.referrer
      if (referrer !== "") {
        try {
          if (new URL(referrer).host !== window.location.host) body.r = referrer
        } catch {
          // Not a URL: leave it out.
        }
      }
    }
    if (hit.d && Object.keys(hit.d).length > 0) body.d = hit.d
    if (hit.ms !== undefined) body.ms = hit.ms
    body.w = window.innerWidth
    body.h = window.innerHeight
    body.pl = pageLoadId

    const url = `${statsUrl}/e`
    const json = JSON.stringify(body)
    if (typeof navigator.sendBeacon === "function") {
      if (navigator.sendBeacon(url, new Blob([json], { type: "text/plain" }))) return
    }
    void fetch(url, {
      method: "POST",
      body: json,
      keepalive: true,
      mode: "no-cors",
      headers: { "content-type": "text/plain" },
    }).catch(() => undefined)
  } catch {
    // Measuring must never break the page.
  }
}

/* ───────── Time on the page ───────── */

let engagePath = ""
let visibleSince = 0
let engageSent = 0

function now(): number {
  return typeof performance !== "undefined" ? performance.now() : Date.now()
}

/** Sends the visible time since the last engage hit for the page that is (or was) open. */
export function flushEngage(): void {
  if (!hasStats || engagePath === "" || visibleSince === 0) return
  const elapsed = Math.round(now() - visibleSince)
  visibleSince = document.visibilityState === "visible" ? now() : 0
  const ms = Math.min(elapsed, MAX_ENGAGE_MS - engageSent)
  if (ms <= 0) return
  engageSent += ms
  send({ t: "engage", ms, p: engagePath })
}

/** The tab became visible again: the clock runs from now. */
export function resumeEngage(): void {
  if (engagePath !== "" && visibleSince === 0) visibleSince = now()
}

/** A page was opened (first load or client-side navigation): close the old page's time, count the new view. */
export function pageview(path: string): void {
  if (!hasStats || typeof window === "undefined") return
  flushEngage()
  engagePath = path
  engageSent = 0
  visibleSince = document.visibilityState === "visible" ? now() : 0
  send({ t: "pageview", p: path })
}

/* ───────── Named events ───────── */

/** "yes", "no", or null while the visitor has not answered the consent bar (pixels only). */
export function readConsent(): "yes" | "no" | null {
  try {
    const value = window.localStorage.getItem(CONSENT_KEY)
    return value === "yes" || value === "no" ? value : null
  } catch {
    return null
  }
}

export function writeConsent(value: "yes" | "no"): void {
  try {
    window.localStorage.setItem(CONSENT_KEY, value)
  } catch {
    // Storage is blocked: treated as "not answered".
  }
}

export function track(event: TrackEvent, props?: TrackProps): void {
  if (typeof window === "undefined") return
  send({ t: "event", n: event, d: props })
  // The pixels get the named steps of the funnel, never the plain clicks, and only after a yes.
  if (hasPixels && event !== "click" && readConsent() === "yes") {
    try {
      if (pixels.tiktok && window.ttq) window.ttq.track(event, props)
      if (pixels.meta && window.fbq) window.fbq("trackCustom", event, props ?? {})
    } catch {
      // A broken pixel must not break the page.
    }
  }
}
