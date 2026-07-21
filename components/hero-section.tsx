import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { WordCard } from "@/components/word-card"
import { Reveal } from "@/components/reveal"
import Link from "next/link"

export function HeroSection() {
  return (
    <section id="overview" className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16">
      {/* Background: ambient glow + hairline grid */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-500/20 blur-[130px]" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 translate-x-1/2 rounded-full bg-blue-600/15 blur-[130px]" />
        <div className="bg-grid absolute inset-0" />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Left content */}
<div className="space-y-8">
  <Reveal direction="right" delay={0}>
    <span className="eyebrow">Vocabulary, the way it should feel</span>
  </Reveal>

  <Reveal direction="right" delay={0.1}>
    <h1 className="font-display text-5xl font-semibold leading-[1.05] text-white sm:text-6xl md:text-7xl">
      Master the <span className="text-gradient italic">vocabulary</span> that matters.
    </h1>
  </Reveal>

  <Reveal direction="right" delay={0.2}>
    <p className="max-w-xl text-lg leading-relaxed text-gray-400">
      Traditional vocabulary apps feel like a chore. Vocafy is a free vocabulary trainer that turns
      learning into a fast, focused ritual — build your own word lists, practice with smart modes, test
      yourself, and remember more in less time.
    </p>
  </Reveal>

  <Reveal direction="right" delay={0.3}>
    <div className="flex flex-wrap items-center gap-4">
      <Link href="https://app.vocafy.ch/wordlists">
        <Button
          size="lg"
          className="group h-12 gap-2 rounded-full bg-cyan-500 px-7 font-semibold text-black hover:bg-cyan-400"
        >
          Start learning free
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Button>
      </Link>
      <Link href="https://app.vocafy.ch/">
        <Button
          size="lg"
          variant="outline"
          className="h-12 rounded-full border-white/15 bg-white/[0.02] px-7 text-white hover:bg-white/[0.06] hover:text-white"
        >
          See the app
        </Button>
      </Link>
    </div>
  </Reveal>

  <Reveal direction="right" delay={0.4}>
    <div className="flex items-center gap-3 pt-2 text-sm text-gray-500">
      <Sparkles className="h-4 w-4 text-cyan-400" />
      Free to use · No credit card · Built for students
    </div>
  </Reveal>
</div>

          {/* Right content - Phone mockup wrapped in floating word cards */}
          <Reveal direction="left" delay={0.15} className="relative flex justify-center">
            <div className="relative">
              {/* Glow behind phone */}
              <div className="absolute inset-0 scale-110 rounded-full bg-cyan-500/25 blur-[90px]" />

              {/* Phone mockup */}
              <div className="relative h-[600px] w-[300px] rotate-3 rounded-[3rem] border-[6px] border-gray-800 bg-gradient-to-br from-gray-900 to-black p-2 shadow-2xl transition-transform duration-500 hover:rotate-0">
                <div className="h-full w-full overflow-hidden rounded-[2.5rem] bg-black">
                  <img
                    src="/app1.jpeg"
                    alt="Vocafy vocabulary learning app showing a word list on a phone"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* Floating word cards */}
              <div className="absolute -left-36 top-12 hidden w-52 animate-float-slow sm:block">
                <WordCard pair="EN → DE" term="Eloquent" phonetic="/ˈel.ə.kwənt/" pos="adj." translation="wortgewandt, redegewandt" />
              </div>
              <div className="absolute -right-22 top-1/2 hidden w-52 animate-float-slow delay-2 sm:block">
                <WordCard pair="EN → FR" term="Resilient" phonetic="/rɪˈzɪl.i.ənt/" pos="adj." translation="résilient, résistant" />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
