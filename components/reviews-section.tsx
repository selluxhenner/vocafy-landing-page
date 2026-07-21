import { Quote, Star } from "lucide-react"
import { Reveal, RevealGroup, RevealItem } from "@/components/reveal"

export function ReviewsSection() {
  const reviews = [
    { id: 1, name: "Luca", role: "Gymnasiast", content: "Die Testfunktion hilft mir enorm beim Lernen für Vokabelprüfungen. Ich kann gezielt üben und sehe sofort, wo meine Schwächen liegen." },
    { id: 2, name: "Sarah", role: "Schülerin", content: "Endlich eine einfache Plattform zum Lernen von Vokabeln. Die Wortlisten sind übersichtlich und das Lernen macht deutlich mehr Spass als mit Papier." },
    { id: 3, name: "Noah", role: "Sprachlernender", content: "Besonders praktisch finde ich, dass ich meine Fortschritte verfolgen kann. So sehe ich genau, welche Wörter ich bereits beherrsche." },
  ]

  return (
    <section id="reviews" className="relative overflow-hidden py-24 md:py-28">
      <div className="absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 opacity-60" />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <Reveal direction="up" className="mx-auto mb-14 max-w-2xl text-center">
          <span className="eyebrow">Loved by learners</span>
          <h2 className="font-display mt-4 text-4xl font-semibold text-white md:text-5xl">What learners say</h2>
          <p className="mt-4 text-gray-400">Real feedback from our community is on its way.</p>
        </Reveal>

        <RevealGroup className="grid gap-6 md:grid-cols-3">
          {reviews.map((review) => (
            <RevealItem key={review.id} className="glass glass-hover relative p-7">
              <Quote className="h-8 w-8 text-cyan-400/30" />
              <p className="mt-4 leading-relaxed text-gray-300">{review.content}</p>
              <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-5">
                <div>
                  <div className="font-semibold text-white">{review.name}</div>
                  <div className="text-xs text-gray-500">{review.role}</div>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-cyan-400/30 text-cyan-400/30" />
                  ))}
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
