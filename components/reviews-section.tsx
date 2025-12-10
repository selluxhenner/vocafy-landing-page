"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ReviewsSection() {
  const reviews = [
    { id: 1, title: "Coming soon", content: "Real feedback from learners will appear here soon." },
    { id: 2, title: "Coming soon", content: "Real feedback from learners will appear here soon." },
    { id: 3, title: "Coming soon", content: "Real feedback from learners will appear here soon." },
    { id: 4, title: "Coming soon", content: "Real feedback from learners will appear here soon." },
  ]

  return (
    <section id="reviews" className="py-20 relative overflow-hidden">
      {/* Background image blurred */}
      <div className="absolute inset-0 opacity-10">
        <img src="/study-desk-workspace-blurred.jpg" alt="Background" className="w-full h-full object-cover blur-2xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Customer Reviews</h2>
          <p className="text-gray-400">Real feedback from learners will appear here soon.</p>
        </div>

        <div className="relative">
          <div className="flex items-center justify-center gap-4">
            <Button variant="ghost" size="icon" className="text-cyan-400 hover:bg-cyan-500/10">
              <ChevronLeft className="w-6 h-6" />
            </Button>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-1 max-w-4xl">
              {reviews.slice(0, 3).map((review) => (
                <div
                  key={review.id}
                  className="bg-gray-900/50 backdrop-blur-sm border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-500/50 transition-all duration-300"
                >
                  <h3 className="text-lg font-semibold text-white mb-2">{review.title}</h3>
                  <p className="text-sm text-gray-400">{review.content}</p>
                </div>
              ))}
            </div>

            <Button variant="ghost" size="icon" className="text-cyan-400 hover:bg-cyan-500/10">
              <ChevronRight className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
