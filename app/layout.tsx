import type React from "react"
import type { Metadata } from "next"
import { Manrope, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Chatbot } from "@/components/chatbot"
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

export const metadata: Metadata = {
  title: "SARRA CHORFANE | Make Up Artist & Hair Stylist",
  description:
    "Maquilleuse professionnelle spécialisée en maquillage mariée, glam et éditorial. Sublimez votre beauté avec Sarra Chorfane.",
  keywords: ["maquillage", "mariée", "make up artist", "maquilleuse", "beauté", "coiffure"],
  openGraph: {
    title: "SARRA CHORFANE | Make Up Artist & Hair Stylist",
    description: "Maquilleuse professionnelle spécialisée en maquillage mariée, glam et éditorial.",
    type: "website",
  },
  generator: "v0.app",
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
