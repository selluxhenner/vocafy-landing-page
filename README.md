# Vocafy: marketing site (vocafy.ch)

The site that sells Vocafy, the vocabulary trainer at [app.vocafy.ch](https://app.vocafy.ch). German (Swiss
spelling), built for phones inside the Instagram and TikTok in-app browsers, in the look of the app: its ground
`#0c0f15`, its hexagon, its gradient, Quicksand.

Next.js 14 (App Router) as a **static export**. No server code, no Tailwind, no UI library: plain CSS in
`app/globals.css` and two CSS modules.

## Pages

| Route | What it is |
|---|---|
| `/` | Opening with the typing demo, one round in captures of the app, prices, parents, who built it, six questions |
| `/preise` | Test, Core, Pro; buy buttons (only when a Stripe link is set); how to cancel; FAQ |
| `/start` | Three questions as hexagon choices, then the plan; starts the test period and leads to the app |
| `/willkommen` | Where Stripe sends people after paying (`noindex`) |
| `/eltern` | For parents |
| `/geschichte` | How Vocafy came about, with a timeline to scale |
| `/vokabeln-lernen`, `/vokabeltest`, `/sprachen-lernen`, `/quizlet-alternative` | SEO pages, generated from `lib/landing-pages.ts` by `app/[...path]` |
| `/blog`, `/blog/<slug>` | Articles from `lib/blog.ts` |
| `/impressum`, `/datenschutz`, `/agb` | Legal pages (`noindex`); the last two are rendered from `lib/legal.ts` and show a draft note while `reviewed` is `false` |
| old English paths | One small redirect page per entry in `lib/redirects.ts` (canonical to the new address, instant redirect) |

## Where things are

- `lib/site.ts` routes and site-wide metadata, `lib/facts.ts` every number the site may show (with its source),
  `lib/billing.ts` prices, test period and payment links, `lib/prices.ts` the price sentences built from it.
- `lib/links.ts` every link that leaves the site, the label of the main action, and `contactEmail` (the one address a
  visitor writes to).
- `lib/trial.ts` the cookie `vy_trial`, `lib/plan.ts` the arithmetic of `/start`, `lib/demo.ts` the words and the
  correction rule of the typing demo.
- `lib/track.ts` measuring (see below), `lib/pixels.ts` the TikTok and Meta pixel loaders.
- `components/hex.tsx` the logo and the hexagon buttons, `components/typing-demo.tsx`, `components/start-flow.tsx`.

## Development

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run build      # writes the static export to ./out
npm run preview    # serves ./out like nginx does, http://localhost:4300 (PORT=... to change)
```

Use `npm` (there is a `package-lock.json`; no pnpm).

## Environment variables

All of them are read at **build time** (`NEXT_PUBLIC_*` is baked into the export). Change one, build again.
With none set the site works, shows prices, and neither loads nor sends anything to anyone.

| Variable | What it does |
|---|---|
| `NEXT_PUBLIC_STRIPE_LINK_CORE_MONTHLY` | Stripe Payment Link for Core by month. Must start with `https://`. Empty: no buy button for the month, the main action stands there instead. |
| `NEXT_PUBLIC_STRIPE_LINK_CORE_YEARLY` | The same for Core by year. |
| `NEXT_PUBLIC_STRIPE_PORTAL_URL` | Login link of the Stripe customer portal. Set: «So kündigst du» links to it. Empty: the pages say to cancel by e-mail. |
| `NEXT_PUBLIC_WAITLIST_URL` | Where «Ich will Pro» leads. Empty: a prepared e-mail to `contactEmail`. |
| `NEXT_PUBLIC_STATS_URL` | Address of Vocafy's own collector, e.g. `https://stats.vocafy.ch`. Empty: `track()` does nothing. |
| `NEXT_PUBLIC_TIKTOK_PIXEL_ID` | TikTok pixel id. Set: the consent bar appears and the pixel loads after a yes. |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta pixel id (Instagram, Facebook). Same rule. |

In Stripe, set the success URL of each payment link to `https://vocafy.ch/willkommen`.

## Measuring

- **Own collector** (`NEXT_PUBLIC_STATS_URL`): every hit is `POST {STATS_URL}/e`, JSON in a `text/plain` body, sent
  with `sendBeacon`. Page views (client-side navigations included), time on the page (`engage`, every 15 seconds
  while visible and when the page is hidden, at most 30 minutes a page), named events and every other press on a
  link, button or FAQ question (`click` with label, target and place). The format and the list of events are at the
  top of `lib/track.ts`. Cookieless: the site stores nothing for it, so there is no consent bar because of it.
  Nothing a visitor types is sent.
- **Pixels**: only with an id set, and only after a yes in the consent bar (stored in `localStorage` as `vy_consent`).
- **Source**: `utm_*` and the reel format `f` of the landing URL are kept in `sessionStorage` and appended to the
  links to the app and to Stripe. A buy button also appends `client_reference_id=<ref>`, the same random reference
  it sends with `checkout_click`.
- **Places**: every section, the header and the footer carry a `data-loc`. The main action carries `data-cta` and is
  counted as `cta_click` with its place. An element that sends its own event carries `data-own-event`.

## The test period

Pressing «Kostenlos testen» at the end of `/start` sets the first-party cookie `vy_trial` (domain `.vocafy.ch`, so
the app can read it; no domain on localhost) and leads to the sign-up of the app. Its value is URL-encoded JSON:
`{"start":"2026-11-28","src":"instagram","f":"falscher-freund"}`. Pressing again never moves the start date.
The site shows «Tag 3 von 14» in the header, and after day 14 «Dein Test ist vorbei» with the way to the prices.
This is a reminder. Nothing is locked by it; the app does not lock anything yet.

## Wording (binding)

German with Swiss spelling (ss, never ß), informal «du», no exclamation marks, Swiss prices (CHF 2.90, CHF 24.–).
Never «gratis» or «free»: only «kostenlos testen». One label per action: the main action is «Kostenlos testen»
everywhere (`MAIN_ACTION` in `lib/links.ts`). A number appears only if it is in `lib/facts.ts`. No invented quotes,
reviews or people. Never promise a feature the app does not have.

## Design rules

Tokens with their source are at the top of `app/globals.css`. One typeface (Quicksand), one corner radius, no blur,
no glow, no glass, nothing that fades in on scroll. A hexagon is drawn only for something that can be pressed,
chosen or stepped through, for the logo, and once large as the closing action of a page. Everything that can be
tapped is at least 44 px high. Check a change with the owner's checker:
`python3 ~/.claude/skills/no-slop-pages/scripts/check.py app components`.

## Hosting

The site runs on the owner's server behind nginx as static files (not on Vercel). Deploy = `npm run build`, then
copy `out/` to the web root.

The export has no trailing slashes: `/preise` is the file `preise.html`. nginx needs this:

```nginx
server {
    server_name vocafy.ch;
    root /var/www/vocafy.ch;          # the contents of ./out

    # /preise -> preise.html, /blog/<slug> -> blog/<slug>.html
    location / {
        try_files $uri $uri.html $uri/index.html =404;
    }
    error_page 404 /404.html;

    # The generated share images have no file extension
    location = /opengraph-image { default_type image/png; }
    location = /twitter-image   { default_type image/png; }

    # Hashed build files never change; the captures of the app rarely do
    location /_next/static/ { add_header Cache-Control "public, max-age=31536000, immutable"; }
    location /app/          { add_header Cache-Control "public, max-age=2592000"; }

    gzip on;
    gzip_types text/css application/javascript application/json application/xml text/plain image/svg+xml;

    # Old English addresses (lib/redirects.ts). Keep this list in step with that file.
    location = /vocabulary-learning                  { return 301 /vokabeln-lernen; }
    location = /vocabulary-test                      { return 301 /vokabeltest; }
    location = /language-learning                    { return 301 /sprachen-lernen; }
    location = /blog/how-to-learn-vocabulary-faster  { return 301 /blog/vokabeln-schneller-lernen; }
    location = /blog/vocabulary-learning-techniques  { return 301 /blog/lernmethoden-vokabeln; }
    location = /blog/best-ways-to-remember-new-words { return 301 /blog/neue-woerter-merken; }
    location = /blog/vocabulary-for-exam-preparation { return 301 /blog/vokabeln-pruefung-vorbereiten; }

    # /preise/ -> /preise, only where the page exists (preise.html). Folders such as /app/ are left alone:
    # nginx sends /app back to /app/, so redirecting those would loop.
    location ~ ^(/[A-Za-z0-9/_.-]+)/$ {
        if (-f $document_root$1.html) { return 301 $1$is_args$args; }
    }
}
```

Without the 301 rules the old addresses still work: each is exported as a small page that sends the browser on at
once and names the new address as canonical.

`SEO-AUDIT.md` is the audit of June 2026, before the paid launch. It describes the old English site.
