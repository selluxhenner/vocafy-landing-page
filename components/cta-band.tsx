import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/reveal"
import { site } from "@/lib/site"

interface CtaBandProps {
  title?: string
  description?: string
  /** Primary button label */
  cta?: string
  /** Primary button destination */
  href?: string
}

/** Reusable "register for Vocafy" call-to-action band used on landing & blog pages. */
export function CtaBand({
  title = "Start learning vocabulary for free",
  description = "Create your free Vocafy account, build your first word list and start practising in minutes. No credit card, no catch.",
  cta = "Create your free account",
  href = `${site.appUrl}/wordlists`,
}: CtaBandProps) {
  return (
    <section className="relative py-20">
      <div className="container mx-auto px-4">
        <Reveal direction="up" className="glass relative mx-auto max-w-3xl overflow-hidden p-10 text-center md:p-14">
          <div className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-48 w-48 rounded-full bg-cyan-500/20 blur-[80px]" />
          <div className="relative">
            <h2 className="font-display text-3xl font-semibold text-white md:text-4xl">{title}</h2>
            <p className="mx-auto mt-4 max-w-xl text-gray-400">{description}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href={href}>
                <Button
                  size="lg"
                  className="group h-12 gap-2 rounded-full bg-cyan-500 px-8 font-semibold text-black hover:bg-cyan-400"
                >
                  {cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Button>
              </Link>
              <Link href={site.appUrl}>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 rounded-full border-white/15 bg-white/[0.02] px-8 text-white hover:bg-white/[0.06] hover:text-white"
                >
                  Explore the app
                </Button>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
