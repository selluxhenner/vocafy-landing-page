# Vocafy Landing Page

Marketing and SEO landing page for [Vocafy](https://vocafy.ch) — a free vocabulary learning platform for students. Built with Next.js (App Router), Tailwind CSS and shadcn/ui.

## Pages

- `/` — main landing page
- `/vocabulary-learning`, `/vocabulary-test`, `/language-learning` — SEO landing pages
- `/blog` — vocabulary learning blog
- `/impressum` — legal notice

SEO infrastructure lives in `lib/site.ts` (single source of truth for metadata), `lib/structured-data.ts` (Schema.org JSON-LD), `app/sitemap.ts`, `app/robots.ts` and the generated OG/Twitter images in `app/opengraph-image.tsx` / `app/twitter-image.tsx`.

## Development

```bash
pnpm install
pnpm dev      # start dev server at http://localhost:3000
pnpm build    # production build
pnpm lint     # eslint
```

## Deployment

Deployed on Vercel. Production: [vocafy.ch](https://vocafy.ch) · App: [app.vocafy.ch](https://app.vocafy.ch)
