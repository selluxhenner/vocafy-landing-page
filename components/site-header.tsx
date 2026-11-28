import Link from "next/link"
import { HexLogo } from "@/components/hex"
import { TrialState } from "@/components/trial-state"
import { routes, site } from "@/lib/site"

export function SiteHeader() {
  return (
    <header className="wrap top" data-loc="header">
      <Link href={routes.home} className="brand" aria-label={`${site.name}, zur Startseite`}>
        <HexLogo />
        <span>{site.name}</span>
      </Link>
      <nav className="top-nav" aria-label="Hauptnavigation">
        <Link href={routes.parents} className="top-wide">
          Für Eltern
        </Link>
        <Link href={routes.story} className="top-wide">
          Geschichte
        </Link>
        <Link href={routes.pricing} className="top-prices">
          Preise
        </Link>
        <TrialState />
      </nav>
    </header>
  )
}
