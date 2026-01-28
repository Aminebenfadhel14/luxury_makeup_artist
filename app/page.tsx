import { Suspense } from "react"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Portfolio } from "@/components/portfolio"
import { Services } from "@/components/services"
import { Robes } from "@/components/robes"
import { Soins } from "@/components/soins"
import { About } from "@/components/about"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Portfolio />
      <Services />
      <Robes />
      <Soins />
      <About />
      <Suspense fallback={<div className="min-h-screen" />}>
        <Contact />
      </Suspense>
      <Footer />
    </main>
  )
}
