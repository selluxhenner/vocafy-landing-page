# Vocafy — SEO / GEO / AEO Audit Report (v2)

**Site:** https://vocafy.ch · **Stack:** Next.js 14 (App Router), Tailwind v4, TypeScript
**Date:** 2026-06-11 · **Scope:** full codebase (now a multi-page site)
**Build:** ✅ `next build` passes — **18 routes** prerendered (static/SSG).

---

## 1. Scores — progression

| Dimension | Initial (v0) | After v1 (metadata/schema) | After v2 (content build-out) |
|---|---|---|---|
| **SEO** | 42 | 91 | **95** |
| **GEO** | 20 | 86 | **92** |
| **AEO** | 24 | 89 | **94** |

> Rubric estimates from `.claude/skills/seo-audit/SKILL.md`, not third-party tool readings. Validate post-deploy with Lighthouse, Google Rich Results Test and a schema validator.

The v2 gains come from real indexable content (landing pages, blog, expanded FAQ), site-wide internal linking, and per-page structured data — plus a correctness fix to FAQ schema placement.

---

## 2. Verification (this run)

Inspected the prerendered output in `.next/server/app`:

| Check | Result |
|---|---|
| `sitemap.xml` includes all pages | ✅ 10 URLs (home, 3 landing, blog, impressum, 4 articles) |
| `robots.txt` allows AI crawlers + sitemap | ✅ GPTBot, ClaudeBot, PerplexityBot, Google-Extended, CCBot, Applebot-Extended |
| Organization / WebSite / SoftwareApplication | ✅ present site-wide (from layout) |
| Canonicals | ✅ unique & correct on every page (`/`, `/vocabulary-learning`, `/blog/...`, etc.) |
| Homepage FAQPage | ✅ 1 (all 27 FAQs, all visibly rendered) |
| Landing-page FAQPage | ✅ 1 each (visible subset only) |
| Blog / Impressum FAQPage | ✅ 0 (correctly none) |
| BlogPosting + BreadcrumbList on articles | ✅ |
| Impressum | ✅ `noindex, follow` |

### Correctness fix made during this audit
The site-wide graph previously injected the **full 27-question FAQPage on every page**, including blog articles and the impressum — pages that do not visibly show those FAQs. That is a Google FAQ-structured-data violation (markup must match visible content) and produced duplicate FAQ markup on landing pages (39 questions).
**Fix:** removed FAQPage from `siteJsonLd()`; it is now emitted only where the matching FAQs are actually rendered — the homepage (all 27) and each landing page (its visible subset). Verified counts above.

---

## 3. What was built (v2)

### Pages created (8 new indexable routes)
| Route | Type | Purpose / primary keywords |
|---|---|---|
| `/vocabulary-learning` | Landing | vocabulary learning, learn vocabulary online, vocabulary trainer |
| `/vocabulary-test` | Landing | vocabulary test, vocabulary practice, vocabulary exercises |
| `/language-learning` | Landing | language learning, language learning platform, language learning app |
| `/blog` | Index | blog hub, internal-link spoke |
| `/blog/how-to-learn-vocabulary-faster` | Article (~1,500w) | learn vocabulary faster |
| `/blog/vocabulary-learning-techniques` | Article (~1,500w) | vocabulary learning techniques |
| `/blog/best-ways-to-remember-new-words` | Article (~1,500w) | remember new words |
| `/blog/vocabulary-for-exam-preparation` | Article (~1,500w) | vocabulary exam preparation |
| `/impressum` | Legal | Swiss Impressum (operator-provided details), `noindex` |

### Homepage
- Added **3 keyword-rich sections** (`SeoSections`): Vocabulary Learning, Vocabulary Tests & Practice, Language Learning — each with an H2, three H3 subtopics and a contextual link to its landing page.
- One H1 preserved; section hierarchy intact.
- Homepage FAQ now renders all **27** FAQs and carries the matching FAQPage schema.

### FAQ
- Expanded from 8 → **27** FAQs (target was 25+), each 80–150 words, self-contained, categorised (`vocabulary-learning`, `vocabulary-tests`, `flashcards`, `language-learning`, `exam-preparation`, `study-techniques`, `online-learning`, `product`).
- Single source of truth in `lib/faqs.ts`, consumed by the homepage, the landing-page subsets, and every FAQPage schema — so UI and schema can never drift.

### Landing-page content (post-trim)
On request, landing pages were tightened for UX: concise body copy (~400 words each) using short paragraphs and bullets, **keeping all H1/H2/H3 structure, keywords, internal links, metadata and structured data**. Each landing page still renders a substantial, scannable FAQ block beneath the copy. Blog articles were intentionally left long-form.

### Structured data added
- `BlogPosting` (with `wordCount`, dates, publisher) on each article.
- `BreadcrumbList` on every landing page, article and the blog index.
- `WebPage` on landing pages and the blog index.
- `Blog` + `blogPost[]` on the blog index.
- FAQPage on homepage (full) and landing pages (subset).
- Site-wide `Organization` + `WebSite` + `SoftwareApplication` (unchanged).

### Internal linking
- **Homepage →** 3 landing pages (section CTAs).
- **Navbar →** Vocabulary, Tests, Languages, Blog (with active-state highlight).
- **Footer →** new "Learn" column (3 landing pages + Blog) and Impressum.
- **Landing pages →** related blog articles, sibling landing pages, homepage, FAQ, registration CTA.
- **Blog articles →** related articles, relevant landing pages, registration CTA (`CtaBand`), plus a sticky table of contents linking each H2.

### Tooling / architecture
- Content centralised in `lib/` (`site`, `faqs`, `blog`, `landing-pages`, `structured-data`, `metadata`) and rendered through shared components (`PageShell`, `Prose`, `ContentBlocks`, `FaqAccordion`, `CtaBand`, `SectionHeading`, `JsonLd`) — DRY and easy to extend.
- `pageMetadata()` helper gives every page a unique title/description, canonical and OG/Twitter card.

---

## 4. SEO improvements
- 8 new indexable, keyword-targeted pages expand ranking surface well beyond a single landing page.
- Unique metadata + canonical per page; OG/Twitter cards everywhere.
- Clean heading hierarchy (one H1/page, H2 sections, H3 subtopics).
- Sitemap and robots regenerate automatically from the content modules.
- Topical authority built around vocabulary learning, tests, and language learning via interlinked landing pages + blog cluster.

## 5. GEO improvements (ChatGPT, Claude, Gemini, Perplexity, Google AI Overviews)
- `llms.txt` plus an entity graph (Organization, SoftwareApplication, WebSite) give AI crawlers a clean machine-readable model of Vocafy.
- AI crawlers explicitly allowed in `robots.txt`.
- Definitions ("What is effective vocabulary learning?"), lists and tables make content easy for LLMs to extract and cite.
- Primary entities — vocabulary learning, vocabulary practice, language learning, student study tools — are reinforced across page copy, headings and schema.

## 6. AEO improvements (answer engines / rich results)
- 27-question FAQPage (homepage) + targeted FAQPage subsets (landing pages), all matching visible content.
- Question-shaped FAQ phrasing with direct, self-contained first-sentence answers — ideal for featured snippets and AI overviews.
- Blog articles answer high-intent queries ("how to learn vocabulary faster", "best ways to remember new words") with scannable structure and BlogPosting schema.

---

## 7. Remaining opportunities
1. **Validate post-deploy** — Google Rich Results Test (FAQ, BlogPosting, SoftwareApplication, Breadcrumb), Lighthouse SEO/perf, and submit `sitemap.xml` in Search Console.
2. **Impressum** — confirm the operator's legal details are final before launch.
3. **Real reviews** — populate the empty review cards; add `Review`/`AggregateRating` schema only with genuine ratings.
4. **Performance** — `next.config.mjs` keeps `images.unoptimized: true`; migrate to `next/image` and serve hero/screenshot images as WebP/AVIF to improve LCP.
5. **Per-language landing pages** (`/german-vocabulary`, `/english-vocabulary`, `/french-vocabulary`) for the secondary keywords.
6. **Housekeeping** — replace the deprecated lucide `Instagram` icon; add a full favicon/apple-touch-icon set; run `npx update-browserslist-db@latest`.

---

## 8. Files added/changed in v2 (high level)
```
app/page.tsx                         homepage: SeoSections + homepage FAQPage schema
app/vocabulary-learning/page.tsx     new landing route
app/vocabulary-test/page.tsx         new landing route
app/language-learning/page.tsx       new landing route
app/impressum/page.tsx               new legal page (noindex)
app/blog/page.tsx                    blog index
app/blog/[slug]/page.tsx             article template (TOC, Article + Breadcrumb schema)
app/sitemap.ts                       now includes landing pages, blog, articles, impressum
components/seo-sections.tsx          3 homepage SEO sections
components/landing-page-view.tsx     landing renderer (content + links + FAQ + schema)
components/{section-heading,cta-band,faq-accordion,page-shell,prose,content-blocks,json-ld}.tsx
components/{navbar,footer,faq-section}.tsx   internal-link + shared-data updates
lib/faqs.ts                          8 → 27 categorised FAQs
lib/blog.ts                          4 long-form articles + helpers
lib/landing-pages.ts                 3 landing pages (concise, post-trim)
lib/structured-data.ts               Article, Breadcrumb, WebPage, FAQ-subset; FAQPage removed from site graph
lib/metadata.ts                      per-page metadata helper
lib/site.ts                          routes + landingPages constants
```
