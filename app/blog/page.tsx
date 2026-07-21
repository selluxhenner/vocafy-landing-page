import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight, Clock } from "lucide-react"
import { PageShell } from "@/components/page-shell"
import { Reveal, RevealGroup, RevealItem } from "@/components/reveal"
import { CtaBand } from "@/components/cta-band"
import { JsonLd } from "@/components/json-ld"
import { articles, articlePath } from "@/lib/blog"
import { pageMetadata } from "@/lib/metadata"
import { breadcrumbSchema, graph, webPageSchema } from "@/lib/structured-data"
import { routes, site } from "@/lib/site"

export const metadata: Metadata = pageMetadata({
  title: "Vocabulary Learning Blog — Tips, Techniques & Study Guides",
  description:
    "Practical guides on vocabulary learning, study techniques, remembering new words and exam preparation. Learn how to study vocabulary smarter with Vocafy.",
  path: routes.blog,
  keywords: ["vocabulary learning blog", "study techniques", "how to learn vocabulary", "exam preparation"],
})

export default function BlogIndexPage() {
  const jsonLd = graph(
    webPageSchema({
      title: "Vocabulary Learning Blog",
      description: "Guides on vocabulary learning, study techniques and exam preparation.",
      path: routes.blog,
    }),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Blog", path: routes.blog },
    ]),
    {
      "@type": "Blog",
      "@id": `${site.url}${routes.blog}#blog`,
      name: "Vocafy Blog",
      url: `${site.url}${routes.blog}`,
      blogPost: articles.map((a) => ({
        "@type": "BlogPosting",
        headline: a.title,
        url: `${site.url}${articlePath(a)}`,
        datePublished: a.datePublished,
        description: a.description,
      })),
    },
  )

  return (
    <PageShell>
      <JsonLd data={jsonLd} />

      <section className="relative overflow-hidden py-16 md:py-24">
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/15 blur-[120px]" />
          <div className="bg-grid absolute inset-0" />
        </div>
        <div className="container mx-auto px-4">
          <Reveal direction="up" className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Vocafy Blog</span>
            <h1 className="font-display mt-4 text-4xl font-semibold text-white md:text-6xl">
              Vocabulary learning, explained
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-gray-400">
              Practical, evidence-based guides on how to learn vocabulary faster, remember new words, and prepare for
              exams — written for students.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="relative pb-12">
        <div className="container mx-auto px-4">
          <RevealGroup className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
            {articles.map((article) => (
              <RevealItem key={article.slug}>
                <Link href={articlePath(article)} className="glass glass-hover group flex h-full flex-col p-7">
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Clock className="h-3.5 w-3.5" />
                    {article.readingTimeMinutes} min read
                  </div>
                  <h2 className="font-display mt-3 text-2xl font-semibold text-white group-hover:text-cyan-300">
                    {article.title}
                  </h2>
                  <p className="mt-3 flex-1 leading-relaxed text-gray-400">{article.excerpt}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-400">
                    Read article
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <CtaBand />
    </PageShell>
  )
}
