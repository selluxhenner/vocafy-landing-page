/**
 * The test period on the marketing site. Pressing the main action at the end of /start
 * stores a first-party cookie, set for .vocafy.ch so that app.vocafy.ch can read it later.
 * Its value is a small JSON object, URL-encoded:
 *
 *   { "start": "2026-11-28", "src": "instagram", "f": "falscher-freund" }
 *
 * start = the day the test began, src = utm_source of the first visit (or ""), f = the reel
 * format (or ""). Nothing else. On the site the cookie only drives a reminder in the header;
 * nothing is locked by it.
 */
import { billing } from "./billing"

export const TRIAL_COOKIE = "vy_trial"

/** Browsers cap cookie lifetimes at about 400 days. */
const MAX_AGE_SECONDS = 400 * 24 * 60 * 60

const DAY_MS = 24 * 60 * 60 * 1000

function pad(n: number): string {
  return String(n).padStart(2, "0")
}

/** Local calendar day as YYYY-MM-DD. */
export function toDayString(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

/** Parses YYYY-MM-DD as a local date at midnight. Returns null for anything else. */
export function parseDay(value: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (!m) return null
  const date = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]))
  return Number.isNaN(date.getTime()) ? null : date
}

/** Whole calendar days from `from` to `to` (0 when both are the same day). */
export function daysBetween(from: Date, to: Date): number {
  const a = Date.UTC(from.getFullYear(), from.getMonth(), from.getDate())
  const b = Date.UTC(to.getFullYear(), to.getMonth(), to.getDate())
  return Math.round((b - a) / DAY_MS)
}

/** The cookie domain: .vocafy.ch on the live site and its subdomains, none anywhere else (localhost, previews). */
export function cookieDomain(hostname: string): string | null {
  return hostname === "vocafy.ch" || hostname.endsWith(".vocafy.ch") ? ".vocafy.ch" : null
}

export function readTrialStart(): Date | null {
  if (typeof document === "undefined") return null
  const row = document.cookie.split("; ").find((c) => c.startsWith(`${TRIAL_COOKIE}=`))
  if (!row) return null
  try {
    const raw = decodeURIComponent(row.slice(TRIAL_COOKIE.length + 1))
    if (!raw.startsWith("{")) return parseDay(raw) // a plain date is read too
    const parsed: unknown = JSON.parse(raw)
    if (typeof parsed !== "object" || parsed === null) return null
    const start = (parsed as { start?: unknown }).start
    return typeof start === "string" ? parseDay(start) : null
  } catch {
    return null
  }
}

/**
 * Stores today as the start of the test period, unless one is stored already:
 * pressing the action a second time must not move the start date.
 */
export function startTrial(touch: { src: string; f: string }, now: Date = new Date()): Date {
  const existing = readTrialStart()
  if (existing) return existing
  const value = JSON.stringify({ start: toDayString(now), src: touch.src.slice(0, 60), f: touch.f.slice(0, 60) })
  const parts = [
    `${TRIAL_COOKIE}=${encodeURIComponent(value)}`,
    "path=/",
    `max-age=${MAX_AGE_SECONDS}`,
    "samesite=lax",
  ]
  const domain = cookieDomain(window.location.hostname)
  if (domain) parts.push(`domain=${domain}`)
  if (window.location.protocol === "https:") parts.push("secure")
  document.cookie = parts.join("; ")
  return parseDay(toDayString(now)) as Date
}

export interface TrialState {
  /** 1 on the day the test started. */
  day: number
  total: number
  over: boolean
}

export function trialState(start: Date, now: Date = new Date()): TrialState {
  const day = Math.max(1, daysBetween(start, now) + 1)
  return { day, total: billing.trialDays, over: day > billing.trialDays }
}
