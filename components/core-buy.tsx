"use client"

import { useState } from "react"
import { MainAction, hexClass } from "@/components/hex"
import { billing, canBuy } from "@/lib/billing"
import { price } from "@/lib/prices"
import { randomId, track, withSource } from "@/lib/track"

type Period = "monthly" | "yearly"

/**
 * Core on the pricing page: choose month or year, see the price, buy.
 * A buy button exists only when the Stripe payment link of the chosen period is set
 * (canBuy). Without a link the price stays and the main action stands in its place.
 */
export function CoreBuy() {
  const [period, setPeriod] = useState<Period>("yearly")
  const { core } = billing.plans
  const link = period === "monthly" ? core.monthly.link : core.yearly.link

  return (
    <div className="buy-col" data-plan={period}>
      <h2>{core.name}</h2>
      <fieldset className="choice">
        <legend className="sr-only">Zahlen pro Monat oder pro Jahr</legend>
        <button
          type="button"
          className={hexClass("s", period !== "monthly")}
          aria-pressed={period === "monthly"}
          onClick={() => setPeriod("monthly")}
        >
          <span>Monat</span>
        </button>
        <button
          type="button"
          className={hexClass("s", period !== "yearly")}
          aria-pressed={period === "yearly"}
          onClick={() => setPeriod("yearly")}
        >
          <span>Jahr</span>
        </button>
      </fieldset>

      <p className="buy-price" aria-live="polite">
        {period === "monthly" ? price.coreMonthly : price.coreYearly}{" "}
        <small>{period === "monthly" ? "im Monat" : `im Jahr, das sind ${price.coreYearlyPerMonth} im Monat`}</small>
      </p>

      <p>Alles, was Vocafy heute kann, so lange du willst. Kündigen kannst du jederzeit.</p>

      {canBuy(link) ? (
        <>
          <a
            href={link}
            className={hexClass("l")}
            data-own-event=""
            data-buy={period}
            onClick={(e) => {
              // One random reference per press: the collector matches the payment to this visit with it.
              const ref = randomId()
              track("checkout_click", { plan: period === "monthly" ? "core-monthly" : "core-yearly", ref })
              e.currentTarget.href = withSource(link, { client_reference_id: ref })
            }}
          >
            <span>{core.name} kaufen</span>
          </a>
          <p className="small muted">Bezahlt wird bei Stripe. Du siehst dort den Betrag, bevor du bestätigst.</p>
        </>
      ) : (
        <MainAction size="l" />
      )}
    </div>
  )
}
