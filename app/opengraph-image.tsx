import { ImageResponse } from "next/og"
import { site } from "@/lib/site"

export const alt = site.ogImageAlt
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

/**
 * Branded 1200×630 OpenGraph image, generated at build/request time so the
 * social preview stays on-brand (dark ink background, cyan VOCAFY wordmark).
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #061018 0%, #07121f 45%, #0a0a12 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        {/* Accent glows (Satori-friendly: solid circles, no filters) */}
        <div
          style={{
            position: "absolute",
            top: -160,
            left: -120,
            width: 520,
            height: 520,
            borderRadius: "9999px",
            background: "rgba(34,211,238,0.16)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -200,
            right: -140,
            width: 560,
            height: 560,
            borderRadius: "9999px",
            background: "rgba(59,130,246,0.14)",
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: 30,
            letterSpacing: "0.25em",
            color: "#67e8f9",
            textTransform: "uppercase",
          }}
        >
          Vocabulary learning platform
        </div>

        <div style={{ display: "flex", fontSize: 132, fontWeight: 800, marginTop: 24, letterSpacing: "-0.03em" }}>
          <span style={{ color: "#22d3ee" }}>VOC</span>
          <span style={{ color: "white" }}>A</span>
          <span style={{ color: "#22d3ee" }}>FY</span>
        </div>

        <div style={{ display: "flex", fontSize: 44, marginTop: 8, maxWidth: 900, color: "#cbd5e1", lineHeight: 1.3 }}>
          Master every word that matters — build word lists, practice and test yourself.
        </div>

        <div style={{ display: "flex", marginTop: 48, fontSize: 28, color: "#94a3b8" }}>
          Free vocabulary trainer for students · vocafy.ch
        </div>
      </div>
    ),
    { ...size },
  )
}
