import type { ReactNode } from "react"

/**
 * The site's accordion. It used to be built on Radix; since the paid launch it is the browser's own
 * <details> element, so the questions open without any JavaScript, work in every in-app browser,
 * and the answers are in the HTML for search engines. Items that share a `name` close each other
 * in current browsers; older ones simply allow several open at once.
 */
export function Accordion({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={className}>{children}</div>
}

export function AccordionItem({
  question,
  children,
  group,
  className,
}: {
  question: string
  children: ReactNode
  /** Items with the same group name close each other. */
  group: string
  className?: string
}) {
  return (
    <details className={className} name={group}>
      <summary className="faq-q">
        <h3 className="faq-head">{question}</h3>
        <svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M2.5 5.5 L8 11 L13.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>
      <div className="faq-a">{children}</div>
    </details>
  )
}
