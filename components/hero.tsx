"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/data"

export function Hero() {
  return (
    <section id="accueil" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/gallery/bride-gold-riviera-front.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background/85" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Elegant line decoration */}
          <div className="flex items-center justify-center gap-4 mb-8 animate-fade-up">
            <div className="h-px w-16 bg-foreground/30" />
            <span className="text-sm tracking-[0.3em] text-foreground/60 uppercase">Bienvenue</span>
            <div className="h-px w-16 bg-foreground/30" />
          </div>

          {/* Main Title */}
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light tracking-tight mb-6 animate-fade-up delay-100">
            {siteConfig.name}
          </h1>

          {/* Tagline */}
          <p className="font-serif text-xl md:text-2xl text-foreground/70 tracking-wide mb-4 animate-fade-up delay-200">
            {siteConfig.tagline}
          </p>

          {/* Description */}
          <p className="text-base md:text-lg text-foreground/60 tracking-wider mb-12 animate-fade-up delay-300">
            {siteConfig.description}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up delay-400">
            <Button
              asChild
              size="lg"
              className="bg-foreground text-background hover:bg-foreground/90 rounded-none px-10 py-6 text-sm tracking-[0.2em] uppercase"
            >
              <Link href="#portfolio">Voir le Portfolio</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-foreground text-foreground hover:bg-foreground hover:text-background rounded-none px-10 py-6 text-sm tracking-[0.2em] uppercase bg-transparent"
            >
              <Link href="#contact">Prendre Rendez-vous</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-px h-16 bg-foreground/30" />
      </div>
    </section>
  )
}
