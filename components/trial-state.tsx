"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { OutLink } from "@/components/out-link"
import { HexLink, hexClass } from "@/components/hex"
import { APP_ACTION, MAIN_ACTION, appHomeUrl } from "@/lib/links"
import { routes } from "@/lib/site"
import { readTrialStart, trialState, type TrialState as State } from "@/lib/trial"

/**
 * The right end of the header. Without a started test: the main action.
 * Once the cookie vy_trial exists: "Tag 3 von 14" and the way to the app; after the last day
 * a reminder with the way to the prices. It reminds, it does not lock anything.
 */
export function TrialState() {
  const [state, setState] = useState<State | null>(null)

  const pathname = usePathname()

  useEffect(() => {
    const start = readTrialStart()
    if (!start) return
    const next = trialState(start)
    setState(next)
    // Lets the stylesheet make room in the narrow header (see .top-nav in globals.css).
    document.documentElement.dataset.trial = next.over ? "over" : "running"
  }, [])

  if (!state) {
    // On the start flow itself the main action would only lead to the page you are on.
    if (pathname === routes.start) return null
    return (
      <HexLink href={routes.start} size="s" cta>
        {MAIN_ACTION}
      </HexLink>
    )
  }

  if (state.over) {
    return (
      <p className="trial" data-trial="over">
        <span>
          Dein Test <span className="nowrap">ist vorbei</span>
        </span>
        <Link href={routes.pricing}>Zu den Preisen</Link>
      </p>
    )
  }

  return (
    <p className="trial" data-trial="running">
      <span className="num nowrap">
        Tag {state.day} von {state.total}
      </span>
      <OutLink href={appHomeUrl} className={hexClass("s")} hex>
        {APP_ACTION}
      </OutLink>
    </p>
  )
}
