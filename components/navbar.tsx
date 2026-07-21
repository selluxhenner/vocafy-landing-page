"use client"

import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { site, routes } from "@/lib/site"

const NAV_LINKS: { href: string; label: string }[] = [
  { href: routes.vocabularyLearning, label: "Vocabulary" },
  { href: routes.vocabularyTest, label: "Tests" },
  { href: routes.languageLearning, label: "Languages" },
  { href: routes.blog, label: "Blog" },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10)
    handleScroll()
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled ? "border-b border-white/[0.06] bg-black/70 backdrop-blur-xl" : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-10">
            <Link href="/" aria-label={`${site.name} home`} className="flex items-center">
              <img src="/logo-white.png" alt="Vocafy logo" className="h-8" />
            </Link>
            <div className="hidden items-center gap-6 text-sm lg:flex">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative transition-colors hover:text-white ${
                      isActive
                        ? "text-cyan-400 after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:bg-cyan-400"
                        : "text-gray-400"
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link href={`${site.appUrl}/profile`} className="hidden sm:block">
              <span className="text-sm text-gray-400 transition-colors hover:text-white">Login</span>
            </Link>
            <Link href={`${site.appUrl}/wordlists`}>
              <Button className="rounded-full bg-cyan-500 font-semibold text-black hover:bg-cyan-400">
                Test it out
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}