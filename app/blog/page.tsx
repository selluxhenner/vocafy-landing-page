import type { Metadata } from "next"
import Link from "next/link"
import { ClosingAction } from "@/components/closing-action"
import { JsonLd } from "@/components/json-ld"
import { PageShell } from "@/components/page-shell"
import { articles, articlePath } from "@/lib/blog"
import { pageMetadata } from "@/lib/metadata"
import { routes, site } from "@/lib/site"
import { breadcrumbSchema, graph, webPageSchema } from "@/lib/structured-data"

const title = "Blog: Anleitungen für Vokabeln und Vokabeltests"
const description =
  "Anleitungen für die Schule: wie du Vokabeln schnell lernst, sie nicht vergisst, deine Liste auf die Tage verteilst und dich auf den Vokabeltest vorbereitest."

export const metadata: Metadata = pageMetadata({ title, description, path: routes.blog })

const dateFormat = new Intl.DateTimeFormat("de-CH", { day: "numeric", month: "long", year: "numeric" })

export default function BlogIndexPage() {
  const jsonLd = graph(
    webPageSchema({ title, description, path: routes.blog }),
    breadcrumbSchema([
      { name: "Start", path: "/" },
      { name: "Blog", path: routes.blog },
    ]),
    {
      "@type": "Blog",
      "@id": `${site.url}${routes.blog}#blog`,
      name: "Vocafy Blog",
      url: `${site.url}${routes.blog}`,
      inLanguage: site.locale,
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

      <section className="wrap pagehead" data-loc="page-head">
        <h1>Blog</h1>
        <p className="lead">Anleitungen zum Vokabeln lernen, geschrieben für Schülerinnen und Schüler.</p>
      </section>

      <section className="sec" data-loc="posts">
        <div className="wrap">
          <ul className="posts">
            {articles.map((article) => (
              <li key={article.slug}>
                <h2>
                  <Link href={articlePath(article)}>{article.title}</Link>
                </h2>
                <p>{article.excerpt}</p>
                <p className="small muted num">
                  {dateFormat.format(new Date(article.dateModified ?? article.datePublished))}, {article.readingTimeMinutes}{" "}
                  Minuten Lesezeit
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingAction />
    </PageShell>
  )
}
