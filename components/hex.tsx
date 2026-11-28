import Link from "next/link"
import type { ReactNode } from "react"
import { MAIN_ACTION } from "@/lib/links"
import { routes } from "@/lib/site"

/**
 * The Vocafy mark: the flat-top hexagon of the app's navigation tiles
 * (SVG path M25 10 L75 10 L95 50 L75 90 L25 90 L5 50 Z, 90 wide and 80 high),
 * filled with the app's main gradient, with the V of the logo cut out.
 * Geometry as in the Instagram profile picture (marketing_fabric/instagram/vocafy/bau.cjs).
 */
export function HexLogo({ title }: { title?: string }) {
  return (
    <svg viewBox="0 0 90 80" role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <defs>
        {/* 166 degrees, cyan at the top, blue at the bottom: the app's --colorMain */}
        <linearGradient id="vy-mark" x1="0.38" y1="0" x2="0.62" y2="1">
          <stop offset="0" stopColor="#00ffc2" />
          <stop offset="1" stopColor="#1b7eff" />
        </linearGradient>
      </defs>
      <path d="M20 0 L70 0 L90 40 L70 80 L20 80 L0 40 Z" fill="url(#vy-mark)" />
      {/* The V in the ground colour: the two polygons of bau.cjs (measured from V_large_violet.png), scaled to this box. */}
      <g fill="#0c0f15">
        <path d="M20.85 20.55 L33.7 20.55 L39.41 33.85 L32.95 48.7 Z" />
        <path d="M57.27 20.55 L69.15 20.55 L50.88 62.97 L39.18 62.97 Z" />
      </g>
    </svg>
  )
}

type Size = "s" | "m" | "l"

function classes(size: Size, line: boolean, block: boolean, extra?: string): string {
  return [
    "hexbtn",
    size === "s" ? "hexbtn-s" : size === "l" ? "hexbtn-l" : "",
    line ? "hexbtn-line" : "",
    block ? "hexbtn-block" : "",
    extra ?? "",
  ]
    .filter(Boolean)
    .join(" ")
}

interface HexLinkProps {
  href: string
  children: ReactNode
  size?: Size
  /** Outline instead of the gradient: for the second action on a screen. */
  line?: boolean
  block?: boolean
  className?: string
  /** True for the main action: its presses are counted as cta_click (components/measure.tsx). */
  cta?: boolean
}

/** A hexagon-shaped link to a page of this site. The label is real text. */
export function HexLink({ href, children, size = "m", line = false, block = false, className, cta = false }: HexLinkProps) {
  return (
    <Link href={href} className={classes(size, line, block, className)} data-cta={cta ? "" : undefined}>
      <span>{children}</span>
    </Link>
  )
}

export function hexClass(size: Size = "m", line = false, block = false, extra?: string): string {
  return classes(size, line, block, extra)
}

/** The main action. One label on the whole site; it leads to the start flow. */
export function MainAction({ size = "m", block = false }: { size?: Size; block?: boolean }) {
  return (
    <HexLink href={routes.start} size={size} block={block} cta>
      {MAIN_ACTION}
    </HexLink>
  )
}
