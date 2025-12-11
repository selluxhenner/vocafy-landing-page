import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link";

export function FeaturesSection() {
  const leftFeatures = [
    {
      title: "Save your progress",
      description: "Save your progress and continue exactly where you stopped last time.",
    },
    {
      title: "Overview about your current lernsets",
      description: "Learn lernsets made by you, by your friends or by other users – all in one simple overview.",
    },
  ]

  const rightFeatures = [
    {
      title: "Learn more about the app",
      description: "Discover all features and learning modes available in Vocafy to maximize your learning potential.",
    },
    {
      title: "Make your own Lernsets",
      description: "Create your own lernsets with our integrated lernset creator and share them with friends.",
    },
  ]

  return (
    <section id="features" className="py-20 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-3 gap-12 items-center mb-12">
          {/* Left features */}
          <div className="space-y-6">
            {leftFeatures.map((feature, index) => (
              <div
                key={index}
                className="bg-gray-900/50 backdrop-blur-sm border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-500/50 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center">
                    <Check className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Center - Phone mockup */}
          <div className="relative flex justify-center">
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-cyan-500/30 blur-[60px]" />

              <div className="relative w-[280px] h-[560px] bg-gradient-to-br from-gray-900 to-black border-4 border-gray-800 rounded-[2.5rem] p-3 shadow-2xl">
                <div className="w-full h-full bg-black rounded-[2rem] overflow-hidden">
                  <img
                    src="/app2.jpeg"
                    alt="Vocafy Learning Modes"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right features */}
          <div className="space-y-6">
            {rightFeatures.map((feature, index) => (
              <div
                key={index}
                className="bg-gray-900/50 backdrop-blur-sm border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-500/50 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center">
                    <Check className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
              <Link href="https://app.vocafy.ch/wordlists">
          <Button size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-black font-semibold px-8">
            Test now
          </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
