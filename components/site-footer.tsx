import Link from "next/link"
import { HexLogo } from "@/components/hex"
import { landingPages, routes, site } from "@/lib/site"
import { landingPagesContent } from "@/lib/landing-pages"
import { facts } from "@/lib/facts"

export function SiteFooter() {
  // Only link SEO pages that exist in lib/landing-pages.ts, so the footer never points to a missing page.
  const existing = new Set(landingPagesContent.map((p) => p.path))
  const learn = landingPages.filter((p) => existing.has(p.href))

  return (
    <footer className="foot" data-loc="footer">
      <div className="wrap foot-grid">
        <div>
          <Link href={routes.home} className="brand" aria-label={`${site.name}, zur Startseite`}>
            <HexLogo />
            <span>{site.name}</span>
          </Link>
          <p className="foot-note">Vokabeltrainer aus der Schweiz, online seit {facts.onlineSince.label}.</p>
        </div>
        <nav className="foot-lists" aria-label="Fusszeile">
          <ul>
            <li>
              <Link href={routes.pricing}>Preise</Link>
            </li>
            <li>
              <Link href={routes.parents}>Für Eltern</Link>
            </li>
            <li>
              <Link href={routes.story}>Geschichte</Link>
            </li>
            <li>
              <Link href={routes.blog}>Blog</Link>
            </li>
            {learn.map((p) => (
              <li key={p.href}>
                <Link href={p.href}>{p.label}</Link>
              </li>
            ))}
          </ul>
          <ul>
            <li>
              <Link href={routes.impressum}>Impressum</Link>
            </li>
            <li>
              <Link href={routes.privacy}>Datenschutz</Link>
            </li>
            <li>
              <Link href={routes.terms}>AGB</Link>
            </li>
            <li>
              <a href={site.instagram} rel="noopener">
                Instagram
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}
