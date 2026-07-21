import Link from "next/link"
import { ArrowRight, Brain, Repeat, LineChart, ClipboardCheck, Target, GraduationCap, Globe, ListChecks, Layers } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { routes } from "@/lib/site"

interface Subtopic {
  icon: LucideIcon
  title: string
  text: string
}

interface SeoSection {
  id: string
  eyebrow: string
  heading: string
  lead: string[]
  subtopics: Subtopic[]
  ctaLabel: string
  ctaHref: string
}

const sections: SeoSection[] = [
  {
    id: "vocabulary-learning",
    eyebrow: "Vocabulary Learning",
    heading: "Vocabulary learning that actually sticks",
    lead: [
      "Vocafy helps you learn vocabulary efficiently — not just review it. You practise each word the way memory works: by recalling it, repeating it at the right moments, and tracking what you've mastered.",
      "Whether for school, a language course, or personal goals, Vocafy turns any word list into focused practice you can finish in minutes.",
    ],
    subtopics: [
      {
        icon: Brain,
        title: "Active recall",
        text: "Every mode asks you to produce the answer from memory — the most effective way to make vocabulary stick.",
      },
      {
        icon: Repeat,
        title: "Smart repetition",
        text: "Missed words come back automatically, and revisiting lists across days lets spaced repetition lock them in long-term.",
      },
      {
        icon: LineChart,
        title: "Progress tracking",
        text: "See exactly what you've mastered and what still needs work, so your practice time goes where it matters.",
      },
    ],
    ctaLabel: "Explore vocabulary learning",
    ctaHref: routes.vocabularyLearning,
  },
  {
    id: "vocabulary-tests",
    eyebrow: "Vocabulary Tests & Practice",
    heading: "Test yourself and prepare with confidence",
    lead: [
      "Turn any word list into a quiz or full test in seconds. Because testing forces active recall, every practice session also reinforces what you're still learning.",
      "From quick self-checks to exam prep, Vocafy gives you instant results and automatically tracks the words you miss.",
    ],
    subtopics: [
      {
        icon: ClipboardCheck,
        title: "Testing mode",
        text: "Run through a list without hints to simulate exam conditions, then see instantly what you got right and wrong.",
      },
      {
        icon: Target,
        title: "Self-assessment",
        text: "Quiz yourself any time with Multiple Choice or Test mode to find weak spots before an exam does.",
      },
      {
        icon: GraduationCap,
        title: "Exam preparation",
        text: "Spaced testing builds durable retention — so the vocabulary you practise is still there on exam day.",
      },
    ],
    ctaLabel: "See vocabulary tests & practice",
    ctaHref: routes.vocabularyTest,
  },
  {
    id: "language-learning",
    eyebrow: "Language Learning Platform",
    heading: "A flexible study platform for students",
    lead: [
      "Vocabulary is the foundation of language learning. Vocafy works with any language pair — just add a term and its translation and start practising immediately.",
      "It fits into your day on any device. Build custom word lists, study in short sessions, and keep your progress everywhere.",
    ],
    subtopics: [
      {
        icon: Globe,
        title: "Any language pair",
        text: "Study English, German, French or any subject — even non-language topics — all in one place.",
      },
      {
        icon: ListChecks,
        title: "Custom word lists",
        text: "Build lists from your own course material, or learn from lists shared by friends and the community.",
      },
      {
        icon: Layers,
        title: "Flexible studying",
        text: "Practise on desktop or mobile in sessions as short as a few minutes, with progress synced across devices.",
      },
    ],
    ctaLabel: "Discover the language learning platform",
    ctaHref: routes.languageLearning,
  },
]

/** Three keyword-rich homepage sections covering Vocafy's core topical themes. */
export function SeoSections() {
  return (
    <>
      {sections.map((section, index) => (
        <section
          key={section.id}
          id={section.id}
          className="relative overflow-hidden py-20 md:py-24"
        >
          {index % 2 === 1 && (
            <div className="absolute inset-0 -z-10">
              <div className="absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />
            </div>
          )}

          <div className="container mx-auto px-4">
            <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr]">
              {/* Left: heading + lead */}
              <Reveal direction="right" className="lg:sticky lg:top-28">
                <span className="eyebrow">{section.eyebrow}</span>
                <h2 className="font-display mt-4 text-3xl font-semibold text-white md:text-4xl">{section.heading}</h2>
                <div className="mt-5 space-y-4 text-gray-400">
                  {section.lead.map((p, i) => (
                    <p key={i} className="leading-relaxed">
                      {p}
                    </p>
                  ))}
                </div>
                <Link
                  href={section.ctaHref}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-400 transition-colors hover:text-cyan-300"
                >
                  {section.ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Reveal>

              {/* Right: subtopics (h3) */}
              <Reveal direction="left" delay={0.1} className="space-y-4">
                {section.subtopics.map((sub) => {
                  const Icon = sub.icon
                  return (
                    <div key={sub.title} className="glass glass-hover p-6">
                      <div className="flex items-start gap-4">
                        <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
                          <Icon className="h-5 w-5 text-cyan-400" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-white">{sub.title}</h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-gray-400">{sub.text}</p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </Reveal>
            </div>
          </div>
        </section>
      ))}
    </>
  )
}
