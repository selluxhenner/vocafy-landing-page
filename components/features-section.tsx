import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/reveal"
import Link from "next/link"

export function FeaturesSection() {
  const leftFeatures = [
    {
      title: "Save your progress",
      description: "Pick up exactly where you left off — your progress is always saved, on every device.",
    },
    {
      title: "All your lists in one place",
      description: "Lists made by you, your friends or the community — all in a single, clear overview.",
    },
  ]

  const rightFeatures = [
    {
      title: "Learn your way",
      description: "Explore every learning mode Vocafy offers and find the one that fits how you study.",
    },
    {
      title: "Build your own lists",
      description: "Create custom word lists with the built-in editor and share them with friends.",
    },
  ]

  const FeatureCard = ({
    title,
    description,
    direction,
    delay,
  }: {
    title: string
    description: string
    direction: "left" | "right"
    delay: number
  }) => (
    <Reveal direction={direction} delay={delay} className="glass glass-hover p-6">
      <div className="flex items-start gap-4">
        <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
          <Check className="h-4 w-4 text-cyan-400" />
        </div>
        <div>
          <h3 className="font-semibold text-white">{title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-gray-400">{description}</p>
        </div>
      </div>
    </Reveal>
  )

  return (
    <section id="features" className="relative overflow-hidden py-24 md:py-28">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-500/10 blur-[110px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <Reveal direction="up" className="mx-auto mb-14 max-w-2xl text-center">
          <span className="eyebrow">Everything you need</span>
          <h2 className="font-display mt-4 text-4xl font-semibold text-white md:text-5xl">
            A study tool that gets out of your way
          </h2>
        </Reveal>

        <div className="mb-12 grid items-center gap-10 lg:grid-cols-3">
          {/* Left features */}
          <div className="space-y-6">
            {leftFeatures.map((feature, index) => (
              <FeatureCard key={index} {...feature} direction="right" delay={index * 0.1} />
            ))}
          </div>

          {/* Center - Phone mockup */}
          <Reveal direction="up" className="relative flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 scale-110 rounded-full bg-cyan-500/25 blur-[70px]" />
              <div className="relative h-[560px] w-[280px] rounded-[2.5rem] border-[6px] border-gray-800 bg-gradient-to-br from-gray-900 to-black p-2 shadow-2xl">
                <div className="h-full w-full overflow-hidden rounded-[2rem] bg-black">
                  <img
                    src="/app2.jpeg"
                    alt="Vocafy vocabulary trainer showing learning and testing modes"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right features */}
          <div className="space-y-6">
            {rightFeatures.map((feature, index) => (
              <FeatureCard key={index} {...feature} direction="left" delay={index * 0.1} />
            ))}
          </div>
        </div>

        <Reveal direction="up" className="text-center">
          <Link href="https://app.vocafy.ch/create">
            <Button
              size="lg"
              className="h-12 rounded-full bg-cyan-500 px-8 font-semibold text-black hover:bg-cyan-400"
            >
              Try it now
            </Button>
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
