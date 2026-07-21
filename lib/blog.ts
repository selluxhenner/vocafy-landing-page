/**
 * Blog content model and articles. Content is stored as structured blocks so we
 * can auto-generate a table of contents (from section headings), compute word
 * counts for Article schema, and render consistent typography via <Prose>.
 */
import { routes } from "./site"

export type Block =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }

export interface ArticleSection {
  /** Stable anchor id, also used by the table of contents */
  id: string
  /** Rendered as an <h2> */
  heading: string
  blocks: Block[]
}

export interface RelatedLink {
  label: string
  href: string
}

export interface Article {
  slug: string
  title: string
  /** <title> / meta + OG title */
  metaTitle: string
  description: string
  /** Short teaser for the blog index card */
  excerpt: string
  datePublished: string
  dateModified?: string
  readingTimeMinutes: number
  keywords: string[]
  intro: Block[]
  sections: ArticleSection[]
  related: RelatedLink[]
}

function slugToPath(slug: string): string {
  return `${routes.blog}/${slug}`
}

export function articlePath(article: Pick<Article, "slug">): string {
  return slugToPath(article.slug)
}

/** Approximate word count across all blocks, used for Article schema. */
export function wordCount(article: Article): number {
  const blocks = [...article.intro, ...article.sections.flatMap((s) => s.blocks)]
  let words = 0
  for (const block of blocks) {
    if (block.type === "p" || block.type === "h3") words += block.text.split(/\s+/).length
    if (block.type === "ul" || block.type === "ol") words += block.items.join(" ").split(/\s+/).length
  }
  words += article.sections.reduce((n, s) => n + s.heading.split(/\s+/).length, 0)
  return words
}

export const articles: Article[] = [
  // ───────────────────────────────────────────────────────────────────────
  {
    slug: "how-to-learn-vocabulary-faster",
    title: "How to Learn Vocabulary Faster",
    metaTitle: "How to Learn Vocabulary Faster: A Practical Guide for Students",
    description:
      "Learn vocabulary faster with proven techniques: active recall, spaced repetition, daily practice and self-testing. A practical, student-friendly guide.",
    excerpt:
      "Cramming a word list the night before rarely works. Here is how to learn vocabulary faster and actually remember it — using active recall, spacing and short daily sessions.",
    datePublished: "2025-09-15",
    dateModified: "2026-06-11",
    readingTimeMinutes: 8,
    keywords: ["learn vocabulary faster", "how to learn vocabulary", "vocabulary learning", "vocabulary trainer"],
    intro: [
      {
        type: "p",
        text: "Almost every student has tried to learn vocabulary by reading a list over and over, only to forget half of it by the next morning. The good news is that the speed at which you learn vocabulary has far less to do with talent than with technique. By switching a handful of habits, most learners can cut their study time and remember more at the same time. This guide explains exactly how to learn vocabulary faster, drawing on well-established learning science and showing how a tool like Vocafy puts each principle into practice.",
      },
      {
        type: "p",
        text: "We will cover why re-reading fails, the three techniques that do the heavy lifting, how to structure a study session, and a simple weekly routine you can copy. None of it requires more hours — just smarter ones.",
      },
    ],
    sections: [
      {
        id: "why-rereading-fails",
        heading: "Why re-reading a word list does not work",
        blocks: [
          {
            type: "p",
            text: "Re-reading feels productive because the words look familiar each time you see them. But familiarity is not the same as memory. Recognising a word on a page does not mean you can recall it when you need it in a test or a conversation. This gap between recognition and recall is the single biggest reason vocabulary slips away so quickly after a cramming session.",
          },
          {
            type: "p",
            text: "When you only read, your brain does very little work, so it has no reason to strengthen the memory. The effort you avoid is exactly the effort that creates lasting learning. To learn vocabulary faster, you need study methods that force your brain to retrieve each word rather than simply look at it.",
          },
        ],
      },
      {
        id: "active-recall",
        heading: "Technique 1: Use active recall",
        blocks: [
          {
            type: "p",
            text: "Active recall means testing yourself — trying to produce a word's meaning or spelling from memory before checking the answer. Every time you successfully retrieve a word, the memory becomes stronger and faster to access. Researchers consistently find that active recall beats re-reading and highlighting by a wide margin, often doubling how much you remember after a delay.",
          },
          {
            type: "p",
            text: "In practice, this means covering the translation and quizzing yourself, or using a tool that asks you to type or choose the answer. Vocafy is built entirely around active recall: its Cards, typing, Multiple Choice and Test modes all ask you to produce the answer rather than passively review it. That small shift from reading to retrieving is the fastest single change you can make.",
          },
          {
            type: "ul",
            items: [
              "Always try to recall the word before revealing the answer.",
              "Type or say the answer out loud instead of just thinking 'I know that one'.",
              "Treat getting a word wrong as useful information, not failure — it shows you where to focus.",
            ],
          },
        ],
      },
      {
        id: "spaced-repetition",
        heading: "Technique 2: Space your practice over days",
        blocks: [
          {
            type: "p",
            text: "Spaced repetition is the practice of reviewing words at growing intervals — for example a day later, then three days later, then a week later. Each review just as you are about to forget a word produces a strong memory boost. The same total study time spread across several days produces dramatically better retention than one long block, an effect known as the spacing effect.",
          },
          {
            type: "p",
            text: "This is why starting early matters so much. If you have a vocabulary test in a week, ten minutes a day for seven days will beat seventy minutes the night before — and it will feel easier. Returning to your Vocafy word lists across the week lets the spacing effect do its work automatically, while progress tracking shows you which words still need another pass.",
          },
        ],
      },
      {
        id: "short-sessions",
        heading: "Technique 3: Study in short, frequent sessions",
        blocks: [
          {
            type: "p",
            text: "Long study marathons lead to fatigue and diminishing returns. Short sessions of ten to fifteen minutes keep your attention sharp and fit easily into the gaps in a school day — on the bus, between classes, or before dinner. Because Vocafy lives in your browser and on your phone, a word list is always a tap away, making these micro-sessions painless.",
          },
          {
            type: "p",
            text: "Frequency also reinforces spacing: several short sessions across a day and week naturally spread your practice. Aim for a small, consistent daily goal rather than an occasional heroic effort. Consistency is what turns a few minutes into a large, durable vocabulary over a term.",
          },
        ],
      },
      {
        id: "structure-a-session",
        heading: "How to structure a 15-minute session",
        blocks: [
          {
            type: "p",
            text: "A good session moves from easy familiarisation to harder recall. Here is a simple structure you can repeat with any word list:",
          },
          {
            type: "ol",
            items: [
              "Warm up (2 min): flip through the list in Cards mode to refresh the words.",
              "Build recognition (4 min): run a Multiple Choice round to start retrieving meanings.",
              "Strengthen recall (6 min): switch to Learn by typing so you produce each answer from memory.",
              "Check yourself (3 min): take a short Test and note which words you missed.",
            ],
          },
          {
            type: "p",
            text: "Finish by glancing at your progress so you know which words to prioritise next time. Over a few sessions, the hard words shrink to a handful and the list is genuinely learned — not just temporarily familiar.",
          },
        ],
      },
      {
        id: "weekly-routine",
        heading: "A simple weekly routine to learn vocabulary faster",
        blocks: [
          {
            type: "p",
            text: "Put the techniques together and a reliable routine emerges. On day one, create your word list and do a first session. On days two and three, run short recall and test sessions, focusing on the words you missed. Mid-week, review the whole list once. Toward the end of the week, take a full Test to confirm retention, then do a final light review the day before you need the words.",
          },
          {
            type: "p",
            text: "This rhythm uses active recall, spacing and short sessions without any extra time investment — it simply arranges the same effort more intelligently. Build a list in Vocafy, follow the routine, and you will learn vocabulary faster while remembering far more of it when it counts.",
          },
        ],
      },
    ],
    related: [
      { label: "10 Proven Vocabulary Learning Techniques", href: `${routes.blog}/vocabulary-learning-techniques` },
      { label: "Best Ways to Remember New Words", href: `${routes.blog}/best-ways-to-remember-new-words` },
      { label: "Vocabulary Learning with Vocafy", href: routes.vocabularyLearning },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────
  {
    slug: "vocabulary-learning-techniques",
    title: "10 Proven Vocabulary Learning Techniques",
    metaTitle: "10 Proven Vocabulary Learning Techniques That Actually Work",
    description:
      "Ten evidence-based vocabulary learning techniques — from active recall and spaced repetition to context, mnemonics and self-testing — explained for students.",
    excerpt:
      "Not all study methods are equal. These ten vocabulary learning techniques are backed by evidence and easy to apply with a vocabulary trainer like Vocafy.",
    datePublished: "2025-10-02",
    dateModified: "2026-06-11",
    readingTimeMinutes: 9,
    keywords: ["vocabulary learning techniques", "vocabulary practice", "learn vocabulary", "study techniques"],
    intro: [
      {
        type: "p",
        text: "There is no shortage of advice on how to study, but only a few techniques genuinely move the needle for vocabulary. The methods below are drawn from cognitive science and from how successful language learners actually work. You do not need to use all ten at once — pick a few, apply them consistently, and combine them with a vocabulary trainer that supports active practice. Each technique includes a quick note on how to put it into action with Vocafy.",
      },
    ],
    sections: [
      {
        id: "active-recall",
        heading: "1. Test yourself with active recall",
        blocks: [
          {
            type: "p",
            text: "The most important technique is active recall: retrieving a word from memory instead of re-reading it. Every successful recall strengthens the memory and makes the next one easier. Make self-testing the core of your practice rather than an afterthought. In Vocafy, the typing and Test modes turn any list into recall practice automatically, so you are always producing answers rather than reviewing them.",
          },
        ],
      },
      {
        id: "spaced-repetition",
        heading: "2. Space your reviews",
        blocks: [
          {
            type: "p",
            text: "Reviewing words at increasing intervals — a day, then several days, then a week — exploits the spacing effect and dramatically improves long-term retention. Cramming loads words into short-term memory that fades fast; spacing builds durable memory. Start early and revisit your lists across the week so each word gets reviewed just as it begins to fade.",
          },
        ],
      },
      {
        id: "learn-in-context",
        heading: "3. Learn words in context",
        blocks: [
          {
            type: "p",
            text: "Isolated words are harder to remember than words attached to meaning. Whenever you can, learn a word inside a short example sentence or phrase so you grasp how it is actually used. Context gives your brain extra hooks to retrieve the word later and helps you avoid the classic mistake of knowing a translation but not knowing when to use it.",
          },
          {
            type: "ul",
            items: [
              "Add a short example sentence to the definition side of a word list.",
              "Group related words together so they reinforce one another.",
              "Notice the word in your reading and recall its meaning on the spot.",
            ],
          },
        ],
      },
      {
        id: "mnemonics",
        heading: "4. Use mnemonics for stubborn words",
        blocks: [
          {
            type: "p",
            text: "Some words simply refuse to stick. For these, a mnemonic — a vivid mental image or a sound-alike link between the word and its meaning — can create an instant, memorable hook. Mnemonics take a moment to invent but can lock in a difficult word that has resisted plain repetition. Reserve them for your hardest few words rather than every entry.",
          },
        ],
      },
      {
        id: "interleaving",
        heading: "5. Mix lists instead of blocking",
        blocks: [
          {
            type: "p",
            text: "Interleaving means mixing different words or topics in a session rather than drilling one block to perfection before moving on. It feels harder, but that difficulty is productive: switching forces your brain to retrieve each answer fresh. Combine a few smaller lists, or revisit older words alongside new ones, so practice never becomes autopilot.",
          },
        ],
      },
      {
        id: "say-it-write-it",
        heading: "6. Say it and write it",
        blocks: [
          {
            type: "p",
            text: "Engaging more than one sense strengthens memory. Saying a word aloud adds sound to sight, and writing or typing it adds a motor trace. This is why Vocafy's Learn by typing mode is so effective — physically producing the spelling reinforces the word more than recognising it. For vocabulary you will need to write in an exam, always practise by typing.",
          },
        ],
      },
      {
        id: "focus-weak-words",
        heading: "7. Spend time on weak words, not easy ones",
        blocks: [
          {
            type: "p",
            text: "It is tempting to review words you already know because it feels good, but it is inefficient. The fastest progress comes from concentrating on the words you keep getting wrong. Vocafy's learn-and-correct flow brings missed words back automatically, and progress tracking shows exactly where your weak spots are, so your time goes where it matters most.",
          },
        ],
      },
      {
        id: "short-daily-sessions",
        heading: "8. Study a little every day",
        blocks: [
          {
            type: "p",
            text: "Short daily sessions beat occasional long ones. Ten to fifteen focused minutes a day keeps words fresh, reinforces spacing, and is sustainable over a whole term. Set a small daily goal and protect it. Because Vocafy works on your phone, you can hit that goal in spare moments without sitting down at a desk.",
          },
        ],
      },
      {
        id: "test-conditions",
        heading: "9. Practise under test-like conditions",
        blocks: [
          {
            type: "p",
            text: "Practice resembles performance. If your exam asks you to write translations from memory, practise the same way rather than only recognising words. Vocafy's Test mode removes hints and checks a full list at once, simulating exam conditions and triggering the testing effect, where being assessed itself strengthens memory. Run a test a day or two before the real thing to build confidence and surface weak words.",
          },
        ],
      },
      {
        id: "track-progress",
        heading: "10. Track your progress and stay consistent",
        blocks: [
          {
            type: "p",
            text: "Finally, measure what you are doing. Tracking progress turns studying into a clear goal and keeps motivation high as you watch mastered words accumulate. It also tells you objectively when a list is learned, so you neither stop too early nor waste time over-studying. Consistency plus measurement is what compounds these techniques into a large, reliable vocabulary.",
          },
        ],
      },
    ],
    related: [
      { label: "How to Learn Vocabulary Faster", href: `${routes.blog}/how-to-learn-vocabulary-faster` },
      { label: "Vocabulary Learning for Exam Preparation", href: `${routes.blog}/vocabulary-for-exam-preparation` },
      { label: "Vocabulary Test & Practice", href: routes.vocabularyTest },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────
  {
    slug: "best-ways-to-remember-new-words",
    title: "Best Ways to Remember New Words",
    metaTitle: "Best Ways to Remember New Words (and Stop Forgetting Them)",
    description:
      "The best ways to remember new words: retrieval practice, spacing, context, multisensory learning and review. A clear guide to making vocabulary stick.",
    excerpt:
      "Learning a word once is easy; remembering it is the hard part. These are the best ways to remember new words so they stay in your long-term memory.",
    datePublished: "2025-10-20",
    dateModified: "2026-06-11",
    readingTimeMinutes: 8,
    keywords: ["remember new words", "memorise vocabulary", "vocabulary retention", "learn vocabulary"],
    intro: [
      {
        type: "p",
        text: "Forgetting is normal. Without review, we lose much of what we learn within days — a pattern psychologists describe as the forgetting curve. The encouraging part is that forgetting is predictable, which means it can be defeated with the right habits. This guide gathers the best, most reliable ways to remember new words, so the vocabulary you study actually stays with you when you need it.",
      },
    ],
    sections: [
      {
        id: "forgetting-curve",
        heading: "Understand the forgetting curve",
        blocks: [
          {
            type: "p",
            text: "When you learn a new word, the memory begins to fade almost immediately unless something reinforces it. Each well-timed review flattens this curve, so the word fades more slowly and is eventually retained for the long term. The key insight is that you do not need endless study — you need a few reviews placed at the right moments. Everything below is a way to make those reviews more powerful or better timed.",
          },
        ],
      },
      {
        id: "retrieval-practice",
        heading: "Remember by retrieving, not reviewing",
        blocks: [
          {
            type: "p",
            text: "The strongest way to cement a word is to retrieve it from memory. Each time you successfully recall a word, you strengthen the path to it; even a failed attempt followed by checking the answer helps more than re-reading. This is retrieval practice, and it is the engine behind effective vocabulary learning.",
          },
          {
            type: "p",
            text: "Make every study session an act of recall. Cover the answer and quiz yourself, or let Vocafy do it for you with typing, Multiple Choice and Test modes. The slight discomfort of trying to remember is the feeling of learning actually happening.",
          },
        ],
      },
      {
        id: "space-reviews",
        heading: "Space your reviews to beat forgetting",
        blocks: [
          {
            type: "p",
            text: "Timing your reviews matters as much as doing them. Reviewing a word just as you are about to forget it produces the biggest memory gain. A simple schedule — review after one day, then three, then a week, then two weeks — keeps words alive with minimal effort. Returning to your Vocafy lists across days rather than in a single sitting builds this spacing in naturally.",
          },
          {
            type: "ul",
            items: [
              "First review: the day after you learn a word.",
              "Second review: a few days later.",
              "Later reviews: stretch the gap to a week, then longer, as the word becomes secure.",
            ],
          },
        ],
      },
      {
        id: "context-and-meaning",
        heading: "Anchor words to meaning and context",
        blocks: [
          {
            type: "p",
            text: "Words tied to meaning are easier to remember than words floating alone. Learn new vocabulary inside an example sentence, connect it to a related word you already know, or picture a concrete image of what it describes. These connections give your brain multiple routes to retrieve the word later, so even if one path fails, another succeeds.",
          },
        ],
      },
      {
        id: "multisensory",
        heading: "Engage more than one sense",
        blocks: [
          {
            type: "p",
            text: "Memory strengthens when several senses are involved. Read the word, say it aloud, and write or type it. The motor act of typing and the sound of saying the word add extra traces that make recall easier. For words you must spell correctly, typing practice is essential — recognising a word is no guarantee you can reproduce it. Vocafy's typing mode makes this part of normal practice.",
          },
        ],
      },
      {
        id: "sleep-and-consistency",
        heading: "Use sleep and consistency to your advantage",
        blocks: [
          {
            type: "p",
            text: "Memory consolidation happens largely during sleep, so studying a little each day and sleeping on it beats one long cram. A short review before bed, followed by a quick check the next morning, is a remarkably effective pattern. Consistency compounds: a steady daily habit of recall and spaced review will, over weeks, build a vocabulary that feels effortless to remember.",
          },
          {
            type: "p",
            text: "Put simply, the best way to remember new words is to retrieve them, space the retrievals, anchor them in meaning, involve several senses, and keep at it daily. A vocabulary trainer like Vocafy turns each of these principles into a few minutes of practice you can actually sustain.",
          },
        ],
      },
    ],
    related: [
      { label: "How to Learn Vocabulary Faster", href: `${routes.blog}/how-to-learn-vocabulary-faster` },
      { label: "10 Proven Vocabulary Learning Techniques", href: `${routes.blog}/vocabulary-learning-techniques` },
      { label: "Language Learning with Vocafy", href: routes.languageLearning },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────
  {
    slug: "vocabulary-for-exam-preparation",
    title: "Vocabulary Learning for Exam Preparation",
    metaTitle: "Vocabulary Learning for Exam Preparation: A Step-by-Step Plan",
    description:
      "A step-by-step plan for vocabulary exam preparation: build lists, practise with active recall, take vocabulary tests and revise efficiently before the exam.",
    excerpt:
      "Exams reward preparation, not panic. Here is a calm, step-by-step plan for learning and revising vocabulary so you walk into your test genuinely ready.",
    datePublished: "2025-11-08",
    dateModified: "2026-06-11",
    readingTimeMinutes: 9,
    keywords: ["vocabulary exam preparation", "revise vocabulary", "vocabulary test", "exam vocabulary"],
    intro: [
      {
        type: "p",
        text: "Vocabulary is one of the most test-friendly things you can study, because the material is finite and clearly defined: you know roughly which words could appear, and your job is to make sure you can recall them under pressure. That makes a calm, structured plan far more valuable than last-minute panic. This guide walks through preparing vocabulary for an exam from start to finish — building your lists, practising effectively, testing yourself, and revising in the final days.",
      },
    ],
    sections: [
      {
        id: "start-early",
        heading: "Start early and plan backwards",
        blocks: [
          {
            type: "p",
            text: "The biggest predictor of exam success in vocabulary is starting early enough to space your practice. Look at your exam date and plan backwards. Even one or two weeks of short daily sessions will outperform a single long night of cramming, because spaced practice produces far stronger retention. Mark a small daily slot in your schedule and treat it as fixed.",
          },
        ],
      },
      {
        id: "build-lists",
        heading: "Build focused word lists from your material",
        blocks: [
          {
            type: "p",
            text: "Gather the vocabulary that could appear on the exam from your textbook, class notes and past papers, and turn it into word lists. Keep individual lists fairly short — around 15 to 25 words — so each is learnable in a few sessions. Creating the list is itself a first exposure to the words, and organising them by topic helps related words reinforce each other.",
          },
          {
            type: "ul",
            items: [
              "Pull words from chapter summaries, vocabulary boxes and past exam questions.",
              "Split large topics into several smaller, focused lists.",
              "Add a short example or note for words whose usage is tricky.",
            ],
          },
        ],
      },
      {
        id: "practise-with-recall",
        heading: "Practise with active recall, not re-reading",
        blocks: [
          {
            type: "p",
            text: "Once your lists exist, practise them with methods that make you retrieve each word. Start with Cards or Multiple Choice to build familiarity, then move to Learn by typing so you produce the answers from memory — especially important if the exam requires written translations. Vocafy's learn-and-correct flow automatically repeats the words you miss, concentrating your effort exactly where it is needed.",
          },
        ],
      },
      {
        id: "test-yourself",
        heading: "Test yourself under exam conditions",
        blocks: [
          {
            type: "p",
            text: "Testing is not just a way to measure progress — it is one of the most powerful ways to build it. Use Vocafy's Test mode to run through a whole list without hints, mirroring the exam. The act of being tested strengthens memory through the testing effect, and the results show you precisely which words still need work. Schedule a full test a few days before the exam, and another the day before.",
          },
        ],
      },
      {
        id: "target-weak-words",
        heading: "Target your weak words in the final days",
        blocks: [
          {
            type: "p",
            text: "As the exam approaches, stop spreading your time evenly and concentrate on the words you keep missing. Your progress data makes these easy to find. A short, focused session on twenty stubborn words is worth more in the final stretch than another pass over vocabulary you already know cold. Keep these sessions short to stay fresh and avoid burnout.",
          },
        ],
      },
      {
        id: "final-revision",
        heading: "Revise smartly the day before and the morning of",
        blocks: [
          {
            type: "p",
            text: "The night before, do one light review of your lists and a final short test — then stop and sleep. Cramming late tends to increase anxiety and disrupt the sleep your memory needs to consolidate. On exam morning, a brief, calm run through your weakest words is enough to bring them to the front of your mind without exhausting yourself.",
          },
          {
            type: "ol",
            items: [
              "Two weeks out: build lists and begin daily practice.",
              "One week out: rotate through all lists with typing and short tests.",
              "Final days: focus on weak words and take full tests.",
              "Day before: one light review plus a final test, then rest.",
            ],
          },
        ],
      },
      {
        id: "stay-calm",
        heading: "Manage nerves and trust your preparation",
        blocks: [
          {
            type: "p",
            text: "A structured plan does more than build memory — it builds confidence. When you have practised with recall, tested yourself under realistic conditions and watched your progress climb, you walk in knowing you are ready rather than hoping you are. That calm is worth real marks. Build your lists in Vocafy, follow the plan, and let consistent, evidence-based practice carry you through exam day.",
          },
        ],
      },
    ],
    related: [
      { label: "How to Learn Vocabulary Faster", href: `${routes.blog}/how-to-learn-vocabulary-faster` },
      { label: "Best Ways to Remember New Words", href: `${routes.blog}/best-ways-to-remember-new-words` },
      { label: "Vocabulary Test & Practice", href: routes.vocabularyTest },
    ],
  },
]

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug)
}
