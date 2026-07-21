import { Button } from "@/components/ui/button"
import { Instagram } from "lucide-react"
import { Reveal } from "@/components/reveal"
import Link from "next/link"

export function InstagramSection() {
  return (
    <section className="relative py-24 md:py-28">
      <div className="container mx-auto px-4">
        <div className="glass relative overflow-hidden p-8 md:p-14">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-500/15 blur-[90px]" />
          <div className="relative grid items-center gap-10 md:grid-cols-2">
            {/* Left content */}
            <Reveal direction="right" className="space-y-6">
              <span className="eyebrow">Get connected</span>

              <h2 className="font-display text-3xl font-semibold text-white md:text-4xl">Follow us on Instagram</h2>

              <p className="leading-relaxed text-gray-400">
                Don't miss any updates or new features. Join our community and stay connected with the latest
                vocabulary learning tips and tricks.
              </p>

              <p className="font-mono text-sm text-cyan-400">#LearnWithVocafy #VocafyAdventure</p>

              <Link href="https://instagram.com/vocafy_app">
                <Button
                  size="lg"
                  className="h-12 gap-2 rounded-full bg-cyan-500 px-7 font-semibold text-black hover:bg-cyan-400"
                >
                  <Instagram className="h-5 w-5" />
                  Visit our account
                </Button>
              </Link>
            </Reveal>

            {/* Right content - Visual element */}
            <Reveal direction="left" delay={0.1} className="relative flex justify-center">
              <div className="relative h-64">
                <div className="absolute inset-0 rounded-full bg-cyan-500/20 blur-[60px]" />
                <div className="relative h-full w-full overflow-hidden rounded-[2rem] border-4 border-cyan-400/30">
                  <img
                    src="/instagram1.png"
                    alt="Vocafy vocabulary learning app on Instagram"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
