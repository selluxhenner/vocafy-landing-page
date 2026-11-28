"use client"

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react"
import { MainAction, hexClass } from "@/components/hex"
import { demoWords, isRight, markedRuns, wrongLetters } from "@/lib/demo"
import { track } from "@/lib/track"
import styles from "./typing-demo.module.css"

/**
 * The typing demo: three words, corrected like the app's Study mode.
 *
 *   ask     the word is shown, the visitor types the translation
 *   retype  the answer was wrong (or "Weiss ich nicht"): the right answer is shown with the wrong
 *           letters in red, and it has to be typed correctly before the next word comes
 *   right   a short "Richtig", then the next word
 *   done    all three words are through
 *
 * It never takes the focus on load. With the phone keyboard open it keeps the whole card in the
 * visible part of the screen (visualViewport), as the app does.
 */
type Phase = "ask" | "retype" | "right" | "done"

const NEXT_DELAY_MS = 500 // the app waits 500 ms after a right answer

export function TypingDemo() {
  const [index, setIndex] = useState(0)
  const [phase, setPhase] = useState<Phase>("ask")
  const [value, setValue] = useState("")
  const [wrong, setWrong] = useState<boolean[] | null>(null)
  const [tries, setTries] = useState(0)
  const [shake, setShake] = useState(false)

  const cardRef = useRef<HTMLElement>(null)
  const anchorRef = useRef<HTMLSpanElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const timer = useRef<number | null>(null)
  const started = useRef(false)

  const word = demoWords[Math.min(index, demoWords.length - 1)]
  const total = demoWords.length

  /**
   * Keeps «Prüfen» above the phone keyboard: scrolls just enough that the lower edge of the card is
   * in the visible part of the screen, but never so far that the word itself leaves at the top.
   */
  const keepInView = useCallback(() => {
    const card = cardRef.current
    const anchor = anchorRef.current
    const vv = window.visualViewport
    if (!card || !anchor || !vv || document.activeElement !== inputRef.current) return
    const visibleBottom = vv.offsetTop + vv.height
    const below = card.getBoundingClientRect().bottom + 8 - visibleBottom
    const roomAbove = anchor.getBoundingClientRect().top - vv.offsetTop - 8
    if (below > 0 && roomAbove > 0) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      window.scrollBy({ top: Math.min(below, roomAbove), behavior: reduce ? "auto" : "smooth" })
    }
  }, [])

  useEffect(() => {
    const vv = window.visualViewport
    if (!vv) return
    vv.addEventListener("resize", keepInView)
    return () => vv.removeEventListener("resize", keepInView)
  }, [keepInView])

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current)
    },
    [],
  )

  function goOn() {
    setValue("")
    setWrong(null)
    setTries(0)
    if (index + 1 >= total) {
      setIndex(total)
      setPhase("done")
      inputRef.current?.blur()
      track("demo_done")
    } else {
      setIndex(index + 1)
      setPhase("ask")
    }
  }

  function markWrong(input: string) {
    // The word that was missed is sent, never what was typed.
    if (input !== "") track("demo_wrong", { word: word.answer })
    setWrong(wrongLetters(word.answer, input))
    setPhase("retype")
    setValue("")
    setTries((n) => n + 1)
    setShake(true)
    // Runs inside the tap or key press, so phones keep the keyboard open.
    inputRef.current?.focus({ preventScroll: true })
    window.setTimeout(keepInView, 60)
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (phase === "right" || phase === "done") return
    if (isRight(word.answer, value)) {
      setPhase("right")
      inputRef.current?.focus({ preventScroll: true })
      timer.current = window.setTimeout(goOn, NEXT_DELAY_MS)
      return
    }
    if (phase === "ask") {
      markWrong(value)
    } else {
      // Typed wrong again while retyping: the right answer stays, the field empties.
      track("demo_wrong", { word: word.answer })
      setValue("")
      setTries((n) => n + 1)
      setShake(true)
      inputRef.current?.focus({ preventScroll: true })
    }
  }

  function restart() {
    setIndex(0)
    setPhase("ask")
    setValue("")
    setWrong(null)
    setTries(0)
  }

  if (phase === "done") {
    return (
      <section ref={cardRef} className={styles.demo} aria-label="Tipp-Demo" data-demo="done" data-loc="demo">
        <div className={styles.done} aria-live="polite">
          <h2>So lernst du jede Liste.</h2>
          <MainAction />
          <button type="button" className={styles.again} onClick={restart}>
            Nochmal tippen
          </button>
        </div>
      </section>
    )
  }

  const retyping = phase === "retype" || (phase === "right" && wrong !== null)
  const runs = wrong ? markedRuns(word.answer, wrong) : []

  let hint = ""
  if (phase === "retype") {
    hint = tries > 1 ? "Noch nicht. Tippe es genau wie oben." : "Tippe es nochmal richtig."
  }

  return (
    <section ref={cardRef} className={styles.demo} aria-label="Tipp-Demo: probier es selbst" data-demo={phase} data-loc="demo">
      <div className={styles.top}>
        <ol className={styles.steps} aria-hidden="true">
          {demoWords.map((w, i) => (
            <li key={w.answer} data-state={i < index ? "done" : i === index ? "now" : "next"} />
          ))}
        </ol>
        <span className={styles.count}>
          <span className="sr-only">Wort </span>
          {index + 1}/{total}
        </span>
      </div>

      <form onSubmit={onSubmit} noValidate>
        <span ref={anchorRef} className={styles.label}>
          Wort
        </span>
        <p className={styles.wordrow}>
          <span className={styles.word}>{word.prompt}</span>
          {phase === "right" ? <span className={styles.chip}>Richtig</span> : null}
        </p>

        <div className={styles.right} data-open={retyping}>
          <div>
            {retyping ? (
              <>
                <span className={styles.label}>Richtige Antwort</span>
                <p className={styles.answer} data-demo-answer>
                  {runs.map((run, i) =>
                    run.wrong ? <mark key={i}>{run.text}</mark> : <span key={i}>{run.text}</span>,
                  )}
                </p>
              </>
            ) : null}
          </div>
        </div>

        <label className={styles.label} htmlFor="demo-answer">
          Deine Antwort auf {word.language}
        </label>
        <input
          ref={inputRef}
          id="demo-answer"
          className={styles.field}
          type="text"
          inputMode="text"
          enterKeyHint="done"
          autoCapitalize="none"
          autoCorrect="off"
          autoComplete="off"
          spellCheck={false}
          placeholder="Antwort eingeben"
          value={value}
          readOnly={phase === "right"}
          data-shake={shake}
          onAnimationEnd={() => setShake(false)}
          onChange={(e) => {
            if (!started.current) {
              started.current = true
              track("demo_start")
            }
            setValue(e.target.value)
          }}
          onFocus={() => window.setTimeout(keepInView, 350)}
          aria-describedby="demo-hint"
        />

        {/* One row: on the left «Weiss ich nicht» or the instruction to retype, on the right «Prüfen». */}
        <div className={styles.actions}>
          <p id="demo-hint" className={styles.hint} aria-live="polite">
            {hint}
          </p>
          {phase === "ask" ? (
            <button type="button" className={styles.dont} onClick={() => markWrong("")}>
              Weiss ich nicht
            </button>
          ) : null}
          <button type="submit" className={hexClass("s", true, false, styles.check)}>
            <span>Prüfen</span>
          </button>
        </div>
      </form>
    </section>
  )
}
