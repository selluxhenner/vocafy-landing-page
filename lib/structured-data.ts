/**
 * Schema.org JSON-LD builders. Rendered in the document head so search engines
 * and AI answer engines can understand Vocafy as an entity (Organization),
 * a product (SoftwareApplication) and a searchable site (WebSite), plus the
 * FAQ content (FAQPage).
 */
import { site } from "./site"
import { faqs } from "./faqs"
import { billing, canBuy } from "./billing"
import { facts } from "./facts"
import { contactEmail } from "./links"

/** A question with its answer. lib/faqs.ts and lib/site-faqs.ts both fit. */
export interface QuestionAnswer {
  question: string
  answer: string
}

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
    logo: `${site.url}/icon.png`,
    email: contactEmail,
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

/**
 * The product, stated as it is: a paid web app with a test period.
 * Offers: Core by month and by year, in CHF, from lib/billing.ts. No rating or review markup:
 * there are no collected reviews.
 */
export function softwareApplicationSchema() {
  const { core } = billing.plans
  // "In stock" is stated only for a plan that can be bought on the site right now (its payment link is set).
  const offer = (name: string, price: number, unit: "MON" | "ANN", link: string) => ({
    "@type": "Offer",
    name,
    price: price.toFixed(2),
    priceCurrency: billing.currency,
    ...(canBuy(link) ? { availability: "https://schema.org/InStock" } : {}),
    url: `${site.url}/preise`,
    category: "subscription",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: price.toFixed(2),
      priceCurrency: billing.currency,
      billingDuration: 1,
      billingIncrement: 1,
      unitCode: unit,
    },
  })
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": ID.app,
    name: site.name,
    applicationCategory: "EducationalApplication",
    applicationSubCategory: "Vokabeltrainer",
    // Runs in the browser. There is no app in the App Store or Play Store.
    operatingSystem: "Web",
    url: site.appUrl,
    description: site.description,
    inLanguage: "en",
    featureList: [
      "Eigene Wortlisten anlegen, als Text importieren, bearbeiten, zusammenlegen, drucken und teilen",
      `Lernen in Runden von ${facts.roundSize} Wörtern: falsch getippte Wörter werden nochmals richtig getippt`,
      "Fortschritt pro Wort",
      "Test",
      "Zuordnen (Match)",
    ],
    offers: [
      offer(`${core.name}, monatlich`, core.monthly.amount, "MON", core.monthly.link),
      offer(`${core.name}, jährlich`, core.yearly.amount, "ANN", core.yearly.link),
    ],
    isAccessibleForFree: false,
    publisher: { "@id": ID.org },
  }
}

/** FAQPage schema for a given set of FAQs (defaults to the full homepage set). */
export function faqPageSchema(items: QuestionAnswer[] = faqs) {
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
 * SoftwareApplication). FAQPage is not included here: it may only appear on
 * pages that show those exact questions (home, pricing and the SEO pages add
 * their own), otherwise Google flags a content mismatch.
 */
export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationSchema(), websiteSchema(), softwareApplicationSchema()],
  }
}
