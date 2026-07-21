import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/reveal"
import Link from "next/link"

export function StorySection() {
  return (
    <section className="relative overflow-hidden py-24 md:py-28">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Left content */}
          <Reveal direction="right" className="space-y-6">
            <span className="eyebrow">Our why</span>

            <h2 className="font-display text-4xl font-semibold leading-tight text-white md:text-5xl">
              Unlock your learning potential
            </h2>

            <div className="space-y-4 leading-relaxed text-gray-400">
              <p>
                Over <span className="font-semibold text-white">60% of students</span> feel that traditional learning
                apps don't match the way they actually learn. Most platforms are stuck in the past, making studying
                tedious and uninspiring.
              </p>
              <p>
                While technology races ahead, learning tools stand still — forcing students into outdated methods.
                Vocafy changes that with a modern, engaging experience that makes vocabulary learning effective and
                genuinely enjoyable.
              </p>
            </div>

            <Link href="https://app.vocafy.ch/wordlists">
              <Button
                size="lg"
                className="h-12 rounded-full bg-cyan-500 px-8 font-semibold text-black hover:bg-cyan-400"
              >
                Try it now
              </Button>
            </Link>
          </Reveal>

          {/* Right content - Image with stat overlay */}
          <Reveal direction="left" delay={0.1} className="relative">
            <div className="absolute inset-0 scale-95 rounded-3xl bg-blue-500/20 blur-[80px]" />
            <div className="glass relative overflow-hidden p-0">
              <img
                src="/study_background1.jpg"
                alt="Students studying and learning vocabulary online with Vocafy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center gap-4 rounded-2xl border border-white/10 bg-black/50 p-4 backdrop-blur-md">
                <div className="font-display text-3xl font-semibold text-gradient">60%</div>
                <p className="text-sm text-gray-300">of students want a more modern way to learn vocabulary.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
