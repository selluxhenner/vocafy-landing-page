import { Button } from "@/components/ui/button"
import Link from "next/link";

export function StorySection() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 text-cyan-400 text-sm font-semibold">
              <div className="w-2 h-2 rounded-full bg-cyan-400" />
              Why Vocafy?
            </div>

            <h2 className="text-4xl font-bold text-white leading-tight">Unlock Your Learning Potential with Vocafy</h2>

            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>
                Did you know that over 60% of students feel that traditional learning apps don't really match how they
                learn? Many platforms are stuck in the past, making studying tedious and uninspiring.
              </p>
              <p>
                In a world where technology is advancing rapidly, many learning platforms remain stagnant, forcing
                students into outdated methods. Vocafy changes that with a modern, engaging experience that makes
                vocabulary learning effective and enjoyable.
              </p>
            </div>

              <Link href="https://app.vocafy.ch/wordlists">
            <Button size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-black font-semibold px-8">
              Test now
            </Button>
            </Link>
          </div>

          {/* Right content - Image */}
          <div className="relative">
            <div className="absolute inset-0 bg-blue-500/20 blur-[80px]" />
            <div className="relative rounded-2xl overflow-hidden border border-cyan-500/20">
              <img src="/study_background1.jpg" alt="Learning Visualization" className="w-full h-auto" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
