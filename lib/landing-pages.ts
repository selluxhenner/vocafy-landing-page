/**
 * Content for the SEO landing pages (/vocabulary-learning, /vocabulary-test,
 * /language-learning). Reuses the blog Block model and pulls FAQ subsets from
 * the shared FAQ source so the FAQPage schema stays consistent site-wide.
 *
 * Landing pages are intentionally concise (~500–800 words) and scannable;
 * the long-form content lives in the blog.
 */
import type { Block } from "./blog"
import type { FaqCategory } from "./faqs"
import { routes } from "./site"

export interface LandingSection {
  id: string
  heading: string
  blocks: Block[]
}

export interface LandingPage {
  slug: string
  path: string
  eyebrow: string
  h1: string
  lead: string
  metaTitle: string
  description: string
  keywords: string[]
  intro: Block[]
  sections: LandingSection[]
  faqCategories: FaqCategory[]
  related: { label: string; href: string }[]
  ctaTitle: string
  ctaDescription: string
}

export const landingPagesContent: LandingPage[] = [
  // ── /vocabulary-learning ─────────────────────────────────────────────────
  {
    slug: "vocabulary-learning",
    path: routes.vocabularyLearning,
    eyebrow: "Vocabulary Learning",
    h1: "Vocabulary learning, made effective",
    lead: "Learn vocabulary online with a free vocabulary trainer built around how memory works — active recall, spaced repetition and progress tracking.",
    metaTitle: "Vocabulary Learning — Learn Vocabulary Online with Vocafy",
    description:
      "Vocabulary learning that works: learn vocabulary online with Vocafy's free vocabulary trainer using active recall, spaced repetition and progress tracking.",
    keywords: ["vocabulary learning", "learn vocabulary online", "vocabulary trainer", "learn vocabulary"],
    intro: [
      {
        type: "p",
        text: "Words learned in an evening are usually gone by the weekend. The fix isn't talent — it's method. Vocafy is a free vocabulary trainer that helps you learn vocabulary online using the techniques that actually make words stick.",
      },
    ],
    sections: [
      {
        id: "what-is-vocabulary-learning",
        heading: "What is effective vocabulary learning?",
        blocks: [
          {
            type: "p",
            text: "Effective vocabulary learning means moving words from short-term familiarity into reliable recall. Recognising a word on a page isn't the same as producing it in a test. Real learning happens when you retrieve a word from memory, again and again, until it becomes automatic — which is why re-reading and highlighting rarely last.",
          },
        ],
      },
      {
        id: "how-vocafy-helps",
        heading: "How Vocafy helps you learn vocabulary",
        blocks: [
          {
            type: "p",
            text: "Vocafy turns any word list into active, recall-based practice. Add your terms and translations, then learn them through modes that ask you to produce the answer, not just read it:",
          },
          {
            type: "ul",
            items: [
              "Create custom word lists for any subject or language in seconds.",
              "Practise with Cards, typing, Multiple Choice and Test mode.",
              "The learn-and-correct flow repeats the words you get wrong.",
              "Progress tracking shows what's mastered and what to study next.",
            ],
          },
        ],
      },
      {
        id: "the-science",
        heading: "The science behind it",
        blocks: [
          {
            type: "p",
            text: "Three evidence-based principles do the heavy lifting — and Vocafy applies all three automatically:",
          },
          {
            type: "ul",
            items: [
              "Active recall: retrieving a word strengthens the memory far more than reviewing it.",
              "Spaced repetition: reviewing at growing intervals locks words into long-term memory.",
              "Progress tracking: focuses your time on weak words instead of ones you already know.",
            ],
          },
        ],
      },
      {
        id: "who-is-it-for",
        heading: "Who is it for?",
        blocks: [
          {
            type: "p",
            text: "Vocafy is built for students but suits anyone who needs to learn vocabulary efficiently — language learners, exam candidates, and teachers sharing lists with a class. Because you add any term and translation, it works for languages and for subjects like biology or law alike.",
          },
        ],
      },
      {
        id: "getting-started",
        heading: "Getting started",
        blocks: [
          {
            type: "p",
            text: "Create a free account, build your first word list, and study for ten to fifteen minutes a day. Revisit your lists across the week so spaced repetition can work. For deeper tips, see the blog; to lock words in, try self-testing on the vocabulary test page.",
          },
        ],
      },
    ],
    faqCategories: ["vocabulary-learning", "study-techniques", "product"],
    related: [
      { label: "How to Learn Vocabulary Faster", href: `${routes.blog}/how-to-learn-vocabulary-faster` },
      { label: "10 Proven Vocabulary Learning Techniques", href: `${routes.blog}/vocabulary-learning-techniques` },
      { label: "Vocabulary Test & Practice", href: routes.vocabularyTest },
      { label: "Language Learning Platform", href: routes.languageLearning },
    ],
    ctaTitle: "Start learning vocabulary for free",
    ctaDescription:
      "Create your free Vocafy account, build a word list, and put active recall and spaced repetition to work in your first session.",
  },

  // ── /vocabulary-test ──────────────────────────────────────────────────────
  {
    slug: "vocabulary-test",
    path: routes.vocabularyTest,
    eyebrow: "Vocabulary Test & Practice",
    h1: "Vocabulary test and practice, online and free",
    lead: "Turn any word list into an online vocabulary test, quiz or set of exercises. Get instant results, find your weak words, and prepare for exams.",
    metaTitle: "Vocabulary Test — Free Online Vocabulary Practice & Exercises",
    description:
      "Take a free online vocabulary test with Vocafy. Practise with quizzes and vocabulary exercises, get instant results, and prepare for exams with self-testing.",
    keywords: ["vocabulary test", "vocabulary practice", "vocabulary exercises", "online vocabulary test"],
    intro: [
      {
        type: "p",
        text: "A vocabulary test isn't just a way to measure what you know — it's one of the best ways to learn it. Retrieving a word under test conditions strengthens your memory of it. Vocafy turns any word list into an online vocabulary test, quiz or exercise in seconds, so every check also reinforces what you're learning.",
      },
    ],
    sections: [
      {
        id: "why-test-yourself",
        heading: "Why testing beats re-reading",
        blocks: [
          {
            type: "p",
            text: "Re-reading makes words look familiar but does little for memory. Testing forces your brain to retrieve each word — and that retrieval is what builds lasting recall. Self-testing reliably produces stronger long-term retention than passive review, for the same time spent. In short, a test is a study method, not just an assessment.",
          },
        ],
      },
      {
        id: "how-tests-work",
        heading: "How online vocabulary tests work in Vocafy",
        blocks: [
          {
            type: "p",
            text: "Open any list, start Test mode, and Vocafy runs you through it without hints, then shows results instantly. Missed words are tracked automatically, so you always know what to revise:",
          },
          {
            type: "ul",
            items: [
              "Test mode: recall the full answer under exam-like conditions.",
              "Multiple Choice: a quicker vocabulary quiz to build recognition.",
              "Instant results the moment you finish — no marking or printing.",
              "Missed words saved automatically so you can target them.",
            ],
          },
        ],
      },
      {
        id: "practice-and-exercises",
        heading: "Exercises for every stage",
        blocks: [
          {
            type: "p",
            text: "Match the exercise to your stage. Cards and Multiple Choice build early familiarity; Learn by typing pushes you to produce spellings from memory; Test mode confirms you can recall a whole list unaided. Switching between them keeps practice varied and effective.",
          },
        ],
      },
      {
        id: "self-assessment",
        heading: "Self-assessment without the guesswork",
        blocks: [
          {
            type: "p",
            text: "The hardest part of studying is knowing when you're ready. Quizzing yourself gives an honest measure of what you know and a precise list of what you don't — and progress tracking turns that into a clear picture, so you can stop reviewing mastered words and focus on the rest.",
          },
        ],
      },
      {
        id: "exam-preparation",
        heading: "Using tests for exam preparation",
        blocks: [
          {
            type: "p",
            text: "Schedule your testing rather than leaving it to the end. Take a full test a few days before the exam, focus on the words you miss, then test again the day before. Spacing your tests harnesses both spaced repetition and the testing effect. For a full plan, see our guide to vocabulary for exam preparation.",
          },
        ],
      },
    ],
    faqCategories: ["vocabulary-tests", "vocabulary-practice", "exam-preparation"],
    related: [
      { label: "Vocabulary Learning for Exam Preparation", href: `${routes.blog}/vocabulary-for-exam-preparation` },
      { label: "How to Learn Vocabulary Faster", href: `${routes.blog}/how-to-learn-vocabulary-faster` },
      { label: "Vocabulary Learning", href: routes.vocabularyLearning },
      { label: "Language Learning Platform", href: routes.languageLearning },
    ],
    ctaTitle: "Test your vocabulary for free",
    ctaDescription:
      "Create a free Vocafy account, turn your word list into an online vocabulary test, and see exactly which words you've mastered.",
  },

  // ── /language-learning ────────────────────────────────────────────────────
  {
    slug: "language-learning",
    path: routes.languageLearning,
    eyebrow: "Language Learning Platform",
    h1: "A language learning platform built on vocabulary",
    lead: "Vocafy is a free language learning app and study platform for students. Build word lists in any language, practise flexibly, and grow the vocabulary that powers fluency.",
    metaTitle: "Language Learning Platform & App for Students | Vocafy",
    description:
      "Vocafy is a free language learning platform and app for students. Build custom word lists in any language, practise with smart modes, and master vocabulary.",
    keywords: ["language learning", "language learning platform", "language learning app", "student learning tool"],
    intro: [
      {
        type: "p",
        text: "Vocabulary is the foundation of language learning — you can know the grammar, but without words you can't understand or be understood. Vocafy is a free language learning platform that focuses on building that foundation, and works as an app on any device so practice fits into your day.",
      },
    ],
    sections: [
      {
        id: "vocabulary-foundation",
        heading: "Why vocabulary is the heart of language learning",
        blocks: [
          {
            type: "p",
            text: "Vocabulary is one of the strongest predictors of comprehension. More words means you understand more of what you read and hear, and have more ways to express yourself. Grammar gives structure; vocabulary gives meaning. Vocafy concentrates on this high-leverage part of language learning.",
          },
        ],
      },
      {
        id: "languages",
        heading: "Learn multiple languages in one place",
        blocks: [
          {
            type: "p",
            text: "Vocafy works with any language pair you add, so you're never limited to a fixed catalogue:",
          },
          {
            type: "ul",
            items: [
              "Study any pair — English, German, French, Spanish, Latin and more.",
              "Keep several languages organised in separate word lists.",
              "Use it for non-language subjects too, by treating definitions as translations.",
            ],
          },
        ],
      },
      {
        id: "custom-word-lists",
        heading: "Build custom word lists from your course",
        blocks: [
          {
            type: "p",
            text: "The most useful vocabulary is what's in front of you. Create custom lists from your class or textbook in seconds, so you practise exactly what you're studying. You can also learn from lists made by friends and the community, and share your own — ideal for a class working through the same material.",
          },
        ],
      },
      {
        id: "flexible-studying",
        heading: "Flexible studying that fits your day",
        blocks: [
          {
            type: "p",
            text: "Language learning rewards little-and-often practice. Vocafy runs in any browser on desktop, tablet and phone with nothing to install, and your lists and progress follow you across devices — so you can study for a few minutes on the bus and pick up where you left off.",
          },
        ],
      },
      {
        id: "benefits-for-students",
        heading: "Benefits for students",
        blocks: [
          {
            type: "p",
            text: "It's free, focused, and grounded in techniques that improve results: active recall and spaced repetition help you learn more in less time, progress tracking keeps you motivated, and studying anywhere makes a daily habit realistic. Create a free account, add your first list, and start turning words into knowledge you can use.",
          },
        ],
      },
    ],
    faqCategories: ["language-learning", "online-learning", "product"],
    related: [
      { label: "Best Ways to Remember New Words", href: `${routes.blog}/best-ways-to-remember-new-words` },
      { label: "10 Proven Vocabulary Learning Techniques", href: `${routes.blog}/vocabulary-learning-techniques` },
      { label: "Vocabulary Learning", href: routes.vocabularyLearning },
      { label: "Vocabulary Test & Practice", href: routes.vocabularyTest },
    ],
    ctaTitle: "Start learning a language for free",
    ctaDescription:
      "Create your free Vocafy account, build word lists in any language, and grow the vocabulary that powers real fluency.",
  },
]

export function getLandingPage(slug: string): LandingPage | undefined {
  return landingPagesContent.find((p) => p.slug === slug)
}
