"use client"

import { useEffect, useState, type ReactNode } from "react"
import { track, withSource, type TrackEvent, type TrackProps } from "@/lib/track"

interface OutLinkProps {
  href: string
  children: ReactNode
  className?: string
  /** Event to count when the link is pressed. */
  event?: TrackEvent
  eventProps?: TrackProps
  /** Wrap the label in a span, as the hexagon button styles expect. */
  hex?: boolean
}

/**
 * A link that leaves the site (to the app or to Stripe). It carries the utm_* and f parameters
 * the visitor arrived with. The plain address is in the HTML; the parameters are added in the browser.
 */
export function OutLink({ href, children, className, event, eventProps, hex = false }: OutLinkProps) {
  const [target, setTarget] = useState(href)

  useEffect(() => {
    setTarget(withSource(href))
  }, [href])

  return (
    <a
      href={target}
      className={className}
      data-own-event={event ? "" : undefined}
      onClick={(e) => {
        // Read again at the moment of the click: the parameters may have arrived after this link was drawn.
        e.currentTarget.href = withSource(href)
        if (event) track(event, eventProps)
      }}
    >
      {hex ? <span>{children}</span> : children}
    </a>
  )
}
