import Image from "next/image"
import Link from "next/link"
import { siteConfig } from "@/lib/data"
import { Instagram, MessageCircle, Phone, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Image
              src="/images/img-3305.jpeg"
              alt="Sarra Chorfane Logo"
              width={80}
              height={80}
              className="rounded-full mb-6 invert"
            />
            <p className="text-background/70 text-sm leading-relaxed">
              Maquilleuse professionnelle spécialisée en maquillage mariée, glam et éditorial. Sublimez votre beauté
              naturelle.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-serif text-lg mb-6">Navigation</h4>
            <nav className="flex flex-col gap-3">
              <Link href="#accueil" className="text-background/70 hover:text-background transition-colors text-sm">
                Accueil
              </Link>
              <Link href="#portfolio" className="text-background/70 hover:text-background transition-colors text-sm">
                Portfolio
              </Link>
              <Link href="#services" className="text-background/70 hover:text-background transition-colors text-sm">
                Services & Tarifs
              </Link>
              <Link href="#robes" className="text-background/70 hover:text-background transition-colors text-sm">
                Robes
              </Link>
              <Link href="#soins" className="text-background/70 hover:text-background transition-colors text-sm">
                Soins
              </Link>
              <Link href="#contact" className="text-background/70 hover:text-background transition-colors text-sm">
                Contact
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg mb-6">Contact</h4>
            <div className="space-y-4">
              <a
                href={`tel:${siteConfig.phone}`}
                className="flex items-center gap-3 text-background/70 hover:text-background transition-colors text-sm"
              >
                <Phone className="h-4 w-4" />
                {siteConfig.phone}
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-3 text-background/70 hover:text-background transition-colors text-sm"
              >
                <Mail className="h-4 w-4" />
                {siteConfig.email}
              </a>
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-background/70 hover:text-background transition-colors text-sm"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-background/70 hover:text-background transition-colors text-sm"
              >
                <Instagram className="h-4 w-4" />
                Instagram
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-background/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-background/50 text-xs">
            © {new Date().getFullYear()} {siteConfig.name}. Tous droits réservés.
          </p>
          <p className="text-background/50 text-xs">{siteConfig.tagline}</p>
        </div>
      </div>
    </footer>
  )
}
