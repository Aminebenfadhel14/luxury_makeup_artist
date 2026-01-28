"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { services, policies } from "@/lib/data"
import { Clock, Check } from "lucide-react"

export function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-secondary">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-sm tracking-[0.3em] text-foreground/60 uppercase">Prestations</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light mt-4 mb-6">Services & Tarifs</h2>
          <div className="h-px w-24 bg-accent mx-auto" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16">
          {services.map((service, index) => (
            <Card
              key={service.id}
              className="bg-card border-none shadow-sm hover:shadow-md transition-shadow duration-300 rounded-none overflow-hidden group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-8">
                {/* Price Badge */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="font-serif text-2xl mb-2">{service.name}</h3>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span className="text-sm">{service.duration}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs uppercase tracking-[0.25em] text-foreground/60 block mb-1">Tarif</span>
                    <span className="font-serif text-xl text-foreground">Sur devis</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">{service.description}</p>

                {/* Includes List */}
                <ul className="space-y-2 mb-8">
                  {service.includes.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <Check className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-foreground/80">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button
                  asChild
                  variant="outline"
                  className="w-full rounded-none border-foreground text-foreground hover:bg-foreground hover:text-background py-5 text-sm tracking-wider bg-transparent"
                >
                  <Link href={`#contact?service=${service.id}`}>Demander un devis</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Policies */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-card p-8 md:p-10">
            <h3 className="font-serif text-xl mb-6 text-center">Informations Pratiques</h3>
            <div className="grid md:grid-cols-3 gap-6 text-sm">
              <div className="text-center">
                <span className="block text-foreground font-medium mb-2">Acompte</span>
                <p className="text-muted-foreground">{policies.deposit}</p>
              </div>
              <div className="text-center">
                <span className="block text-foreground font-medium mb-2">Annulation</span>
                <p className="text-muted-foreground">{policies.cancellation}</p>
              </div>
              <div className="text-center">
                <span className="block text-foreground font-medium mb-2">Déplacement</span>
                <p className="text-muted-foreground">{policies.travel}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
