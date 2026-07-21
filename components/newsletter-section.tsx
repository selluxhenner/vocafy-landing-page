"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Mail } from "lucide-react"
import { Reveal } from "@/components/reveal"

export function NewsletterSection() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Subscribe:", email)
    setEmail("")
    setSubmitted(true)
  }

  return (
    <section className="relative py-24 md:py-28">
      <div className="container mx-auto px-4">
        <Reveal direction="up" className="glass relative mx-auto max-w-3xl overflow-hidden p-10 text-center md:p-14">
          <div className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-48 w-48 rounded-full bg-cyan-500/20 blur-[80px]" />

          <div className="relative">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10">
              <Mail className="h-6 w-6 text-cyan-400" />
            </span>

            <h2 className="font-display mx-auto mt-6 max-w-xl text-3xl font-semibold text-white md:text-4xl">
              Stay in the loop
            </h2>
            <p className="mx-auto mt-3 max-w-md text-gray-400">
              Subscribe to the newsletter and be the first to hear about new features and updates.
            </p>

            <form onSubmit={handleSubmit} className="mx-auto mt-8 max-w-md space-y-3">
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 rounded-full border border-white/10 bg-white/[0.03] px-6 py-3 text-white placeholder:text-gray-500 transition-colors focus:border-cyan-400/50 focus:outline-none"
                  required
                />
                <Button
                  type="submit"
                  size="lg"
                  className="h-12 rounded-full bg-cyan-500 px-8 font-semibold text-black hover:bg-cyan-400"
                >
                  Subscribe
                </Button>
              </div>
              <p className="text-xs text-gray-500">
                {submitted ? "Thanks! You're on the list." : "We respect your privacy. Unsubscribe at any time."}
              </p>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
