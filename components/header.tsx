"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Accueil", href: "#accueil" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "Certificats", href: "#certifications" },
  { name: "Services", href: "#services" },
  { name: "Robes", href: "#robes" },
  { name: "Soins", href: "#soins" },
  { name: "À propos", href: "#apropos" },
  { name: "Contact", href: "#contact" },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled ? "bg-background/95 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-6",
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="#accueil" className="relative z-10">
          <Image
            src="/images/img-3305.jpeg"
            alt="Sarra Chorfane Logo"
            width={60}
            height={60}
            className="rounded-full"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm tracking-wide text-foreground/80 hover:text-foreground transition-colors duration-300 font-medium"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <Button
            asChild
            className="bg-foreground text-background hover:bg-foreground/90 rounded-none px-6 py-5 text-sm tracking-wider"
          >
            <Link href="#contact">Prendre RDV</Link>
          </Button>
        </div>

        {/* Mobile Menu */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="ghost" size="icon" className="relative z-10">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Ouvrir le menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-full sm:w-[400px] bg-background p-0">
            <SheetTitle className="sr-only">Menu de navigation</SheetTitle>
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between p-6 border-b border-border">
                <Image
                  src="/images/img-3305.jpeg"
                  alt="Sarra Chorfane Logo"
                  width={50}
                  height={50}
                  className="rounded-full"
                />
                <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                  <X className="h-6 w-6" />
                </Button>
              </div>
              <nav className="flex flex-col p-6 gap-1">
                {navigation.map((item, index) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="py-4 text-lg font-serif tracking-wide text-foreground hover:text-accent transition-colors border-b border-border/50"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto p-6">
                <Button
                  asChild
                  className="w-full bg-foreground text-background hover:bg-foreground/90 rounded-none py-6 text-sm tracking-wider"
                  onClick={() => setIsOpen(false)}
                >
                  <Link href="#contact">Prendre Rendez-vous</Link>
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
