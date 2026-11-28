import Link from "next/link"
import { ClosingAction } from "@/components/closing-action"
import { ContentBlocks } from "@/components/content-blocks"
import { FaqAccordion } from "@/components/faq-accordion"
import { MainAction } from "@/components/hex"
import { JsonLd } from "@/components/json-ld"
import { PageShell } from "@/components/page-shell"
import { Prose } from "@/components/prose"
import { faqsByCategory } from "@/lib/faqs"
import type { LandingPage } from "@/lib/landing-pages"
import { termsLine } from "@/lib/prices"
import { breadcrumbSchema, faqPageSchema, graph, webPageSchema } from "@/lib/structured-data"

/**
 * An SEO page from lib/landing-pages.ts. The `eyebrow` field is the short name of the page:
 * it is used for the breadcrumb only, never as a label above the heading.
 */
export function LandingPageView({ page }: { page: LandingPage }) {
  const faqs = faqsByCategory(...page.faqCategories)

  const jsonLd = graph(
    webPageSchema({ title: page.metaTitle, description: page.description, path: page.path }),
    ...(faqs.length > 0 ? [faqPageSchema(faqs)] : []),
    breadcrumbSchema([
      { name: "Start", path: "/" },
      { name: page.eyebrow, path: page.path },
    ]),
  )

  return (
    <PageShell>
      <JsonLd data={jsonLd} />

      <section className="wrap pagehead" data-loc="page-head">
        <nav aria-label="Brotkrumen">
          <ol className="crumbs">
            <li>
              <Link href="/">Start</Link>
            </li>
            <li aria-current="page">{page.eyebrow}</li>
          </ol>
        </nav>
        <h1>{page.h1}</h1>
        <p className="lead">{page.lead}</p>
        <MainAction size="l" />
        <p className="terms num">{termsLine}</p>
      </section>

      <section className="sec" data-loc="text">
        <div className="wrap">
          <Prose>
            <ContentBlocks blocks={page.intro} />
            {page.sections.map((section) => (
              <section key={section.id} id={section.id}>
                <h2>{section.heading}</h2>
                <ContentBlocks blocks={section.blocks} />
              </section>
            ))}
          </Prose>
        </div>
      </section>

      {page.related.length > 0 ? (
        <section className="sec" aria-labelledby="weiter" data-loc="related">
          <div className="wrap stack-l">
            <h2 id="weiter">Weiterlesen</h2>
            <ul className="linklist">
              {page.related.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {faqs.length > 0 ? (
        <section className="sec" aria-labelledby="fragen" data-loc="faq">
          <div className="wrap stack-l">
            <h2 id="fragen">Fragen</h2>
            <FaqAccordion faqs={faqs} />
          </div>
        </section>
      ) : null}

      <ClosingAction title={page.ctaTitle} text={page.ctaDescription} />
    </PageShell>
  )
}
