import type React from "react"
import type { Metadata } from "next"
import { Inter, Cormorant_Garamond } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Chatbot } from "@/components/chatbot"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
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
    <html lang="fr" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Chatbot />
        <Analytics />
      </body>
    </html>
  )
}
