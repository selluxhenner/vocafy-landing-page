import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { ClosingAction } from "@/components/closing-action"
import { ContentBlocks } from "@/components/content-blocks"
import { FaqAccordion } from "@/components/faq-accordion"
import { MainAction } from "@/components/hex"
import { JsonLd } from "@/components/json-ld"
import { PageShell } from "@/components/page-shell"
import { Prose } from "@/components/prose"
import { RedirectPage } from "@/components/redirect-page"
import { articles, getArticle, articlePath, wordCount } from "@/lib/blog"
import { faqsByQuestion } from "@/lib/faqs"
import { legacyBlog, redirectMetadata } from "@/lib/legacy"
import { pageMetadata } from "@/lib/metadata"
import { routes } from "@/lib/site"
import { articleSchema, breadcrumbSchema, faqPageSchema, graph } from "@/lib/structured-data"

/**
 * Articles from lib/blog.ts, plus the old English article addresses from lib/redirects.ts
 * (each becomes a small redirect page). An old address that is also a current slug stays an article.
 */
export const dynamicParams = false

const legacyOnly = () => legacyBlog.filter((r) => !getArticle(r.slug))

export function generateStaticParams() {
  return [...articles.map((a) => ({ slug: a.slug })), ...legacyOnly().map((r) => ({ slug: r.slug }))]
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const article = getArticle(params.slug)
  if (!article) {
    const legacy = legacyOnly().find((r) => r.slug === params.slug)
    return legacy ? redirectMetadata(legacy.to) : {}
  }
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

const dateFormat = new Intl.DateTimeFormat("de-CH", { day: "numeric", month: "long", year: "numeric" })

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = getArticle(params.slug)
  if (!article) {
    const legacy = legacyOnly().find((r) => r.slug === params.slug)
    if (legacy) return <RedirectPage to={legacy.to} />
    notFound()
  }

  const path = articlePath(article)
  // The questions under the article; the FAQPage schema holds exactly these.
  const faqs = faqsByQuestion(...(article.faqs ?? []))
  const sources = article.sources ?? []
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
      { name: "Start", path: "/" },
      { name: "Blog", path: routes.blog },
      { name: article.title, path },
    ]),
    ...(faqs.length > 0 ? [faqPageSchema(faqs)] : []),
  )

  return (
    <PageShell>
      <JsonLd data={jsonLd} />

      <article>
        <header className="wrap pagehead" data-loc="page-head">
          <nav aria-label="Brotkrumen">
            <ol className="crumbs">
              <li>
                <Link href="/">Start</Link>
              </li>
              <li>
                <Link href={routes.blog}>Blog</Link>
              </li>
            </ol>
          </nav>
          <h1>{article.title}</h1>
          <p className="lead">{article.description}</p>
          <p className="small muted num" style={{ marginTop: "1rem" }}>
            {dateFormat.format(new Date(article.dateModified ?? article.datePublished))}, {article.readingTimeMinutes}{" "}
            Minuten Lesezeit
          </p>
        </header>

        <div className="wrap article sec" data-loc="article">
          {article.sections.length > 1 ? (
            <nav className="toc" aria-labelledby="inhalt-titel">
              <h2 id="inhalt-titel" className="small">
                In diesem Artikel
              </h2>
              <ol>
                {article.sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`}>{section.heading}</a>
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}

          <div>
            <Prose>
              <ContentBlocks blocks={article.intro} />
              {article.sections.map((section) => (
                <section key={section.id} id={section.id}>
                  <h2>{section.heading}</h2>
                  <ContentBlocks blocks={section.blocks} />
                </section>
              ))}
            </Prose>

            {faqs.length > 0 ? (
              <section className="stack-l" style={{ marginTop: "3.5rem" }} aria-labelledby="fragen" data-loc="faq">
                <h2 id="fragen">Häufige Fragen</h2>
                <FaqAccordion faqs={faqs} />
              </section>
            ) : null}

            {sources.length > 0 ? (
              <section className="stack" style={{ marginTop: "3.5rem" }} aria-labelledby="quellen" data-loc="sources">
                <h2 id="quellen">Studien zu diesem Artikel</h2>
                <ul className="linklist small">
                  {sources.map((source) => (
                    <li key={source.href}>
                      <a href={source.href} rel="noopener">
                        {source.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {article.related.length > 0 ? (
              <div className="stack-l" style={{ marginTop: "3.5rem" }} data-loc="related">
                <h2>Weiterlesen</h2>
                <ul className="linklist">
                  {article.related.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
                <MainAction />
              </div>
            ) : null}
          </div>
        </div>
      </article>

      <ClosingAction />
    </PageShell>
  )
}
