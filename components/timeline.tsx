import type { CSSProperties } from "react"
import { timeline } from "@/lib/story"

/** The years of Vocafy to scale: every month is equally tall, so the gaps are the true gaps. */
export function Timeline() {
  const years = Array.from({ length: timeline.months / 12 }, (_, i) => timeline.firstYear + i)
  return (
    <ol className="tl" style={{ "--months": timeline.months } as CSSProperties}>
      {years.map((year, i) => (
        <li key={year} className="tl-year" style={{ "--at": i * 12 } as CSSProperties} aria-hidden="true">
          {year}
        </li>
      ))}
      {timeline.events.map((event) => (
        <li
          key={event.title}
          className="tl-event"
          style={{ "--at": event.at, "--len": event.months ?? 0 } as CSSProperties}
        >
          <b>{event.title}</b>
          <span>{event.when}</span>
        </li>
      ))}
    </ol>
  )
}
