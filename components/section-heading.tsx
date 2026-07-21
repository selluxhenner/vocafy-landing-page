import { Reveal } from "@/components/reveal"
import { cn } from "@/lib/utils"

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: "center" | "left"
  className?: string
  /** Render the title as an h1 instead of the default h2 (used on page heroes). */
  as?: "h1" | "h2"
}

/** Consistent eyebrow + heading + subtitle block used across every section and page. */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
  as: As = "h2",
}: SectionHeadingProps) {
  return (
    <Reveal
      direction="up"
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <As className="font-display mt-4 text-4xl font-semibold text-white md:text-5xl">{title}</As>
      {subtitle && <p className="mt-4 text-lg leading-relaxed text-gray-400">{subtitle}</p>}
    </Reveal>
  )
}
