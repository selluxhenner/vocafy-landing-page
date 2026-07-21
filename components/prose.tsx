import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

/**
 * Long-form content wrapper. Styles nested headings, paragraphs, lists, tables
 * and links to match the site's dark editorial look (no typography plugin needed).
 */
export function Prose({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "max-w-none text-gray-300",
        "[&_p]:my-5 [&_p]:leading-relaxed [&_p]:text-gray-300",
        "[&_h2]:font-display [&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:text-3xl [&_h2]:font-semibold [&_h2]:text-white [&_h2]:scroll-mt-28",
        "[&_h3]:font-display [&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-white [&_h3]:scroll-mt-28",
        "[&_ul]:my-5 [&_ul]:space-y-2 [&_ul]:pl-1",
        "[&_ol]:my-5 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6 [&_ol]:marker:text-cyan-400",
        "[&_li]:leading-relaxed [&_li]:text-gray-300",
        "[&_strong]:font-semibold [&_strong]:text-white",
        "[&_a]:text-cyan-400 [&_a]:underline-offset-4 hover:[&_a]:underline",
        "[&_table]:my-6 [&_table]:w-full [&_table]:border-collapse [&_table]:text-sm",
        "[&_th]:border [&_th]:border-white/10 [&_th]:bg-white/[0.03] [&_th]:p-3 [&_th]:text-left [&_th]:font-semibold [&_th]:text-white",
        "[&_td]:border [&_td]:border-white/10 [&_td]:p-3 [&_td]:text-gray-300",
        className,
      )}
    >
      {children}
    </div>
  )
}

/** Bulleted list item with a cyan check/dot marker, for use inside <Prose>. */
export function ProseList({ items }: { items: string[] }) {
  return (
    <ul className="my-5 space-y-2.5">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 text-gray-300">
          <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan-400" />
          <span className="leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  )
}
