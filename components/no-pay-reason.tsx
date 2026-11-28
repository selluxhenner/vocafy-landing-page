"use client"

import { useEffect, useState } from "react"
import { hexClass } from "@/components/hex"
import { track } from "@/lib/track"
import { readTrialStart, trialState } from "@/lib/trial"

/** The five answers. `key` is what the collector receives as d.reason. */
const reasons = [
  { key: "zu-teuer", label: "Zu teuer" },
  { key: "eltern-fragen", label: "Ich muss zuerst meine Eltern fragen" },
  { key: "laenger-testen", label: "Ich will länger testen" },
  { key: "brauche-es-nicht", label: "Ich brauche es gerade nicht" },
  { key: "anderes", label: "Etwas anderes" },
] as const

/**
 * One question for people whose test is over and who have not bought: «Was hält dich ab?»
 * Shown on the pricing page only when the cookie vy_trial says the test days are past.
 * One press sends the answer and the line becomes «Danke.» There is no text field.
 */
export function NoPayReason() {
  const [show, setShow] = useState(false)
  const [answered, setAnswered] = useState(false)

  useEffect(() => {
    const start = readTrialStart()
    if (start && trialState(start).over) setShow(true)
  }, [])

  if (!show) return null

  if (answered) {
    return (
      <p className="reasons" role="status" data-reasons="done">
        Danke.
      </p>
    )
  }

  return (
    <fieldset className="reasons" data-loc="no-pay-reason" data-reasons="ask">
      <legend>Was hält dich ab?</legend>
      {reasons.map((reason) => (
        <button
          key={reason.key}
          type="button"
          className={hexClass("s", true)}
          data-own-event=""
          onClick={() => {
            track("no_pay_reason", { reason: reason.key })
            setAnswered(true)
          }}
        >
          <span>{reason.label}</span>
        </button>
      ))}
    </fieldset>
  )
}
