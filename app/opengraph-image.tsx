import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"
import { billing } from "@/lib/billing"
import { price } from "@/lib/prices"
import { site } from "@/lib/site"

export const alt = site.ogImageAlt
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"
// Drawn once at build time: the site is a static export.
export const dynamic = "force-static"

/**
 * Share image, 1200 x 630, in the look of the site and of the Instagram profile:
 * the app's ground, the gradient hexagon with the V cut out, the one sentence, Quicksand.
 */
export default async function OpengraphImage() {
  const font = await readFile(join(process.cwd(), "app/_fonts/Quicksand-Bold.ttf"))

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 80px",
          background: "#0c0f15",
          color: "#e7e7e7",
          fontFamily: "Quicksand",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 640 }}>
          <div style={{ display: "flex", fontSize: 76, lineHeight: 1.06, letterSpacing: "-0.02em" }}>
            Falsch getippt? Dann tippst du es nochmal richtig.
          </div>
          <div style={{ display: "flex", marginTop: 36, fontSize: 30, lineHeight: 1.3, color: "#00ffc2" }}>
            {`Vocafy: ${billing.trialDays} Tage kostenlos testen, danach ab ${price.coreMonthly} im Monat`}
          </div>
        </div>

        {/* The mark: app hexagon (90 x 80) in the gradient of --colorMain, V in the ground colour */}
        <svg width="396" height="352" viewBox="0 0 90 80">
          <defs>
            <linearGradient id="g" x1="0.38" y1="0" x2="0.62" y2="1">
              <stop offset="0" stopColor="#00ffc2" />
              <stop offset="1" stopColor="#1b7eff" />
            </linearGradient>
          </defs>
          <path d="M20 0 L70 0 L90 40 L70 80 L20 80 L0 40 Z" fill="url(#g)" />
          <path d="M20.85 20.55 L33.7 20.55 L39.41 33.85 L32.95 48.7 Z" fill="#0c0f15" />
          <path d="M57.27 20.55 L69.15 20.55 L50.88 62.97 L39.18 62.97 Z" fill="#0c0f15" />
        </svg>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Quicksand", data: font, weight: 700, style: "normal" }],
    },
  )
}
