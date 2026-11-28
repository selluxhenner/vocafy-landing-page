import { billing } from "@/lib/billing"
import { price } from "@/lib/prices"

const Yes = () => (
  <span className="yes">
    <span aria-hidden="true">✓</span>
    <span className="sr-only">ja</span>
  </span>
)

const No = () => (
  <span className="no">
    <span aria-hidden="true">–</span>
    <span className="sr-only">nein</span>
  </span>
)

const Planned = () => <span className="planned">geplant</span>

/** A price in a cell. On a narrow phone the currency stands above the amount (see .prices .cur). */
const Price = ({ label }: { label: string }) => (
  <span className="price">
    <span className="cur">{billing.currency}</span> {label}
  </span>
)

/** What exists in the app today: the same in the test period, in Core and in Pro. */
const today = ["Eigene Wortlisten", "Lernen mit Nachtippen", "Test und Zuordnen", "Fortschritt pro Wort"]

/** What is planned for Pro and not built yet. */
const planned = ["Foto wird zur Liste", "Merkhilfe, Beispielsatz", "Aussprache anhören", "Lernplan zum Test"]

/**
 * Test, Core and Pro side by side. A comparison, so it is a table.
 * `full` adds the rows about payment details and duration (pricing page).
 */
export function PriceTable({ full = false }: { full?: boolean }) {
  const { core, pro } = billing.plans
  return (
    <table className="prices">
      <caption className="sr-only">Vergleich: Test, Core und Pro</caption>
      <thead>
        <tr>
          <td />
          <th scope="col">Test</th>
          <th scope="col">{core.name}</th>
          <th scope="col">{pro.name}</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Im Monat</th>
          <td>
            <Price label="0.–" />
            <span className="per">{billing.trialDays} Tage</span>
          </td>
          <td>
            <Price label={core.monthly.label} />
          </td>
          <td>
            <Price label={pro.monthly.label} />
            <span className="per">geplant</span>
          </td>
        </tr>
        <tr>
          <th scope="row">Im Jahr</th>
          <td>
            <No />
          </td>
          <td>
            <Price label={core.yearly.label} />
            <span className="per">= {price.coreYearlyPerMonth} im Monat</span>
          </td>
          <td>
            <No />
          </td>
        </tr>
        {full ? (
          <>
            <tr>
              <th scope="row">Zahlungs&shy;daten nötig</th>
              <td>nein</td>
              <td>ja</td>
              <td>
                <No />
              </td>
            </tr>
            <tr>
              <th scope="row">Kaufen</th>
              <td>
                <No />
              </td>
              <td>ja</td>
              <td>noch nicht</td>
            </tr>
          </>
        ) : null}
        {today.map((row) => (
          <tr key={row}>
            <th scope="row">{row}</th>
            <td>
              <Yes />
            </td>
            <td>
              <Yes />
            </td>
            <td>
              <Yes />
            </td>
          </tr>
        ))}
        {planned.map((row) => (
          <tr key={row}>
            <th scope="row">{row}</th>
            <td>
              <No />
            </td>
            <td>
              <No />
            </td>
            <td>
              <Planned />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
