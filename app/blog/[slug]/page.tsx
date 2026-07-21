import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowUpRight, Clock, Calendar } from "lucide-react"
import { PageShell } from "@/components/page-shell"
import { Prose } from "@/components/prose"
import { ContentBlocks } from "@/components/content-blocks"
import { CtaBand } from "@/components/cta-band"
import { Reveal } from "@/components/reveal"
import { JsonLd } from "@/components/json-ld"
import { articles, getArticle, articlePath, wordCount } from "@/lib/blog"
import { pageMetadata } from "@/lib/metadata"
import { articleSchema, breadcrumbSchema, graph } from "@/lib/structured-data"
import { routes } from "@/lib/site"

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const article = getArticle(params.slug)
  if (!article) return {}
  return pageMetadata({
    title: article.metaTitle,
    description: article.description,
    path: articlePath(article),
    keywords: article.keywords,
    type: "article",
    publishedTime: article.datePublished,
    modifiedTime: article.dateModified ?? article.datePublished,
  })
}

const dateFmt = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = getArticle(params.slug)
  if (!article) notFound()

  const path = articlePath(article)
  const jsonLd = graph(
    articleSchema({
      title: article.title,
      description: article.description,
      path,
      datePublished: article.datePublished,
      dateModified: article.dateModified,
      wordCount: wordCount(article),
    }),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Blog", path: routes.blog },
      { name: article.title, path },
    ]),
  )

  return (
    <PageShell>
      <JsonLd data={jsonLd} />

      <article className="relative">
        {/* Header */}
        <header className="relative overflow-hidden py-14 md:py-20">
          <div className="absolute inset-0 -z-10">
            <div className="absolute left-1/3 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/12 blur-[120px]" />
            <div className="bg-grid absolute inset-0" />
          </div>
          <div className="container mx-auto px-4">
            <Reveal direction="up" className="mx-auto max-w-3xl">
              <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-gray-500">
                <Link href="/" className="transition-colors hover:text-cyan-400">
                  Home
                </Link>
                <span>/</span>
                <Link href={routes.blog} className="transition-colors hover:text-cyan-400">
                  Blog
                </Link>
              </nav>
              <h1 className="font-display text-4xl font-semibold leading-tight text-white md:text-5xl">
                {article.title}
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-gray-400">{article.description}</p>
              <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-gray-500">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  {dateFmt(article.datePublished)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  {article.readingTimeMinutes} min read
                </span>
              </div>
            </Reveal>
          </div>
        </header>

        {/* Body + TOC */}
        <div className="container mx-auto px-4 pb-8">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_260px]">
            {/* Content */}
            <div className="min-w-0 max-w-3xl">
              <Prose>
                <ContentBlocks blocks={article.intro} />
                {article.sections.map((section) => (
                  <section key={section.id} id={section.id} className="scroll-mt-28">
                    <h2>{section.heading}</h2>
                    <ContentBlocks blocks={section.blocks} />
                  </section>
                ))}
              </Prose>

              {/* Related links */}
              <div className="mt-12 border-t border-white/[0.08] pt-8">
                <h2 className="font-display mb-4 text-2xl font-semibold text-white">Related reading</h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {article.related.map((link) => (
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

            {/* Table of contents */}
            <aside className="hidden lg:block">
              <div className="sticky top-28">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">On this page</p>
                <nav className="space-y-2.5 border-l border-white/[0.08] text-sm">
                  {article.sections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="-ml-px block border-l border-transparent pl-4 text-gray-400 transition-colors hover:border-cyan-400 hover:text-cyan-300"
                    >
                      {section.heading}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>
          </div>
        </div>
      </article>

      <CtaBand />
    </PageShell>
  )
}
