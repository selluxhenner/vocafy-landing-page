"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export function NewsletterSection() {
  const [email, setEmail] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle newsletter subscription
    setEmail("")
    console.log("Subscribe:", email)
  }

  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Subscribe here for our Newsletter and get informed about all the updates
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm text-gray-400 block text-left">
                Email
              </label>
              <div className="flex gap-3">
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-6 py-3 bg-gray-900/50 border border-cyan-500/20 rounded-full text-white placeholder:text-gray-500 focus:outline-none focus:border-cyan-500/50 transition-colors"
                  required
                />
                <Button
                  type="submit"
                  size="lg"
                  className="bg-cyan-500 hover:bg-cyan-600 text-black font-semibold px-8 rounded-full"
                >
                  Subscribe
                </Button>
              </div>
            </div>
            <p className="text-xs text-gray-500">We respect your privacy. Unsubscribe at any time.</p>
          </form>
        </div>
      </div>
    </section>
  )
}
