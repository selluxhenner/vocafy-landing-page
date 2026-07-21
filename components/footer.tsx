import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { site, routes } from "@/lib/site"

export function Footer() {
  const columns = [
    {
      title: "Learn",
      links: [
        { label: "Vocabulary Learning", href: routes.vocabularyLearning },
        { label: "Vocabulary Test", href: routes.vocabularyTest },
        { label: "Language Learning", href: routes.languageLearning },
        { label: "Blog", href: routes.blog },
      ],
    },
    {
      title: "Learning Modes",
      links: [
        { label: "Studying", href: `${site.appUrl}/study` },
        { label: "Testing", href: `${site.appUrl}/test` },
        { label: "Matching", href: `${site.appUrl}/matching` },
      ],
    },
    {
      title: "About",
      links: [
        { label: "Vocafy", href: `${site.appUrl}/about` },
        { label: "Programming", href: `${site.appUrl}/programming` },
        { label: "Contact", href: `${site.appUrl}/contact` },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: `${site.appUrl}/terms` },
        { label: "Terms & Conditions", href: `${site.appUrl}/terms` },
        { label: "Impressum", href: routes.impressum },
      ],
    },
  ]

  return (
    <footer id="contact" className="border-t border-white/[0.06] bg-black/40">
      <div className="container mx-auto px-4 py-14">
        <div className="mb-10 grid grid-cols-2 gap-8 md:grid-cols-6">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="font-display text-2xl font-bold tracking-tight text-cyan-400">
              VOC<span className="text-white">A</span>FY
            </Link>
            <p className="mt-3 max-w-[16rem] text-sm text-gray-400">
              The modern way to learn vocabulary. Free, fast and built for students.
            </p>
            <a
              href={`${site.appUrl}/`}
              className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-cyan-400 transition-colors hover:text-cyan-300"
            >
              Launch app
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-semibold text-white">{column.title}</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-gray-400 transition-colors hover:text-cyan-400">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/[0.06] pt-8 text-center text-sm text-gray-500">
          © Vocafy {new Date().getFullYear()} · All rights reserved
        </div>
      </div>
    </footer>
  )
}
