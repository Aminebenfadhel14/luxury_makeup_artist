"use client"

import { useState } from "react"
import Image from "next/image"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { portfolio } from "@/lib/data"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

const categories = ["Tous", "Mariée", "Glam", "Editorial", "Naturel"]
const ITEMS_PER_PAGE = 9

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("Tous")
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const filteredPortfolio =
    activeCategory === "Tous" ? portfolio : portfolio.filter((item) => item.category === activeCategory)

  const totalPages = Math.ceil(filteredPortfolio.length / ITEMS_PER_PAGE)
  const paginatedPortfolio = filteredPortfolio.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category)
    setCurrentPage(1)
  }

  const handlePrevious = () => {
    if (selectedImage === null) return
    const currentIndex = filteredPortfolio.findIndex((item) => item.id === selectedImage)
    const prevIndex = currentIndex > 0 ? currentIndex - 1 : filteredPortfolio.length - 1
    setSelectedImage(filteredPortfolio[prevIndex].id)
  }

  const handleNext = () => {
    if (selectedImage === null) return
    const currentIndex = filteredPortfolio.findIndex((item) => item.id === selectedImage)
    const nextIndex = currentIndex < filteredPortfolio.length - 1 ? currentIndex + 1 : 0
    setSelectedImage(filteredPortfolio[nextIndex].id)
  }

  const selectedItem = portfolio.find((item) => item.id === selectedImage)

  return (
    <section id="portfolio" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-sm tracking-[0.3em] text-foreground/60 uppercase">Mes Réalisations</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light mt-4 mb-6">Portfolio</h2>
          <div className="h-px w-24 bg-accent mx-auto" />
          <p className="mt-4 text-sm text-foreground/50">
            {filteredPortfolio.length} réalisation{filteredPortfolio.length > 1 ? "s" : ""}
          </p>
        </div>

        {/* Filtres */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant="ghost"
              onClick={() => handleCategoryChange(category)}
              className={cn(
                "rounded-none px-6 py-2 text-sm tracking-wider transition-all duration-300",
                activeCategory === category
                  ? "bg-foreground text-background"
                  : "text-foreground/70 hover:text-foreground hover:bg-transparent",
              )}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Grille */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {paginatedPortfolio.map((item, index) => (
            <div
              key={item.id}
              className="group relative aspect-[3/4] overflow-hidden cursor-pointer"
              onClick={() => setSelectedImage(item.id)}
              style={{ animationDelay: `${index * 60}ms` }}
            >
              <Image
                src={item.image || "/placeholder.svg"}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-all duration-500" />
              <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                <span className="text-background text-xs tracking-[0.2em] uppercase mb-2">{item.category}</span>
                <span className="text-background font-serif text-xl md:text-2xl">{item.title}</span>
              </div>
            </div>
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

        {/* Lightbox */}
        <Dialog open={selectedImage !== null} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="max-w-5xl p-0 bg-foreground border-none overflow-hidden">
            <DialogTitle className="sr-only">{selectedItem?.title || "Image du portfolio"}</DialogTitle>
            {selectedItem && (
              <div className="relative">
                <div className="relative aspect-[3/4] md:aspect-[4/3]">
                  <Image
                    src={selectedItem.image || "/placeholder.svg"}
                    alt={selectedItem.title}
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-foreground/80 to-transparent">
                  <span className="text-background/70 text-xs tracking-[0.2em] uppercase">{selectedItem.category}</span>
                  <h3 className="text-background font-serif text-2xl mt-1">{selectedItem.title}</h3>
                  <p className="text-background/50 text-xs mt-1">
                    {filteredPortfolio.findIndex(i => i.id === selectedImage) + 1} / {filteredPortfolio.length}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-4 right-4 text-background hover:bg-background/20"
                  onClick={() => setSelectedImage(null)}
                >
                  <X className="h-6 w-6" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-background hover:bg-background/20"
                  onClick={handlePrevious}
                >
                  <ChevronLeft className="h-8 w-8" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-background hover:bg-background/20"
                  onClick={handleNext}
                >
                  <ChevronRight className="h-8 w-8" />
                </Button>
              </div>
            )}
          </DialogContent>
        </Dialog>

      </div>
    </section>
  )
}
