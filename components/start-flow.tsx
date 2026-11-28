"use client"

import { useEffect, useRef, useState, type CSSProperties } from "react"
import { hexClass } from "@/components/hex"
import { MAIN_ACTION, appEntryUrl } from "@/lib/links"
import { makePlan, plural } from "@/lib/plan"
import { termsLine } from "@/lib/prices"
import { firstTouch, track, withSource } from "@/lib/track"
import { parseDay, startTrial, toDayString } from "@/lib/trial"
import styles from "./start-flow.module.css"

const LANGUAGES = ["Englisch", "Französisch", "Italienisch", "Spanisch", "Latein", "etwas anderes"] as const
const AMOUNTS = [20, 40, 60, 80, 100] as const
const OTHER_AMOUNT = "andere Zahl"
const MAX_WORDS = 5000

type Step = 1 | 2 | 3 | 4

/** Position of the six tiles in the honeycomb: three columns, the middle one half a tile lower. */
function cell(i: number): CSSProperties {
  const col = i % 3
  return { "--c": col, "--r": Math.floor(i / 3), "--odd": col === 1 ? 1 : 0 } as CSSProperties
}

const dateFormat = new Intl.DateTimeFormat("de-CH", { weekday: "long", day: "numeric", month: "long" })

export function StartFlow() {
  const [step, setStep] = useState<Step>(1)
  const [language, setLanguage] = useState<string | null>(null)
  const [date, setDate] = useState("")
  const [noDate, setNoDate] = useState(false)
  const [words, setWords] = useState<number | null>(null)
  const [other, setOther] = useState(false)
  const [otherValue, setOtherValue] = useState("")
  const [today, setToday] = useState<string>("")

  const heading = useRef<HTMLHeadingElement>(null)
  const moved = useRef(false)

  useEffect(() => {
    setToday(toDayString(new Date()))
  }, [])

  // After a step was answered, the next question takes the focus. Never on first load.
  useEffect(() => {
    if (moved.current) heading.current?.focus()
  }, [step])

  function go(next: Step) {
    moved.current = true
    setStep(next)
    window.scrollTo({ top: 0 })
  }

  function chooseLanguage(value: string) {
    setLanguage(value)
    track("start_step", { step: 1, value })
    go(2)
  }

  function chooseDate(skip: boolean) {
    setNoDate(skip)
    // Only whether a date was given, never the date itself.
    track("start_step", { step: 2, value: skip ? "unknown" : "set" })
    go(3)
  }

  /** `typed` is true for a number entered in the field: what was typed is not sent, only that it was another number. */
  function chooseWords(value: number, typed: boolean) {
    setWords(value)
    track("start_step", { step: 3, value: typed ? "other" : value })
    const result = makePlan(value, !noDate && date ? parseDay(date) : null)
    track("start_result", { rounds: result.rounds, perDay: result.perDay })
    go(4)
  }

  const testDate = !noDate && date ? parseDay(date) : null
  const dateValid = testDate !== null && today !== "" && date >= today
  const otherNumber = Number.parseInt(otherValue, 10)
  const otherValid = Number.isInteger(otherNumber) && otherNumber >= 1 && otherNumber <= MAX_WORDS

  const steps = (
    <ol className={styles.steps} aria-label={step < 4 ? `Frage ${step} von 3` : "Alle 3 Fragen beantwortet"}>
      {[1, 2, 3].map((n) => (
        <li key={n} data-state={n < step ? "done" : n === step ? "now" : "next"} aria-current={n === step ? "step" : undefined}>
          {n}
        </li>
      ))}
    </ol>
  )

  if (step === 1) {
    return (
      <div className={`wrap ${styles.flow}`} data-step="1" data-loc="start-1">
        {steps}
        <h1 ref={heading} tabIndex={-1} className={styles.question}>
          Welche Sprache lernst du?
        </h1>
        <div className={styles.comb} role="group" aria-label="Sprache">
          {LANGUAGES.map((name, i) => (
            <button
              key={name}
              type="button"
              className={styles.tile}
              style={cell(i)}
              aria-pressed={language === name}
              data-own-event=""
              onClick={() => chooseLanguage(name)}
            >
              <span>{name}</span>
            </button>
          ))}
        </div>
      </div>
    )
  }

  if (step === 2) {
    return (
      <div className={`wrap ${styles.flow}`} data-step="2" data-loc="start-2">
        {steps}
        <h1 ref={heading} tabIndex={-1} className={styles.question}>
          Wann ist dein nächster Test?
        </h1>
        <form
          className={styles.row}
          onSubmit={(e) => {
            e.preventDefault()
            if (dateValid) chooseDate(false)
          }}
        >
          <div className={styles.fieldwrap}>
            <label htmlFor="start-date">Datum des Tests</label>
            <input
              id="start-date"
              className={styles.field}
              type="date"
              min={today || undefined}
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <button type="submit" className={hexClass("m")} disabled={!dateValid} style={{ alignSelf: "end" }} data-own-event="">
            <span>Weiter</span>
          </button>
        </form>
        <div className={styles.or}>
          <button type="button" className={hexClass("m", true)} data-own-event="" onClick={() => chooseDate(true)}>
            <span>Weiss ich noch nicht</span>
          </button>
        </div>
        <button type="button" className={styles.back} onClick={() => go(1)}>
          Zurück
        </button>
      </div>
    )
  }

  if (step === 3) {
    return (
      <div className={`wrap ${styles.flow}`} data-step="3" data-loc="start-3">
        {steps}
        <h1 ref={heading} tabIndex={-1} className={styles.question}>
          Wie viele Wörter musst du können?
        </h1>
        <div className={styles.comb} role="group" aria-label="Anzahl Wörter">
          {AMOUNTS.map((n, i) => (
            <button
              key={n}
              type="button"
              className={styles.tile}
              style={cell(i)}
              aria-pressed={!other && words === n}
              data-own-event=""
              onClick={() => {
                setOther(false)
                chooseWords(n, false)
              }}
            >
              <span>{n}</span>
            </button>
          ))}
          <button
            type="button"
            className={styles.tile}
            style={cell(5)}
            aria-pressed={other}
            aria-expanded={other}
            aria-controls="start-other"
            onClick={() => setOther(true)}
          >
            <span>{OTHER_AMOUNT}</span>
          </button>
        </div>
        {other ? (
          <form
            id="start-other"
            className={styles.row}
            onSubmit={(e) => {
              e.preventDefault()
              if (otherValid) chooseWords(otherNumber, true)
            }}
          >
            <div className={styles.fieldwrap}>
              <label htmlFor="start-words">Anzahl Wörter</label>
              <input
                id="start-words"
                className={styles.field}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                autoComplete="off"
                maxLength={4}
                value={otherValue}
                onChange={(e) => setOtherValue(e.target.value.replace(/\D/g, ""))}
              />
            </div>
            <button type="submit" className={hexClass("m")} disabled={!otherValid} style={{ alignSelf: "end" }} data-own-event="">
              <span>Weiter</span>
            </button>
          </form>
        ) : null}
        <button type="button" className={styles.back} onClick={() => go(2)}>
          Zurück
        </button>
      </div>
    )
  }

  // Step 4: the plan
  const plan = makePlan(words ?? 0, testDate)
  const subject = language && language !== "etwas anderes" ? ` für ${language}` : ""

  return (
    <div className={`wrap ${styles.flow}`} data-step="plan" data-loc="start-plan">
      {steps}
      <h1 ref={heading} tabIndex={-1} className={styles.question}>
        Dein Plan{subject}
      </h1>
      <div className={styles.plan}>
        <p className={styles.figure} data-plan="rounds">
          {plan.rounds}
          <small>
            {plan.rounds === 1 ? "Runde" : "Runden"} à {plan.roundSize} Wörter
          </small>
        </p>

        <ul className={styles.sums}>
          <li data-plan="sum-rounds">
            {plan.words} Wörter ÷ {plan.roundSize} Wörter pro Runde = {plural(plan.rounds, "Runde", "Runden")}
            {plan.roundsExact ? "" : " (aufgerundet)"}
          </li>
          {plan.days !== null && testDate ? (
            <>
              <li data-plan="days">
                {plan.testToday
                  ? "Dein Test ist heute. Es bleibt dieser eine Tag."
                  : `Bis ${dateFormat.format(testDate)} ${plan.days === 1 ? "bleibt" : "bleiben"} ${plural(plan.days, "Tag", "Tage")} zum Lernen, der Testtag nicht mitgezählt.`}
              </li>
              <li data-plan="sum-day">
                {plural(plan.rounds, "Runde", "Runden")} ÷ {plural(plan.days, "Tag", "Tage")} ={" "}
                <strong>{plural(plan.perDay, "Runde", "Runden")} pro Tag</strong>
                {plan.rounds % plan.days === 0 ? "" : " (aufgerundet)"}
              </li>
            </>
          ) : (
            <li data-plan="sum-day">
              Ohne Datum: Mit <strong>1 Runde pro Tag</strong> bist du in {plural(plan.daysNeeded, "Tag", "Tagen")} einmal
              durch alle Wörter.
            </li>
          )}
        </ul>

        <div className={styles.go}>
          <a
            href={appEntryUrl}
            className={hexClass("l")}
            data-action="trial-start"
            data-own-event=""
            onClick={(e) => {
              // The test period starts here: the cookie holds the day and where the visitor first came from.
              startTrial(firstTouch())
              track("trial_start")
              e.currentTarget.href = withSource(appEntryUrl)
            }}
          >
            <span>{MAIN_ACTION}</span>
          </a>
          <p className="terms num">{termsLine}</p>
          <p className="small muted">
            Du kommst jetzt zur App. Sie ist auf Englisch: Tippe dort auf «Signup» und lege dein Konto an.
          </p>
          <p className="small muted">
            Gerechnet ist ein Durchgang. Was du falsch tippst, kommt in der nächsten Runde nochmal.
          </p>
        </div>
      </div>
      <button type="button" className={styles.back} onClick={() => go(1)}>
        Antworten ändern
      </button>
    </div>
  )
}
