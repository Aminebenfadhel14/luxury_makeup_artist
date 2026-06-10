"use client"

import { useState } from "react"
import Image from "next/image"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { achievements } from "@/lib/data"
import { Award, ChevronLeft, ChevronRight, Trophy, X } from "lucide-react"

export function Certifications() {
  const categories = ["Tous", ...new Set(achievements.map((item) => item.type))]
  const [activeCategory, setActiveCategory] = useState("Tous")
  const [selectedId, setSelectedId] = useState<number | null>(null)

  const filteredAchievements =
    activeCategory === "Tous" ? achievements : achievements.filter((item) => item.type === activeCategory)

  const selectedIndex = filteredAchievements.findIndex((item) => item.id === selectedId)
  const selectedItem = selectedIndex >= 0 ? filteredAchievements[selectedIndex] : null

  const handlePrevious = () => {
    if (selectedIndex < 0) return
    const prevIndex = selectedIndex > 0 ? selectedIndex - 1 : filteredAchievements.length - 1
    setSelectedId(filteredAchievements[prevIndex].id)
  }

  const handleNext = () => {
    if (selectedIndex < 0) return
    const nextIndex = selectedIndex < filteredAchievements.length - 1 ? selectedIndex + 1 : 0
    setSelectedId(filteredAchievements[nextIndex].id)
  }

  return (
    <section id="certifications" className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_85%_10%,color-mix(in_oklch,var(--accent)_20%,transparent),transparent_35%)]" />
      <div className="container mx-auto px-6">
        <div className="text-center mb-10 md:mb-14">
          <span className="text-sm tracking-[0.3em] text-foreground/60 uppercase">Expertise Vérifiée</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light mt-4 mb-6">Certificats & Récompenses</h2>
          <p className="max-w-2xl mx-auto text-muted-foreground">
            Formations internationales, distinctions métier et parcours reconnu dans l'univers beauté.
          </p>
          <div className="h-px w-24 bg-accent mx-auto mt-6" />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((category) => (
            <Button
              key={category}
              type="button"
              variant="ghost"
              onClick={() => setActiveCategory(category)}
              className={`rounded-none border px-5 py-2 text-xs tracking-[0.15em] uppercase transition-colors ${
                activeCategory === category
                  ? "border-foreground bg-foreground text-background"
                  : "border-border text-foreground/70 hover:text-foreground"
              }`}
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {filteredAchievements.map((item, index) => {
            const isFeatured = index === 0
            const cardClass = isFeatured
              ? "md:col-span-7 lg:col-span-8 md:row-span-2"
              : "md:col-span-5 lg:col-span-4"

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`group relative text-left overflow-hidden border border-border/80 bg-card/80 backdrop-blur-sm shadow-sm hover:shadow-xl transition-all duration-500 ${cardClass}`}
              >
                <div className={`relative ${isFeatured ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
                  <Image
                    src={item.thumbnail || item.image}
                    alt={`${item.title} - ${item.organization}`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/20 to-transparent" />
                </div>
                <div className="absolute top-4 left-4">
                  <Badge className="rounded-none bg-background/90 text-foreground border border-border/70 hover:bg-background/90">
                    {item.type}
                  </Badge>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                  <div className="flex items-center gap-2 text-background/80 mb-2">
                    {item.type === "Récompense" ? <Trophy className="h-4 w-4 text-accent" /> : <Award className="h-4 w-4 text-accent" />}
                    <span className="text-xs tracking-[0.2em] uppercase">{item.date}</span>
                  </div>
                  <h3 className={`font-serif ${isFeatured ? "text-3xl md:text-4xl" : "text-2xl"} text-background mb-1`}>
                    {item.title}
                  </h3>
                  <p className="text-sm text-background/75">{item.organization}</p>
                </div>
              </button>
            )
          })}
        </div>


        <Dialog open={selectedId !== null} onOpenChange={() => setSelectedId(null)}>
          <DialogContent className="max-w-6xl p-0 bg-foreground border-none overflow-hidden">
            <DialogTitle className="sr-only">{selectedItem?.title || "Certification"}</DialogTitle>
            {selectedItem && (
              <div className="relative">
                <div className="relative aspect-[4/3] md:aspect-[16/10]">
                  <Image src={selectedItem.image} alt={selectedItem.title} fill className="object-contain" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-foreground/85 to-transparent">
                  <div className="flex items-center gap-2 mb-2">
                    <Award className="h-4 w-4 text-accent" />
                    <span className="text-background/80 text-xs tracking-[0.2em] uppercase">{selectedItem.type}</span>
                  </div>
                  <h3 className="text-background font-serif text-2xl md:text-3xl">{selectedItem.title}</h3>
                  <p className="text-background/70 text-sm mt-1">
                    {selectedItem.organization} • {selectedItem.date}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-4 right-4 text-background hover:bg-background/20"
                  onClick={() => setSelectedId(null)}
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
