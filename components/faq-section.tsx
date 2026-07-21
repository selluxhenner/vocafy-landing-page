import { Reveal } from "@/components/reveal"
import { FaqAccordion } from "@/components/faq-accordion"
import { faqs } from "@/lib/faqs"

export function FaqSection() {
  return (
    <section id="questions" className="relative overflow-hidden py-24 md:py-28">
      <div className="absolute right-0 top-1/2 h-96 w-96 -translate-y-1/2 opacity-20">
        <div className="h-full w-full bg-gradient-to-br from-cyan-500 to-blue-500 blur-[100px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="mx-auto max-w-3xl">
          <Reveal direction="up" className="mb-12 text-center">
            <span className="eyebrow">Good to know</span>
            <h2 className="font-display mt-4 text-4xl font-semibold text-white md:text-5xl">
              Frequently asked questions
            </h2>
            <p className="mt-4 text-gray-400">
              Everything about vocabulary learning, practice, tests and studying with Vocafy.
            </p>
          </Reveal>

          <Reveal direction="up" delay={0.1}>
            <FaqAccordion faqs={faqs.slice(0, 8)} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
