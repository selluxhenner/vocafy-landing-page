/**
 * The typing demo on the home page: its three words and the correction rule.
 * The rule follows the app's Study mode: an answer is right only if it matches exactly
 * (after trimming; capitals and accents count). A wrong answer shows the right one with
 * the wrong letters marked, and the word has to be typed again correctly.
 */

export interface DemoWord {
  /** Language of the answer, as shown in the label of the field. */
  language: "Englisch" | "Französisch"
  /** The German word that is shown. */
  prompt: string
  /** What has to be typed. */
  answer: string
}

/** School vocabulary, checked: astronomer (EN) = Astronom(in), souvent (FR) = oft, necessary (EN) = notwendig. */
export const demoWords: DemoWord[] = [
  { language: "Englisch", prompt: "Astronom(in)", answer: "astronomer" },
  { language: "Französisch", prompt: "oft", answer: "souvent" },
  { language: "Englisch", prompt: "notwendig", answer: "necessary" },
]

export function isRight(answer: string, input: string): boolean {
  return input.trim() === answer.trim()
}

/**
 * Which letters of the right answer were not typed correctly. One flag per letter of `answer`.
 * Letters are aligned by their longest common subsequence, so a single slip does not turn the
 * whole rest of the word red. If only extra letters were typed (every letter of the answer is
 * there), the letter at the place of the first extra one is marked, so that something shows
 * where it went wrong. An empty input marks the whole word, as the app does.
 */
export function wrongLetters(answer: string, input: string): boolean[] {
  const a = Array.from(answer.trim())
  const b = Array.from(input.trim())
  if (b.length === 0) return a.map(() => true)

  const n = a.length
  const m = b.length
  const lcs: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0))
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      lcs[i][j] = a[i] === b[j] ? lcs[i + 1][j + 1] + 1 : Math.max(lcs[i + 1][j], lcs[i][j + 1])
    }
  }

  const wrong = a.map(() => true)
  let i = 0
  let j = 0
  let firstExtra = -1
  while (i < n && j < m) {
    if (a[i] === b[j]) {
      wrong[i] = false
      i++
      j++
    } else if (lcs[i + 1][j] >= lcs[i][j + 1]) {
      i++
    } else {
      if (firstExtra < 0) firstExtra = i
      j++
    }
  }
  if (j < m && firstExtra < 0) firstExtra = n - 1

  if (!wrong.includes(true)) {
    wrong[Math.min(Math.max(firstExtra, 0), n - 1)] = true
  }
  return wrong
}

/** Groups the answer into runs of right and wrong letters, for rendering. */
export function markedRuns(answer: string, wrong: boolean[]): { text: string; wrong: boolean }[] {
  const letters = Array.from(answer.trim())
  const runs: { text: string; wrong: boolean }[] = []
  letters.forEach((letter, index) => {
    const flag = wrong[index] ?? false
    const last = runs[runs.length - 1]
    if (last && last.wrong === flag) last.text += letter
    else runs.push({ text: letter, wrong: flag })
  })
  return runs
}
