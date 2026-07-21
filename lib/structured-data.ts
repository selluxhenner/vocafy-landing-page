/**
 * Schema.org JSON-LD builders. Rendered in the document head so search engines
 * and AI answer engines can understand Vocafy as an entity (Organization),
 * a product (SoftwareApplication) and a searchable site (WebSite), plus the
 * FAQ content (FAQPage).
 */
import { site } from "./site"
import { faqs, type Faq } from "./faqs"

const ID = {
  org: `${site.url}/#organization`,
  website: `${site.url}/#website`,
  app: `${site.url}/#software`,
}

/** Build an absolute URL from a site-relative path. */
function abs(path: string): string {
  return path.startsWith("http") ? path : `${site.url}${path}`
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ID.org,
    name: site.name,
    legalName: site.organization.legalName,
    url: site.url,
    logo: `${site.url}/icon-light-32x32.png`,
    email: site.organization.email,
    foundingDate: site.organization.foundingYear,
    description: site.description,
    sameAs: [site.instagram],
  }
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": ID.website,
    name: site.name,
    url: site.url,
    description: site.description,
    inLanguage: site.locale,
    publisher: { "@id": ID.org },
  }
}

export function softwareApplicationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": ID.app,
    name: site.name,
    applicationCategory: "EducationalApplication",
    applicationSubCategory: "Vocabulary Learning Platform",
    operatingSystem: "Web, iOS, Android",
    url: site.appUrl,
    description: site.description,
    inLanguage: site.languages,
    featureList: [
      "Create custom vocabulary word lists",
      "Multiple learning modes (Cards, Typing, Multiple Choice)",
      "Vocabulary testing mode",
      "Progress tracking",
      "Community-shared word lists",
    ],
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
    publisher: { "@id": ID.org },
    isAccessibleForFree: true,
  }
}

/** FAQPage schema for a given set of FAQs (defaults to the full homepage set). */
export function faqPageSchema(items: Faq[] = faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  }
}

export interface BreadcrumbItem {
  name: string
  path: string
}

/** BreadcrumbList schema for sub-pages. */
export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  }
}

export interface ArticleSchemaInput {
  title: string
  description: string
  path: string
  datePublished: string
  dateModified?: string
  image?: string
  wordCount?: number
}

/** Article (BlogPosting) schema for blog posts. */
export function articleSchema(a: ArticleSchemaInput) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: a.title,
    description: a.description,
    url: abs(a.path),
    mainEntityOfPage: { "@type": "WebPage", "@id": abs(a.path) },
    datePublished: a.datePublished,
    dateModified: a.dateModified ?? a.datePublished,
    image: abs(a.image ?? "/opengraph-image"),
    wordCount: a.wordCount,
    inLanguage: site.locale,
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@id": ID.org },
  }
}

/** WebPage schema for a marketing/landing page. */
export function webPageSchema(input: { title: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: input.title,
    description: input.description,
    url: abs(input.path),
    isPartOf: { "@id": ID.website },
    inLanguage: site.locale,
  }
}

/** Helper: wrap any list of schema objects into a single @graph for one <script>. */
export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes }
}

/**
 * Site-wide entity graph injected on every page (Organization, WebSite,
 * SoftwareApplication). FAQPage is intentionally NOT included here — it must
 * only appear on pages that visibly render those exact FAQs (the homepage and
 * the landing pages add their own), otherwise Google flags a content mismatch.
 */
export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationSchema(), websiteSchema(), softwareApplicationSchema()],
  }
}
