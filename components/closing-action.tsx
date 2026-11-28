import Link from "next/link"
import { MAIN_ACTION } from "@/lib/links"
import { termsLine } from "@/lib/prices"
import { routes } from "@/lib/site"

/**
 * The end of a page: the main action as one large hexagon, the shape of the Instagram
 * profile picture at full size. This is the page's one jump in scale.
 */
export function ClosingAction({ title, text }: { title?: string; text?: string }) {
  return (
    <section className="wrap close" aria-label={MAIN_ACTION} data-loc="page-end">
      {title ? <h2>{title}</h2> : null}
      {text ? <p>{text}</p> : null}
      <Link href={routes.start} className="bighex" data-cta="">
        <span>{MAIN_ACTION}</span>
      </Link>
      <p className="terms num">{termsLine}</p>
    </section>
  )
}
