import type { Metadata, Viewport } from "next"
import type { ReactNode } from "react"
import { Quicksand } from "next/font/google"
import { JsonLd } from "@/components/json-ld"
import { Measure } from "@/components/measure"
import { site } from "@/lib/site"
import { siteJsonLd } from "@/lib/structured-data"
import "./globals.css"

// Quicksand: the typeface of the app since 2023. One family for the whole site, loaded once (variable weight).
const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-quicksand",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [...site.keywords],
  applicationName: site.name,
  authors: [{ name: "Kevin Schmid", url: site.url }],
  creator: "Kevin Schmid",
  publisher: site.name,
  category: "education",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: site.title,
    description: site.shortDescription,
    type: "website",
    url: site.url,
    siteName: site.name,
    locale: "de_CH",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.shortDescription,
    site: site.twitter,
    creator: site.twitter,
  },
  // Icons come from the file conventions: app/favicon.ico, app/icon.png (512) and app/apple-icon.png (180),
  // all three the hexagon with the V cut out, as on the Instagram profile.
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0c0f15",
  colorScheme: "dark",
}

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="de-CH" className={quicksand.variable}>
      <body>
        {/* Schema.org: Organization, WebSite, SoftwareApplication. FAQ schema is added by the pages that show the questions. */}
        <JsonLd data={siteJsonLd()} />
        {children}
        <Measure />
      </body>
    </html>
  )
}
