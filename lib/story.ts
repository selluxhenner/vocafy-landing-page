/**
 * The timeline of the story page, drawn to scale: one month has the same height everywhere.
 * `at` is the number of months since January 2023 (March 2023 = 2, 24 June 2026 = 41.8).
 * Dates and numbers: lib/facts.ts, plus the project notes for the prototype (March to April 2023)
 * and the hexagon redesign (December 2023).
 */
import { facts } from "./facts"

export interface StoryEvent {
  at: number
  /** Length in months, for something that lasted. */
  months?: number
  title: string
  when: string
}

export const timeline = {
  firstYear: 2023,
  /** January 2023 to December 2026 */
  months: 48,
  events: [
    { at: 2, months: 2, title: "Erster Prototyp", when: "März bis April 2023" },
    { at: 4, title: "vocafy.ch geht online", when: facts.onlineSince.label },
    { at: 11, title: "Neues Design aus Hexagonen", when: "Dezember 2023" },
    {
      at: 15,
      months: 6,
      title: `${facts.tiktok2024.views.toLocaleString("de-CH").replace(/[’']/g, "'")} Aufrufe auf TikTok`,
      when: `erstes halbes Jahr, gezählt im ${facts.tiktok2024.asOf}`,
    },
    { at: 20, title: `Umfrage: ${facts.survey.answers} Antworten`, when: facts.survey.when },
    { at: 23, title: "Maturaarbeit abgegeben", when: `Dezember ${facts.thesis.year}` },
    { at: 41.8, title: "Launch auf Product Hunt", when: facts.productHunt },
    { at: 46.9, title: "Vocafy kostet Geld", when: "November 2026" },
  ] satisfies StoryEvent[],
}
