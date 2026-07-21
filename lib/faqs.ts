/**
 * Shared FAQ content. Consumed by the FAQ UI section, the landing pages and the
 * FAQPage JSON-LD structured data so rendered questions always match the schema
 * (Google penalises mismatches). Answers are written self-contained (80–150 words)
 * so AI answer engines (ChatGPT, Gemini, Claude, Perplexity) can quote them directly.
 */
export type FaqCategory =
  | "vocabulary-learning"
  | "vocabulary-tests"
  | "vocabulary-practice"
  | "flashcards"
  | "language-learning"
  | "exam-preparation"
  | "study-techniques"
  | "online-learning"
  | "product"

export interface Faq {
  question: string
  answer: string
  category: FaqCategory
}

export const faqs: Faq[] = [
  // ── Product ──────────────────────────────────────────────────────────────
  {
    question: "What is Vocafy?",
    answer:
      "Vocafy is a free online vocabulary learning platform built for students, schools and language learners. It lets you create custom word lists, practise them with several interactive learning modes, test yourself, and track your progress over time. Instead of passively re-reading a list, Vocafy uses active recall and repetition to move words into your long-term memory. You can study vocabulary for any subject or language, learn from lists made by friends and the community, and pick up exactly where you left off on any device. It is designed to make vocabulary learning faster, more focused and genuinely enjoyable.",
    category: "product",
  },
  {
    question: "Is Vocafy free to use?",
    answer:
      "Yes. Vocafy is currently free to use and we plan to keep the core experience free. You can create an account, build word lists, study with every learning mode, test yourself and track your progress without paying anything and without entering a credit card. We believe quality study tools should be accessible to every student, regardless of budget. A free account simply lets us save your word lists and progress so you can continue across sessions and devices. If we ever add optional premium features in the future, the everyday vocabulary learning that students rely on will stay free.",
    category: "product",
  },
  {
    question: "Do I need to create an account to use Vocafy?",
    answer:
      "You can explore Vocafy and browse public word lists without an account, but creating a free account is recommended because it unlocks the parts that make the platform useful. With an account, Vocafy saves your custom word lists, remembers your progress, and lets you continue exactly where you stopped on any device. It also lets you share lists with friends and learn from the community. Signing up takes less than a minute and requires no payment details. If you are a student preparing for a test, an account is the difference between starting from scratch each time and steadily building mastery of your vocabulary.",
    category: "product",
  },
  {
    question: "Which devices and platforms does Vocafy work on?",
    answer:
      "Vocafy is a web app, so it runs in any modern browser on desktop, laptop, tablet and mobile — Windows, macOS, Chromebook, iOS and Android included. There is nothing to install: you simply open the app at app.vocafy.ch and log in. Because your word lists and progress are stored with your account, you can start a study session on your laptop at home and continue on your phone on the bus. This flexibility makes it easy to fit vocabulary practice into small pockets of time throughout the day, which is one of the most effective ways to learn and retain new words.",
    category: "online-learning",
  },

  // ── Vocabulary learning ──────────────────────────────────────────────────
  {
    question: "How do I learn vocabulary effectively with Vocafy?",
    answer:
      "Start by creating or choosing a word list, then practise it with Vocafy's learning modes — Cards, Learn by typing, Test mode and Multiple Choice. The most effective approach is to study in short, frequent sessions rather than one long cram. Vocafy's learn-and-correct flow repeats the words you get wrong, which forces active recall and strengthens memory far more than re-reading. Aim for 10–15 minutes a day, review older lists regularly so spaced repetition can do its work, and use the typing mode for words you need to spell. Tracking your progress helps you focus your time on the words that still need attention.",
    category: "vocabulary-learning",
  },
  {
    question: "What is active recall and why does it help vocabulary learning?",
    answer:
      "Active recall is the practice of retrieving information from memory instead of simply reviewing it. When you try to remember a word's meaning before checking the answer, your brain strengthens the neural pathway to that word, making it easier to recall next time. Decades of learning research show active recall is one of the most powerful study techniques available. Vocafy is built around it: every learning and testing mode asks you to produce the answer — by typing, choosing or recalling — rather than passively reading. This is why studying with Vocafy feels more effortful than re-reading a list, and also why it leads to much stronger long-term retention.",
    category: "study-techniques",
  },
  {
    question: "How does repetition and spaced repetition work in Vocafy?",
    answer:
      "Repetition moves words from short-term to long-term memory, and spaced repetition makes that process efficient by reviewing words at increasing intervals. In Vocafy, the learn-and-correct flow brings back the words you answer incorrectly within the same session so you get extra practice exactly where you need it. By returning to your word lists across several days rather than cramming once, you let the spacing effect strengthen each word a little more each time. The result is that you spend less total time studying while remembering more. For best results, revisit a list a day later, then a few days later, then a week later.",
    category: "study-techniques",
  },
  {
    question: "How long does it take to learn a vocabulary list?",
    answer:
      "It depends on the length of the list and how familiar the words already are, but most students can learn a list of 20–30 words in two or three short sessions spread over a few days. Trying to memorise everything in one sitting feels productive but rarely sticks. A more reliable plan is to do a first pass with Cards or Multiple Choice to get familiar, switch to typing for the words you find hard, and then run a Test the next day to check retention. Vocafy's progress tracking shows which words are secure and which need another round, so you always know when a list is truly learned.",
    category: "vocabulary-learning",
  },
  {
    question: "Can I track my vocabulary learning progress?",
    answer:
      "Yes. Vocafy tracks your progress on every word list so you can see which words you have mastered and which still need work. This turns vague studying into a clear, measurable goal: instead of guessing whether you are ready for a test, you can look at your progress and know. Progress tracking also keeps motivation high, because watching the number of mastered words climb is genuinely satisfying. Practically, it lets you focus your limited study time on the words that are not yet secure rather than wasting effort on words you already know — one of the biggest efficiency gains in vocabulary learning.",
    category: "vocabulary-learning",
  },

  // ── Vocabulary practice & tests ──────────────────────────────────────────
  {
    question: "What learning and practice modes does Vocafy include?",
    answer:
      "Vocafy includes several practice modes so you can match how you study to how you will be tested. Cards let you flip through terms and translations for quick familiarisation. Learn by typing asks you to spell the answer, which is ideal for words you need to write correctly. Multiple Choice builds recognition and is great for a first pass on new words. Test mode simulates an exam by checking a whole list at once without hints. More modes such as Assign, Memory and Gravity are planned. Switching between modes keeps practice varied and engaging, and using typing and testing in particular drives the active recall that makes vocabulary stick.",
    category: "vocabulary-practice",
  },
  {
    question: "How does the vocabulary test mode work?",
    answer:
      "Vocafy's test mode runs through a whole word list and checks your answers without giving hints, simulating the conditions of a real vocabulary test. You produce each answer from memory, and at the end you see what you got right and wrong so you know exactly where to focus. This is far more useful than re-reading, because a test is itself a powerful form of active recall — the act of being tested strengthens memory, a phenomenon researchers call the testing effect. Use test mode a day or two before an exam to confirm you are ready, then revisit any words you missed with the typing or cards mode.",
    category: "vocabulary-tests",
  },
  {
    question: "Can I use Vocafy as a vocabulary quiz?",
    answer:
      "Yes. Multiple Choice and Test mode both work well as a vocabulary quiz. Multiple Choice gives you options to choose from, which is great for quick self-checks and for building recognition of new words. Test mode is stricter and asks you to recall the full answer, which better reflects a written exam. Because you can quiz yourself on any word list at any time, Vocafy makes self-assessment effortless — there is no need to find a partner or print worksheets. Regular low-stakes quizzing is one of the best-evidenced study techniques there is, and doing it inside Vocafy means every quiz also reinforces the words you are still learning.",
    category: "vocabulary-tests",
  },
  {
    question: "Are there vocabulary exercises for self-assessment?",
    answer:
      "Vocafy's learning modes double as vocabulary exercises you can use for self-assessment. After studying a list, run a Test or a Multiple Choice round to measure how much you actually remember, then check your progress to see which words are secure. Because the exercises are generated from your own word lists, they always match exactly what you need to learn — whether that is exam vocabulary, a language course chapter or technical terms for a subject. Self-assessment like this removes guesswork: you find your weak spots before a teacher or an exam does, and you can close those gaps with another focused round of practice.",
    category: "vocabulary-practice",
  },
  {
    question: "Can I take an online vocabulary test for free?",
    answer:
      "Yes. With a free Vocafy account you can take an online vocabulary test on any word list, as often as you like, at no cost. Just open a list and start Test mode — Vocafy checks your answers and shows your results immediately. Because the tests are built from your own lists, you can test yourself on exactly the vocabulary you need, whether for school, language learning or exam prep. Testing online has a real advantage over paper: results are instant, the words you miss are tracked automatically, and you can retake the test the next day to confirm the new words have stuck.",
    category: "vocabulary-tests",
  },
  {
    question: "How does Vocafy improve knowledge retention?",
    answer:
      "Vocafy improves retention by combining three evidence-based techniques: active recall, spaced repetition and testing. Every mode asks you to retrieve answers rather than re-read them, which strengthens memory. The learn-and-correct flow repeats the words you miss, and returning to lists across multiple days spaces your practice for durable learning. Test mode adds the testing effect, where being assessed itself improves recall. Progress tracking ties it together by directing your effort toward the words that are not yet secure. Compared with highlighting or re-reading a list — which feel productive but fade quickly — this approach keeps far more vocabulary in your long-term memory for exams and real use.",
    category: "study-techniques",
  },

  // ── Flashcards ───────────────────────────────────────────────────────────
  {
    question: "Does Vocafy have flashcards?",
    answer:
      "Yes. Vocafy's Cards mode is a digital flashcard system: you see a term, try to recall its translation or meaning, then flip to check. Digital flashcards have several advantages over paper ones — they are always with you on your phone, they never get lost, and Vocafy automatically tracks which cards you find difficult so you can focus on them. Flashcards are excellent for the first stage of learning new vocabulary, when you are building initial familiarity. Once the words feel familiar, switching to typing or test mode pushes you into stronger active recall, which is what ultimately moves the vocabulary into long-term memory.",
    category: "flashcards",
  },
  {
    question: "Are digital flashcards better than paper flashcards?",
    answer:
      "Both work, but digital flashcards in Vocafy offer practical advantages. They are always available on any device, so you can review during small gaps in your day. They cannot be lost or left at home, and you never spend time writing them out. Most importantly, Vocafy tracks your performance on each card and brings back the ones you struggle with, something paper cards cannot do on their own. Paper flashcards do have a small benefit — the act of writing can aid memory — so some students like to make a few by hand for the hardest words. For most vocabulary learning, though, digital cards are faster, more convenient and easier to keep reviewing consistently.",
    category: "flashcards",
  },

  // ── Word lists & language learning ───────────────────────────────────────
  {
    question: "Can anybody create a word list?",
    answer:
      "Yes — anybody with a free account can create new word lists tailored to their own learning needs. You add each term together with its translation or definition, give the list a name, and start studying immediately. You can also share your lists with friends or the wider community, and learn from lists other users have already made. This flexibility means Vocafy fits any subject: language vocabulary, exam terms, technical definitions or anything else you need to memorise. Creating your own list is also a learning step in itself, because deciding what to include and typing it out gives you a first, useful exposure to the material.",
    category: "language-learning",
  },
  {
    question: "Which languages can I learn vocabulary in?",
    answer:
      "Vocafy works with any language pair you add to a word list, so you are not limited to a fixed set of languages. It is commonly used for English, German and French vocabulary, but because you enter the term and its translation yourself, you can study Spanish, Italian, Latin or any other language just as easily. You can even use it for non-language vocabulary, such as biology terms or legal definitions, by treating the definition as the translation. This openness makes Vocafy a single home for all your vocabulary learning, whatever subjects or languages you are studying this term.",
    category: "language-learning",
  },
  {
    question: "Is Vocafy a good language learning platform?",
    answer:
      "Vocafy focuses on the vocabulary side of language learning, and it does that part very well. Building a strong vocabulary is one of the biggest factors in understanding and being understood in a new language, and Vocafy gives you the tools to do it efficiently: custom word lists, active-recall practice modes, testing and progress tracking. It pairs naturally with a grammar course or a class — you bring the vocabulary from your lessons into Vocafy and drill it until it sticks. If your goal is to expand and retain the words you need in another language, Vocafy is a focused, effective language learning tool for students.",
    category: "language-learning",
  },
  {
    question: "Can I share word lists with classmates or friends?",
    answer:
      "Yes. Vocafy lets you share the word lists you create with friends and classmates, and learn from lists made by other users. This is especially useful for a class studying the same material: one person can build the list and everyone can practise from it, saving time and making sure you are all learning the same vocabulary. Studying shared lists also adds a little friendly accountability, which helps you keep a consistent routine. Because lists live in your account, a list a classmate shares with you is always available across your devices, ready whenever you have a few minutes to practise.",
    category: "language-learning",
  },

  // ── Exam preparation & study techniques ──────────────────────────────────
  {
    question: "Can Vocafy help me prepare vocabulary for a test or exam?",
    answer:
      "Yes — Vocafy is built for exam preparation. Create a word list from your class material or textbook, drill it with the learning modes, and use Test mode to check yourself under exam-like conditions. Progress tracking shows which words are secure and which still need work, so you can target your revision in the days before the exam. The most reliable approach is to start early and study in short daily sessions rather than cramming the night before; spaced practice dramatically improves how much you remember on test day. Run a final Test the day before to confirm you are ready and to catch any last weak spots.",
    category: "exam-preparation",
  },
  {
    question: "What is the best way to revise vocabulary before an exam?",
    answer:
      "The best way to revise vocabulary is to combine spaced repetition with active testing rather than re-reading your list. Begin a week or more before the exam and study in short daily sessions; spacing your practice across days helps far more than one long cram. Use Vocafy's typing and test modes so you are recalling words from memory, not just recognising them, and let the learn-and-correct flow give extra practice on the words you miss. Check your progress to focus on weak words, and do a full Test the day before to confirm readiness. This approach takes less total time than cramming and leaves you far more confident on exam day.",
    category: "exam-preparation",
  },
  {
    question: "How can students study more productively?",
    answer:
      "Productive studying is less about hours and more about technique. The biggest wins come from active recall (testing yourself rather than re-reading), spaced repetition (spreading practice across days), and focusing effort on what you do not yet know. Short, regular sessions beat marathon cramming, and removing distractions makes the time you do spend count. Vocafy supports all of this: it turns your word lists into recall-based practice, repeats the words you miss, and tracks progress so you target weak spots. Set a small daily goal — even ten minutes — and study a little every day. Consistency plus the right techniques is how students learn more in less time.",
    category: "study-techniques",
  },
  {
    question: "How many words should I learn per day?",
    answer:
      "For most students, learning between 10 and 20 new words a day is a sustainable, effective target. Smaller daily batches are easier to absorb than large cramming sessions, and reviewing them over several days lets spaced repetition lock them in. The right number depends on the difficulty of the words and how much time you have, so it is fine to adjust. What matters more than the exact figure is consistency: a steady 15 words a day, reviewed regularly, will build a large vocabulary over a term. Vocafy makes this easy by letting you study short lists in a few minutes and tracking which words still need attention.",
    category: "vocabulary-learning",
  },
  {
    question: "Why is learning online with Vocafy better than a paper vocabulary list?",
    answer:
      "A paper list can only be read; Vocafy turns the same words into interactive practice that actually builds memory. Online, Vocafy can test you, tell you instantly whether you are right, repeat the words you miss, and track your progress so you know what to study next — none of which a paper list can do. It is also always with you on your phone, so you can practise in spare moments instead of needing your notebook. Paper has its place for quick note-taking, but for the repeated, recall-based practice that makes vocabulary stick, an online tool like Vocafy is both more effective and more convenient.",
    category: "online-learning",
  },
  {
    question: "Can I propose ideas or new learning methods?",
    answer:
      "Absolutely. Vocafy is actively developed and we genuinely welcome ideas and feedback from the people who use it. If there is a learning mode you would love to see, a feature that would make studying easier, or something that is not working the way you expect, reach out through our support channels and let us know. Several planned modes — such as Assign, Memory and Gravity — come directly from thinking about how students want to practise. Your suggestions help shape what we build next, so if you have a thought about how to make vocabulary learning better, we would like to hear it.",
    category: "product",
  },
]

/** Return the FAQs that belong to one or more categories, preserving order. */
export function faqsByCategory(...categories: FaqCategory[]): Faq[] {
  return faqs.filter((faq) => categories.includes(faq.category))
}
