import { Reveal, RevealGroup, RevealItem } from "@/components/reveal"

export function StatsSection() {
  const stats = [
    {
      number: "80+",
      label: "Word lists",
      description: "Carefully organized vocabulary lists covering multiple subjects and learning levels.",
    },
    {
      number: "67+",
      label: "Registered Users",
      description: "Students actively using Vocafy to learn, practice, and test their vocabulary.",
    },
    {
      number: "2000+",
      label: "Words learned",
      description: "Vocabulary words successfully studied and reviewed through the platform.",
    },
  ]

  return (
    <section id="stats" className="relative py-24 md:py-28">
      <div className="container mx-auto px-4">
        <Reveal direction="up" className="mx-auto mb-14 max-w-2xl text-center">
          <span className="eyebrow">By the numbers</span>
          <h2 className="font-display mt-4 text-4xl font-semibold text-white md:text-5xl">
            Growing, one word at a time
          </h2>
        </Reveal>

        <RevealGroup className="grid gap-6 md:grid-cols-3">
          {stats.map((stat, index) => (
            <RevealItem key={index} className="glass glass-hover group relative overflow-hidden p-8 text-center">
              <div className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
              <div className="font-display text-6xl font-semibold text-gradient">{stat.number}</div>
              <div className="mt-3 text-lg font-semibold text-white">{stat.label}</div>
              <p className="mt-3 text-sm leading-relaxed text-gray-400">{stat.description}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
