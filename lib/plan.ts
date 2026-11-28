/**
 * The arithmetic of the start flow: how many rounds a number of words is, and how many
 * rounds a day that means until the test. Plain division, rounded up, shown to the visitor.
 */
import { facts } from "./facts"
import { daysBetween } from "./trial"

export interface Plan {
  words: number
  roundSize: number
  /** words / roundSize, rounded up */
  rounds: number
  roundsExact: boolean
  /** Days left to learn: from today up to and including the day before the test. At least 1. Null without a date. */
  days: number | null
  /** True when the test is today or the date lies in the past. */
  testToday: boolean
  /** rounds / days, rounded up. Without a date: 1. */
  perDay: number
  /** Days it takes at `perDay` rounds a day. */
  daysNeeded: number
}

export function makePlan(words: number, testDate: Date | null, today: Date = new Date()): Plan {
  const roundSize = facts.roundSize
  const rounds = Math.ceil(words / roundSize)
  const roundsExact = words % roundSize === 0

  if (!testDate) {
    return { words, roundSize, rounds, roundsExact, days: null, testToday: false, perDay: 1, daysNeeded: rounds }
  }

  const until = daysBetween(today, testDate)
  const testToday = until <= 0
  const days = Math.max(1, until)
  const perDay = Math.ceil(rounds / days)
  return { words, roundSize, rounds, roundsExact, days, testToday, perDay, daysNeeded: Math.ceil(rounds / perDay) }
}

export function plural(n: number, one: string, many: string): string {
  return `${n} ${n === 1 ? one : many}`
}
