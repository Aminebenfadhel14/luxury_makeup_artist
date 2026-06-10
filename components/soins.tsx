"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { soins, nails } from "@/lib/data"
import { Clock, Sparkles, Info, ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import { useState } from "react"

const NAILS_PER_PAGE = 6

export function Soins() {
  const [nailsPage, setNailsPage] = useState(1)
  const totalNailsPages = Math.ceil(nails.length / NAILS_PER_PAGE)
  const paginatedNails = nails.slice(
    (nailsPage - 1) * NAILS_PER_PAGE,
    nailsPage * NAILS_PER_PAGE
  )

  return (
    <section id="soins" className="py-24 md:py-32 bg-secondary">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-sm tracking-[0.3em] text-foreground/60 uppercase">Beauté & Bien-être</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light mt-4 mb-6">Soins & Nails Bar</h2>
          <div className="h-px w-24 bg-accent mx-auto mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Préparez-vous sereinement : soins visage, regard et manucures signature pour un finish haute couture.
          </p>
        </div>

        {/* Nails gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mb-6">
          {paginatedNails.map((item, idx) => (
            <div key={item.id} className="relative aspect-[4/5] overflow-hidden group" style={{ animationDelay: `${idx * 100}ms` }}>
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 text-background">
                <p className="text-xs tracking-[0.2em] uppercase">Nails</p>
                <p className="font-serif text-lg">{item.title}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination nails */}
        {totalNailsPages > 1 && (
          <div className="flex items-center justify-center gap-3 mb-12">
            <button
              onClick={() => setNailsPage((p) => Math.max(1, p - 1))}
              disabled={nailsPage === 1}
              className="w-10 h-10 flex items-center justify-center border border-border text-foreground/60 hover:text-foreground hover:border-foreground transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            {Array.from({ length: totalNailsPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setNailsPage(page)}
                className={cn(
                  "w-10 h-10 flex items-center justify-center text-sm tracking-wider transition-all border",
                  page === nailsPage
                    ? "bg-foreground text-background border-foreground"
                    : "border-border text-foreground/60 hover:text-foreground hover:border-foreground"
                )}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setNailsPage((p) => Math.min(totalNailsPages, p + 1))}
              disabled={nailsPage === totalNailsPages}
              className="w-10 h-10 flex items-center justify-center border border-border text-foreground/60 hover:text-foreground hover:border-foreground transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Soins Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
          {soins.map((soin, index) => (
            <Card
              key={soin.id}
              className="bg-card border-none shadow-sm hover:shadow-md transition-shadow duration-300 rounded-none overflow-hidden"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-8">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="font-serif text-2xl mb-2">{soin.name}</h3>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {soin.duration}
                      </span>
                    </div>
                  </div>
                  <span className="font-serif text-xl text-foreground">Sur devis</span>
                </div>

                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">{soin.description}</p>

                {/* Benefits */}
                <div className="mb-6">
                  <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-accent" />
                    Bénéfices
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {soin.benefits.map((benefit, i) => (
                      <Badge key={i} variant="secondary" className="rounded-none text-xs font-normal">
                        {benefit}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Recommendation */}
                {soin.recommended && (
                  <div className="flex items-start gap-2 p-3 bg-secondary rounded-none mb-6">
                    <Info className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-xs text-muted-foreground">{soin.recommended}</span>
                  </div>
                )}

                {/* CTA */}
                <Button
                  asChild
                  variant="outline"
                  className="w-full rounded-none border-foreground text-foreground hover:bg-foreground hover:text-background py-5 text-sm tracking-wider bg-transparent"
                >
                  <Link href={`#contact?soin=${soin.id}`}>Demander un devis</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
