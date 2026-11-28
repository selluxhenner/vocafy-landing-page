import Link from "next/link"

/**
 * A page at an old address. The site is a static export, so the real 301 is done by nginx
 * (rules in the README). This page is the fallback for a server without those rules:
 * it sends the browser on at once and tells search engines the new address (canonical, set by the route).
 */
export function RedirectPage({ to }: { to: string }) {
  return (
    <main className="wrap pagehead">
      <script dangerouslySetInnerHTML={{ __html: `location.replace(${JSON.stringify(to)})` }} />
      <noscript>
        <meta httpEquiv="refresh" content={`0; url=${to}`} />
      </noscript>
      <h1>Diese Seite ist umgezogen</h1>
      <p className="lead">
        Die neue Adresse ist <Link href={to}>{to}</Link>.
      </p>
    </main>
  )
}
