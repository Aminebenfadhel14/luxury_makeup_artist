"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { about } from "@/lib/data"
import { Award, Heart, Sparkles } from "lucide-react"

export function About() {
  return (
    <section id="apropos" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative">
            <div className="aspect-[4/5] relative overflow-hidden">
              <Image
                src="/gallery/bride-lace-window.jpg"
                alt="Sarra Chorfane - Make Up Artist"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 border border-accent -z-10" />
          </div>

          <div>
            <span className="text-sm tracking-[0.3em] text-foreground/60 uppercase">A Propos</span>
            <h2 className="font-serif text-4xl md:text-5xl font-light mt-4 mb-8">Sarra Chorfane</h2>

            <p className="text-muted-foreground leading-relaxed mb-6">{about.bio}</p>
            <p className="text-muted-foreground leading-relaxed mb-8">{about.biography}</p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {about.values.map((value, index) => (
                <div key={index} className="flex items-start gap-3">
                  <Heart className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{value}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-border pt-8 mb-8">
              <h3 className="font-medium mb-4 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-accent" />
                Parcours Professionnel
              </h3>
              <ul className="space-y-2">
                {about.milestones.map((step, index) => (
                  <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="h-1.5 w-1.5 bg-accent rounded-full flex-shrink-0" />
                    {step}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-border pt-8 mb-8">
              <h3 className="font-medium mb-4 flex items-center gap-2">
                <Award className="h-5 w-5 text-accent" />
                Certifications Essentielles
              </h3>
              <ul className="space-y-2">
                {about.certifications.map((cert, index) => (
                  <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Sparkles className="h-3 w-3 text-accent" />
                    {cert}
                  </li>
                ))}
              </ul>
            </div>

            <Button
              asChild
              className="bg-foreground text-background hover:bg-foreground/90 rounded-none px-10 py-6 text-sm tracking-[0.2em] uppercase"
            >
              <Link href="#contact">Prendre Rendez-vous</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
