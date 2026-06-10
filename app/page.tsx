import { Suspense } from "react"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Portfolio } from "@/components/portfolio"
import { Certifications } from "@/components/certifications"
import { Services } from "@/components/services"
import { Robes } from "@/components/robes"
import { Soins } from "@/components/soins"
import { About } from "@/components/about"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { Testimonials } from "@/components/testimonials"
import { FloatingCTA } from "@/components/floating-cta"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Portfolio />
      <Certifications />
      <Testimonials />
      <Services />
      <Robes />
      <Soins />
      <About />
      <Suspense fallback={<div className="min-h-screen" />}>
        <Contact />
      </Suspense>
      <Footer />
      <FloatingCTA />
    </main>
  )
}
