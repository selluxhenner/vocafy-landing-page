import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PageShell } from "@/components/page-shell"
import { Prose } from "@/components/prose"
import { ContentBlocks } from "@/components/content-blocks"
import { FaqAccordion } from "@/components/faq-accordion"
import { CtaBand } from "@/components/cta-band"
import { Reveal } from "@/components/reveal"
import { JsonLd } from "@/components/json-ld"
import { faqsByCategory } from "@/lib/faqs"
import { breadcrumbSchema, faqPageSchema, graph, webPageSchema } from "@/lib/structured-data"
import { site } from "@/lib/site"
import type { LandingPage } from "@/lib/landing-pages"

export function LandingPageView({ page }: { page: LandingPage }) {
  const faqs = faqsByCategory(...page.faqCategories)

  const jsonLd = graph(
    webPageSchema({ title: page.metaTitle, description: page.description, path: page.path }),
    faqPageSchema(faqs),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: page.eyebrow, path: page.path },
    ]),
  )

  return (
    <PageShell>
      <JsonLd data={jsonLd} />

      {/* Hero */}
      <section className="relative overflow-hidden py-16 md:py-24">
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-1/3 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-cyan-500/15 blur-[120px]" />
          <div className="bg-grid absolute inset-0" />
        </div>
        <div className="container mx-auto px-4">
          <Reveal direction="up" className="mx-auto max-w-3xl text-center">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-6 flex items-center justify-center gap-2 text-sm text-gray-500">
              <Link href="/" className="transition-colors hover:text-cyan-400">
                Home
              </Link>
              <span>/</span>
              <span className="text-gray-300">{page.eyebrow}</span>
            </nav>

            <span className="eyebrow">{page.eyebrow}</span>
            <h1 className="font-display mt-4 text-4xl font-semibold leading-tight text-white md:text-6xl">{page.h1}</h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-gray-400">{page.lead}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href={`${site.appUrl}/wordlists`}>
                <Button
                  size="lg"
                  className="group h-12 gap-2 rounded-full bg-cyan-500 px-7 font-semibold text-black hover:bg-cyan-400"
                >
                  Start learning free
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Button>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Body content */}
      <section className="relative pb-8">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <Prose>
              <ContentBlocks blocks={page.intro} />
              {page.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-28">
                  <h2>{section.heading}</h2>
                  <ContentBlocks blocks={section.blocks} />
                </section>
              ))}
            </Prose>
          </div>
        </div>
      </section>

      {/* Internal links */}
      <section className="relative py-12">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display mb-5 text-2xl font-semibold text-white">Keep exploring</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {page.related.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="glass glass-hover flex items-center justify-between gap-3 p-4 text-sm font-medium text-white"
                >
                  {link.label}
                  <ArrowUpRight className="h-4 w-4 flex-shrink-0 text-cyan-400" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      {faqs.length > 0 && (
        <section className="relative py-12">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl">
              <h2 className="font-display mb-8 text-center text-3xl font-semibold text-white md:text-4xl">
                Frequently asked questions
              </h2>
              <FaqAccordion faqs={faqs} />
            </div>
          </div>
        </section>
      )}

      <CtaBand title={page.ctaTitle} description={page.ctaDescription} />
    </PageShell>
  )
}
