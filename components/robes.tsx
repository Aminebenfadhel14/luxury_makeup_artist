"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"
import { robes } from "@/lib/data"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { useState } from "react"

const ITEMS_PER_PAGE = 8

export function Robes() {
  const [selectedRobe, setSelectedRobe] = useState<string | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = Math.ceil(robes.length / ITEMS_PER_PAGE)
  const paginatedRobes = robes.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  const selectedRobeData = robes.find((r) => r.id === selectedRobe)

  const handlePrevImage = () => {
    if (!selectedRobeData) return
    setCurrentImageIndex((prev) => (prev > 0 ? prev - 1 : selectedRobeData.images.length - 1))
  }

  const handleNextImage = () => {
    if (!selectedRobeData) return
    setCurrentImageIndex((prev) => (prev < selectedRobeData.images.length - 1 ? prev + 1 : 0))
  }

  const sizeChips = (robeId?: string) => {
    const robe = robes.find((r) => r.id === robeId)
    if (!robe) return null
    return (
      <div className="flex flex-wrap gap-2 mt-2">
        {robe.sizes.map((size) => (
          <Button
            key={size}
            asChild
            size="sm"
            variant="outline"
            className="rounded-full text-xs px-3 py-1 border-foreground"
          >
            <Link href={`#contact?robe=${robe.id}&taille=${size}`}>Taille {size}</Link>
          </Button>
        ))}
      </div>
    )
  }

  return (
    <section id="robes" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-sm tracking-[0.3em] text-foreground/60 uppercase">Collection</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light mt-4 mb-6">Robes Disponibles</h2>
          <div className="h-px w-24 bg-accent mx-auto mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Découvrez notre sélection de robes élégantes disponibles à la location ou à la vente pour sublimer vos
            événements.
          </p>
        </div>

        {/* Robes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {paginatedRobes.map((robe, index) => (
            <Card
              key={robe.id}
              className="bg-card border-none shadow-sm hover:shadow-md transition-all duration-300 rounded-none overflow-hidden group cursor-pointer"
              onClick={() => {
                setSelectedRobe(robe.id)
                setCurrentImageIndex(0)
              }}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={robe.images[0] || "/placeholder.svg"}
                  alt={robe.name}
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                />
                {!robe.available && (
                  <div className="absolute inset-0 bg-foreground/50 flex items-center justify-center">
                    <Badge variant="secondary" className="rounded-none px-4 py-2">
                      Indisponible
                    </Badge>
                  </div>
                )}
              </div>

              <CardContent className="p-6">
                <h3 className="font-serif text-xl mb-2">{robe.name}</h3>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                  <span>{robe.color}</span>
                  <span>•</span>
                  <span>{robe.sizes.join(", ")}</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="font-serif text-lg">Tarif: Sur devis</span>
                </div>
                <span className="text-sm text-muted-foreground">Personnalisation et location sur devis personnalisé.</span>
                {sizeChips(robe.id)}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-3 mt-14">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="w-10 h-10 flex items-center justify-center border border-border text-foreground/60 hover:text-foreground hover:border-foreground transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={cn(
                  "w-10 h-10 flex items-center justify-center text-sm tracking-wider transition-all border",
                  page === currentPage
                    ? "bg-foreground text-background border-foreground"
                    : "border-border text-foreground/60 hover:text-foreground hover:border-foreground"
                )}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="w-10 h-10 flex items-center justify-center border border-border text-foreground/60 hover:text-foreground hover:border-foreground transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Detail Modal */}
        <Dialog open={selectedRobe !== null} onOpenChange={() => setSelectedRobe(null)}>
          <DialogContent className="max-w-4xl p-0 bg-card border-none overflow-hidden rounded-none">
            <DialogTitle className="sr-only">{selectedRobeData?.name || "Détails de la robe"}</DialogTitle>
            {selectedRobeData && (
              <div className="grid md:grid-cols-2">
                {/* Image Gallery */}
                <div className="relative aspect-[3/4] bg-secondary">
                  <img
                    src={selectedRobeData.images[currentImageIndex] || "/placeholder.svg"}
                    alt={selectedRobeData.name}
                    className="object-cover w-full h-full"
                  />
                  {selectedRobeData.images.length > 1 && (
                    <>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background"
                        onClick={handlePrevImage}
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background"
                        onClick={handleNextImage}
                      >
                        <ChevronRight className="h-5 w-5" />
                      </Button>
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                        {selectedRobeData.images.map((_, i) => (
                          <button
                            key={i}
                            className={`w-2 h-2 rounded-full transition-colors ${
                              i === currentImageIndex ? "bg-foreground" : "bg-foreground/30"
                            }`}
                            onClick={() => setCurrentImageIndex(i)}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>

                {/* Details */}
                <div className="p-8 md:p-10 flex flex-col">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-4 right-4"
                    onClick={() => setSelectedRobe(null)}
                  >
                    <X className="h-5 w-5" />
                  </Button>

                  <h3 className="font-serif text-3xl mb-2">{selectedRobeData.name}</h3>
                  <p className="text-muted-foreground mb-4">{selectedRobeData.description}</p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                    <span>{selectedRobeData.color}</span>
                    <span>•</span>
                    <span>{selectedRobeData.sizes.join(", ")}</span>
                  </div>

                  <div className="space-y-4 mb-8">
                    <div className="flex justify-between py-3 border-b border-border">
                      <span className="text-muted-foreground">Location</span>
                      <span className="font-serif text-xl">Sur devis</span>
                    </div>
                    <div className="flex justify-between py-3 border-b border-border">
                      <span className="text-muted-foreground">Achat</span>
                      <span className="font-serif text-xl">Sur devis</span>
                    </div>
                    <div className="py-3 border-b border-border">
                      <span className="block text-muted-foreground mb-2">Sélectionnez votre taille</span>
                      <div className="flex flex-wrap gap-2">
                        {selectedRobeData.sizes.map((size) => (
                          <Button
                            key={size}
                            asChild
                            size="sm"
                            variant="outline"
                            className="rounded-full text-xs px-3 py-1 border-foreground"
                          >
                            <Link href={`#contact?robe=${selectedRobeData.id}&taille=${size}`}>Taille {size}</Link>
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto">
                    <Badge variant={selectedRobeData.available ? "default" : "secondary"} className="mb-6 rounded-none">
                      {selectedRobeData.available ? "Disponible" : "Indisponible"}
                    </Badge>
                    <Button
                      asChild
                      className="w-full bg-foreground text-background hover:bg-foreground/90 rounded-none py-6 text-sm tracking-wider"
                      disabled={!selectedRobeData.available}
                    >
                      <Link href={`#contact?robe=${selectedRobeData.id}`}>Demander un devis</Link>
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  )
}
