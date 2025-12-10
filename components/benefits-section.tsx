import { Button } from "@/components/ui/button"
import { GraduationCap, Zap, Target, TrendingUp } from "lucide-react"

export function BenefitsSection() {
  const benefits = [
    {
      icon: GraduationCap,
      title: "Get better grades by learning with Vocafy",
      description:
        "Vocafy helps students train effectively for tests and exams with proven learning methods that work.",
    },
    {
      icon: Zap,
      title: "Learn faster, better and train for your test",
      description: "Our advanced learning algorithms adapt to your pace, helping you master vocabulary in record time.",
    },
    {
      icon: Target,
      title: "Learn with our complicated learn & correct process",
      description: "Our unique learn and correct methodology ensures long-term retention and deep understanding.",
    },
    {
      icon: TrendingUp,
      title: "Explore different lernmethods and test what works best for you",
      description: "Our team is here to assist you if there is any problem with your Lernprogress or Wordlists.",
    },
  ]

  return (
    <section id="benefits" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Learn Benefits</h2>
          <p className="text-lg text-gray-400">Why learning with Vocafy works better than traditional apps</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <div key={index} className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative bg-gray-900/50 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-6 hover:border-cyan-500/50 transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20">
                      <Icon className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-2">{benefit.title}</h3>
                      <p className="text-sm text-gray-400 leading-relaxed">{benefit.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="text-center">
          <Button size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-black font-semibold px-8">
            Test now
          </Button>
        </div>
      </div>
    </section>
  )
}
