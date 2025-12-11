import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Vocafy - Modern Vocabulary Learning App",
  description:
    "Learn vocabulary faster with Vocafy's innovative platform. Dynamic, engaging learning experience designed for students.",
  keywords: "vocabulary, learning, education, flashcards, study, language learning",
  authors: [{ name: "Vocafy Team" }],
  generator: 'v0.app',
    alternates: {
    canonical: 'https://vocafy.ch',
  },

  openGraph: {
    title: "Vocafy - Modern Vocabulary Learning App",
    description: "Learn vocabulary faster with Vocafy's innovative platform",
    type: "website",
    url: "https://vocafy.ch",
    siteName: "Vocafy",
  },

  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: dark)',
      }
    ],
  },

}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
