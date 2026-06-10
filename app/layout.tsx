import type React from "react"
import type { Metadata } from "next"
import { Manrope, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Chatbot } from "@/components/chatbot"
import { siteConfig } from "@/lib/data"
import "./globals.css"

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
})

const SITE_URL = "https://sarrachorfane.com"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "Maquilleuse et hairstyliste professionnelle basée à Tunis. Spécialisée en maquillage mariée, soins du visage, location de robes et coiffure depuis 1997.",
  keywords: [
    "maquillage mariée Tunis",
    "maquilleuse professionnelle Tunisie",
    "make up artist Tunis",
    "coiffure mariée Tunisie",
    "location robe de mariée Tunis",
    "soins visage Tunis",
    "Sarra Chorfane",
    "maquillage soirée Tunis",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.instagram }],
  creator: siteConfig.name,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: "website",
    locale: "fr_TN",
    url: SITE_URL,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description:
      "Maquilleuse et hairstyliste professionnelle basée à Tunis. Spécialisée en maquillage mariée, soins et location de robes.",
    images: [
      {
        url: "/gallery/bride-tiara-crystal.jpg",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — ${siteConfig.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description:
      "Maquilleuse et hairstyliste professionnelle basée à Tunis. Mariée, soirée, shooting.",
    images: ["/gallery/bride-tiara-crystal.jpg"],
  },
  alternates: {
    canonical: SITE_URL,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`${manrope.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Chatbot />
        <Analytics />
      </body>
    </html>
  )
}
