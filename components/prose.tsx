import type { ReactNode } from "react"

/** Running text at a readable line length. Styles for headings, lists and links are in globals.css (.prose). */
export function Prose({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={className ? `prose ${className}` : "prose"}>{children}</div>
}
