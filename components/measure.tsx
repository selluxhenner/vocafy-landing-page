"use client"

import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { loadPixels } from "@/lib/pixels"
import {
  captureSource,
  flushEngage,
  hasPixels,
  hasStats,
  pageview,
  pixels,
  readConsent,
  resumeEngage,
  track,
  writeConsent,
  type TrackEvent,
} from "@/lib/track"

const ENGAGE_EVERY_MS = 15_000

/** Where on the page something was pressed: the closest data-loc, else the id of the closest section. */
function locOf(el: Element): string {
  return el.closest("[data-loc]")?.getAttribute("data-loc") ?? el.closest("section[id]")?.id ?? ""
}

/**
 * One listener for every press on a link, a button or a question of the FAQ.
 *  - the main action (data-cta) is counted as cta_click with its place;
 *  - elements that send an event of their own (data-own-event) are left alone;
 *  - everything else is a plain click with its visible label. What was typed into a field is never read.
 */
function onDocumentClick(event: MouseEvent): void {
  const target = event.target
  if (!(target instanceof Element)) return
  const el = target.closest("a, button, summary")
  if (!el || el.hasAttribute("data-own-event")) return
  const loc = locOf(el)
  if (el.hasAttribute("data-cta")) {
    track("cta_click", { loc })
    return
  }
  const label = (el.textContent || el.getAttribute("aria-label") || "").replace(/\s+/g, " ").trim().slice(0, 60)
  let href = ""
  if (el instanceof HTMLAnchorElement) {
    try {
      const url = new URL(el.href, window.location.href)
      if (url.protocol === "mailto:") href = "mailto"
      else href = url.host === window.location.host ? url.pathname : url.host
    } catch {
      href = ""
    }
  }
  track("click", { label, href, loc })
}

/**
 * Sits once in the layout.
 *  - Remembers utm_* and f from the landing URL for this browser session.
 *  - With NEXT_PUBLIC_STATS_URL set: page views, time on the page and presses go to the own collector.
 *    Cookieless, so no consent bar because of it.
 *  - With a pixel id set: shows the consent bar until the visitor answers, and loads the pixels after a yes.
 *  With nothing set this component draws nothing, loads nothing and sends nothing.
 */
export function Measure() {
  const pathname = usePathname()
  const [ask, setAsk] = useState(false)

  // Once per full page load
  useEffect(() => {
    captureSource()
    if (hasPixels) {
      const consent = readConsent()
      if (consent === "yes") loadPixels()
      else if (consent === null) setAsk(true)
    }
    if (!hasStats) return

    const onVisibility = () => {
      if (document.visibilityState === "hidden") flushEngage()
      else resumeEngage()
    }
    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible") flushEngage()
    }, ENGAGE_EVERY_MS)
    document.addEventListener("visibilitychange", onVisibility)
    window.addEventListener("pagehide", flushEngage)
    document.addEventListener("click", onDocumentClick, true)
    return () => {
      window.clearInterval(interval)
      document.removeEventListener("visibilitychange", onVisibility)
      window.removeEventListener("pagehide", flushEngage)
      document.removeEventListener("click", onDocumentClick, true)
    }
  }, [])

  // Every route, client-side navigations included
  useEffect(() => {
    pageview(pathname)
  }, [pathname])

  if (!ask) return null

  const names = [pixels.tiktok ? "TikTok" : "", pixels.meta ? "Meta (Instagram)" : ""].filter(Boolean).join(" und ")

  function answer(value: "yes" | "no") {
    writeConsent(value)
    setAsk(false)
    if (value === "yes") loadPixels()
  }

  return (
    <aside className="consent" aria-label="Einwilligung zum Messen" data-loc="consent">
      <div className="wrap consent-in">
        <p>
          Dürfen wir zählen, welche Videos Leute zu Vocafy bringen? Dafür laden wir das Zählpixel von {names}. Ohne
          dein Ja wird es nicht geladen.
        </p>
        <div className="consent-actions">
          <button type="button" onClick={() => answer("no")}>
            Nein
          </button>
          <button type="button" data-yes onClick={() => answer("yes")}>
            Ja
          </button>
        </div>
      </div>
    </aside>
  )
}

/** Counts one event when the page it sits on is opened. */
export function TrackOnOpen({ event }: { event: TrackEvent }) {
  useEffect(() => {
    track(event)
  }, [event])
  return null
}
