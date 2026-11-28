/**
 * Text of the legal pages (/datenschutz, /agb). Drafts until reviewed by someone qualified;
 * `reviewed: false` makes the page show a visible note that the text is a draft.
 */
export interface LegalSection {
  heading: string
  paragraphs: string[]
}

export interface LegalDoc {
  title: string
  /** e.g. "November 2026" */
  updated: string
  reviewed: boolean
  intro: string
  sections: LegalSection[]
}

export const datenschutz: LegalDoc = {
  title: "Datenschutzerklärung",
  updated: "November 2026",
  reviewed: false,
  intro: "",
  sections: [],
}

export const agb: LegalDoc = {
  title: "Allgemeine Geschäftsbedingungen",
  updated: "November 2026",
  reviewed: false,
  intro: "",
  sections: [],
}
