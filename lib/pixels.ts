/**
 * Loads the TikTok and Meta pixels. Called only after the visitor agreed in the consent bar.
 * Both loaders are the vendors' standard queue stubs, written out so nothing runs before consent.
 * NOT verified against real pixel ids (none were available when this was written).
 */
import { pixels } from "./track"

type Queue = unknown[] & Record<string, unknown>

function addScript(src: string): void {
  const script = document.createElement("script")
  script.async = true
  script.src = src
  document.head.appendChild(script)
}

function loadTikTok(id: string): void {
  const w = window as unknown as Record<string, unknown>
  if (w.ttq) return
  w.TiktokAnalyticsObject = "ttq"
  const ttq = [] as unknown as Queue
  w.ttq = ttq
  const methods = ["page", "track", "identify", "instances", "debug", "on", "off", "once", "ready", "alias", "group", "enableCookie", "disableCookie", "holdConsent", "revokeConsent", "grantConsent"]
  for (const method of methods) {
    ttq[method] = (...args: unknown[]) => {
      ttq.push([method, ...args])
    }
  }
  const url = "https://analytics.tiktok.com/i18n/pixel/events.js"
  ttq._i = { [id]: Object.assign([], { _u: url }) }
  ttq._t = { [id]: Date.now() }
  ttq._o = { [id]: {} }
  addScript(`${url}?sdkid=${encodeURIComponent(id)}&lib=ttq`)
  ;(ttq.page as () => void)()
}

function loadMeta(id: string): void {
  const w = window as unknown as Record<string, unknown>
  if (w.fbq) return
  const queue: unknown[][] = []
  const fbq = Object.assign(
    (...args: unknown[]) => {
      const self = fbq as unknown as { callMethod?: (...a: unknown[]) => void }
      if (self.callMethod) self.callMethod(...args)
      else queue.push(args)
    },
    { queue, loaded: true, version: "2.0" },
  ) as unknown as ((...args: unknown[]) => void) & { push: unknown }
  fbq.push = fbq
  w.fbq = fbq
  if (!w._fbq) w._fbq = fbq
  addScript("https://connect.facebook.net/en_US/fbevents.js")
  fbq("init", id)
  fbq("track", "PageView")
}

let loaded = false

export function loadPixels(): void {
  if (loaded || typeof window === "undefined") return
  loaded = true
  if (pixels.tiktok) loadTikTok(pixels.tiktok)
  if (pixels.meta) loadMeta(pixels.meta)
}
