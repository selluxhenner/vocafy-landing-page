/**
 * Every number and dated fact the site may show, each with where it comes from.
 * Rule: no number on a page that is not in this file. If a value changes, change it here.
 * Sources are Kevin's own project notes (database dump, thesis, chat chronicle); they are
 * not public documents, so pages state the facts plainly and do not link a source.
 */
export const facts = {
  /** First prototype March-April 2023, vocafy.ch online in May 2023. Source: project chronicle and version history. */
  onlineSince: { year: 2023, month: 5, label: "Mai 2023" },
  /** Word lists in the production database on 06.02.2026 (table word_lists_overview). */
  wordLists: { value: 80, asOf: "Februar 2026" },
  /** Word pairs across all list tables on 06.02.2026, rounded down from about 8'800. */
  wordPairs: { value: 8800, asOf: "Februar 2026" },
  /**
   * Accounts on 06.02.2026: 67 profiles, test accounts included; 20 of them had learned at least one list.
   * Use "über 60 Konten" at most, never "aktive Nutzer".
   */
  accounts: { value: 67, activeLearners: 20, asOf: "Februar 2026" },
  /** TikTok account of Vocafy, first half-year, counted on 07.10.2024. */
  tiktok2024: { views: 707000, likes: 33000, asOf: "Oktober 2024" },
  /** Survey for Kevin's Matura thesis, Kantonsschule Wil, September 2024, by e-mail to all classes. */
  survey: {
    answers: 201,
    when: "September 2024",
    where: "Kantonsschule Wil",
    /** "Einfache Navigation" was ranked first by 92 of 201. */
    topWish: "einfache Navigation",
    topWishFirstPlace: 92,
  },
  /** Matura thesis "Marketing Concept - Vocafy - Developing a New Learning Website", handed in December 2024. */
  thesis: { year: 2024, school: "Kantonsschule Wil", grade: "5.5" },
  /** Product Hunt launch. */
  productHunt: "24. Juni 2026",
  /** A round in the study mode holds 8 words. Source: the live app. */
  roundSize: 8,
} as const

export type Facts = typeof facts
