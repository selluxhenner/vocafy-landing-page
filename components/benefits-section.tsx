import { GraduationCap, Zap, Target, TrendingUp } from "lucide-react"
import { Reveal, RevealGroup, RevealItem } from "@/components/reveal"

export function BenefitsSection() {
  const benefits = [
    {
      icon: GraduationCap,
      title: "Get better grades",
      description: "Train effectively for tests and exams with proven methods that actually stick.",
    },
    {
      icon: Zap,
      title: "Learn faster",
      description: "Smart learning modes adapt to your pace, so you master vocabulary in record time.",
    },
    {
      icon: Target,
      title: "Learn & correct",
      description: "Our learn-and-correct flow reinforces mistakes for long-term retention and deep understanding.",
    },
    {
      icon: TrendingUp,
      title: "Find what works for you",
      description: "Explore different learning methods and test which one fits your study style best.",
    },
  ]

  return (
    <section id="benefits" className="relative py-24 md:py-28">
      <div className="container mx-auto px-4">
        <Reveal direction="up" className="mx-auto mb-14 max-w-2xl text-center">
          <span className="eyebrow">Why Vocafy</span>
          <h2 className="font-display mt-4 text-4xl font-semibold text-white md:text-5xl">
            Built to make vocabulary stick
          </h2>
          <p className="mt-4 text-lg text-gray-400">Why learning with Vocafy works better than traditional apps.</p>
        </Reveal>

        <RevealGroup className="grid gap-6 md:grid-cols-2">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <RevealItem key={index} className="glass glass-hover p-7">
                <div className="flex items-start gap-5">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
                    <Icon className="h-6 w-6 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{benefit.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-gray-400">{benefit.description}</p>
                  </div>
                </div>
              </RevealItem>
            )
          })}
        </RevealGroup>
      </div>
    </section>
  )
}
