/**
 * Old English paths and where they point now. The site is a static export, so each entry
 * becomes a small page with a canonical link and an instant client redirect; the matching
 * nginx rules (301) are listed in the README for the server.
 */
export interface LegacyRedirect {
  from: string
  to: string
}

export const legacyRedirects: LegacyRedirect[] = [
  { from: "/vocabulary-learning", to: "/vokabeln-lernen" },
  { from: "/vocabulary-test", to: "/vokabeltest" },
  { from: "/language-learning", to: "/sprachen-lernen" },
  // Blog articles: added below, one line per old English slug.
  { from: "/blog/how-to-learn-vocabulary-faster", to: "/blog/vokabeln-schneller-lernen" },
  { from: "/blog/vocabulary-learning-techniques", to: "/blog/lernmethoden-vokabeln" },
  { from: "/blog/best-ways-to-remember-new-words", to: "/blog/neue-woerter-merken" },
  { from: "/blog/vocabulary-for-exam-preparation", to: "/blog/vokabeln-pruefung-vorbereiten" },
]
