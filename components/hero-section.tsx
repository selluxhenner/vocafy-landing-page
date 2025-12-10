import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section id="overview" className="relative min-h-screen flex items-center pt-20">
      {/* Background gradient effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8">
            <div className="inline-block">
              <p className="text-xs uppercase tracking-wider text-cyan-400 mb-4">Vocabulary Learning App</p>
              <div className="text-5xl md:text-6xl font-bold mb-4">
                <span className="text-cyan-400">VOC</span>
                <span className="text-white">A</span>
                <span className="text-cyan-400">FY</span>
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                Feeling stuck with traditional vocabulary apps?
              </h1>
              <p className="text-lg text-gray-400 leading-relaxed">
                It's time for a change! Vocafy's innovative platform helps you learn faster with a dynamic, engaging
                experience. Master vocabulary with modern learning methods designed for students.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-black font-semibold px-8">
                Test it out now
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 bg-transparent"
              >
                Overview
              </Button>
            </div>
          </div>

          {/* Right content - Phone mockup */}
          <div className="relative flex justify-center">
            <div className="relative">
              {/* Glow effect behind phone */}
              <div className="absolute inset-0 bg-cyan-500/30 blur-[80px] scale-110" />

              {/* Phone mockup */}
              <div className="relative w-[300px] h-[600px] bg-gradient-to-br from-gray-900 to-black border-4 border-gray-800 rounded-[3rem] p-4 shadow-2xl transform rotate-6 hover:rotate-0 transition-transform duration-500">
                <div className="w-full h-full bg-black rounded-[2.5rem] overflow-hidden">
                  <img
                    src="/vocafy-app-home-screen-with-hexagon-buttons.jpg"
                    alt="Vocafy App Interface"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
