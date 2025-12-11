"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-black/80 backdrop-blur-lg border-b border-cyan-500/10" : "bg-transparent"
        }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-12">
            <div className="text-2xl font-bold tracking-wider text-cyan-400">
              VOC<span className="text-white">A</span>FY
            </div>
            <div className="hidden md:flex items-center gap-6 text-sm">
              <button
                onClick={() => scrollToSection("overview")}
                className="text-gray-400 hover:text-cyan-400 transition-colors"
              >
                Overview
              </button>
              <button
                onClick={() => scrollToSection("features")}
                className="text-gray-400 hover:text-cyan-400 transition-colors"
              >
                Features
              </button>
              <button
                onClick={() => scrollToSection("benefits")}
                className="text-gray-400 hover:text-cyan-400 transition-colors"
              >
                Learn Benefits
              </button>
              <button
                onClick={() => scrollToSection("stats")}
                className="text-gray-400 hover:text-cyan-400 transition-colors"
              >
                Stats
              </button>
              <button
                onClick={() => scrollToSection("reviews")}
                className="text-gray-400 hover:text-cyan-400 transition-colors"
              >
                Reviews
              </button>
              <button
                onClick={() => scrollToSection("questions")}
                className="text-gray-400 hover:text-cyan-400 transition-colors"
              >
                Questions
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-gray-400 hover:text-cyan-400 transition-colors"
              >
                Contact
              </button>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link href="https://app.vocafy.ch/profile">
              <button className="text-sm text-gray-400 hover:text-cyan-400 transition-colors">Login</button>
              </Link>
            <Link href="https://app.vocafy.ch/wordlists">
              <Button className="bg-cyan-500 hover:bg-cyan-600 text-black font-semibold">Test it out now</Button>
            </Link></div>
        </div>
      </div>
    </nav>
  )
}
