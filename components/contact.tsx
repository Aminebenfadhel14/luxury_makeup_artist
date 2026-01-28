"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { siteConfig, robes, soins } from "@/lib/data"
import { Phone, Mail, MapPin, Instagram, MessageCircle, Check, AlertCircle, Loader2 } from "lucide-react"
import Image from "next/image"

export function Contact() {
  const searchParams = useSearchParams()
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    nom: "",
    telephone: "",
    email: "",
    contactMethod: "whatsapp",
    demandType: "",
    robe: "",
    soin: "",
    dateEvenement: "",
    dateRdv: "",
    ville: "",
    message: "",
  })

  // Pré-remplir le formulaire depuis l'URL
  useEffect(() => {
    const serviceParam = searchParams.get("service")
    const robeParam = searchParams.get("robe")
    const soinParam = searchParams.get("soin")

    if (serviceParam) {
      setFormData((prev) => ({ ...prev, demandType: "maquillage" }))
    } else if (robeParam) {
      setFormData((prev) => ({ ...prev, demandType: "robe", robe: robeParam }))
    } else if (soinParam) {
      setFormData((prev) => ({ ...prev, demandType: "soin", soin: soinParam }))
    }
  }, [searchParams])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        const payload = await response.json()
        throw new Error(payload.error || "Une erreur est survenue. Merci de réessayer.")
      }

      setIsSubmitted(true)
      setFormData({
        nom: "",
        telephone: "",
        email: "",
        contactMethod: "whatsapp",
        demandType: "",
        robe: "",
        soin: "",
        dateEvenement: "",
        dateRdv: "",
        ville: "",
        message: "",
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : "Impossible d'envoyer pour le moment.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  if (isSubmitted) {
    return (
      <section id="contact" className="py-24 md:py-32 bg-secondary">
        <div className="container mx-auto px-6">
          <div className="max-w-xl mx-auto text-center">
            <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-8">
              <Check className="h-10 w-10 text-foreground" />
            </div>
            <h2 className="font-serif text-3xl md:text-4xl mb-4">Merci pour votre message !</h2>
            <p className="text-muted-foreground mb-8">
              Sarra vous contactera très bientôt pour confirmer votre rendez-vous.
            </p>
            <Button onClick={() => setIsSubmitted(false)} variant="outline" className="rounded-none border-foreground">
              Envoyer un autre message
            </Button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="contact" className="py-24 md:py-32 bg-secondary">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-sm tracking-[0.3em] text-foreground/60 uppercase">Réservation</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light mt-4 mb-6">Prendre Rendez-vous</h2>
          <div className="h-px w-24 bg-accent mx-auto" />
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="lg:col-span-2">
            <div className="sticky top-32">
              {/* Logo */}
              <div className="mb-8">
                <Image
                  src="/images/img-3305.jpeg"
                  alt="Sarra Chorfane Logo"
                  width={100}
                  height={100}
                  className="rounded-full"
                />
              </div>

              <h3 className="font-serif text-2xl mb-6">Contactez-moi</h3>

              <div className="space-y-4 mb-8">
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Phone className="h-5 w-5" />
                  <span>{siteConfig.phone}</span>
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Mail className="h-5 w-5" />
                  <span>{siteConfig.email}</span>
                </a>
                <div className="flex items-center gap-4 text-muted-foreground">
                  <MapPin className="h-5 w-5" />
                  <span>{siteConfig.address}</span>
                </div>
              </div>

              {/* Quick Contact Buttons */}
              <div className="flex gap-3">
                <Button
                  asChild
                  variant="outline"
                  size="icon"
                  className="rounded-none border-foreground hover:bg-foreground hover:text-background bg-transparent"
                >
                  <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                    <MessageCircle className="h-5 w-5" />
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="icon"
                  className="rounded-none border-foreground hover:bg-foreground hover:text-background bg-transparent"
                >
                  <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                    <Instagram className="h-5 w-5" />
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="icon"
                  className="rounded-none border-foreground hover:bg-foreground hover:text-background bg-transparent"
                >
                  <a href={`tel:${siteConfig.phone}`} aria-label="Téléphone">
                    <Phone className="h-5 w-5" />
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="bg-card p-8 md:p-10 shadow-sm">
              <div className="grid gap-6">
                {/* Name & Phone */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="nom">Nom & Prénom *</Label>
                    <Input
                      id="nom"
                      required
                      value={formData.nom}
                      onChange={(e) => handleChange("nom", e.target.value)}
                      className="rounded-none border-border focus:border-foreground"
                      placeholder="Votre nom complet"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="telephone">Téléphone *</Label>
                    <Input
                      id="telephone"
                      type="tel"
                      required
                      value={formData.telephone}
                      onChange={(e) => handleChange("telephone", e.target.value)}
                      className="rounded-none border-border focus:border-foreground"
                      placeholder="+33 6 00 00 00 00"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    className="rounded-none border-border focus:border-foreground"
                    placeholder="votre@email.com"
                  />
                </div>

                {/* Contact Method */}
                <div className="space-y-3">
                  <Label>Méthode de contact préférée</Label>
                  <RadioGroup
                    value={formData.contactMethod}
                    onValueChange={(value) => handleChange("contactMethod", value)}
                    className="flex flex-wrap gap-4"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="whatsapp" id="whatsapp" />
                      <Label htmlFor="whatsapp" className="font-normal cursor-pointer">
                        WhatsApp
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="appel" id="appel" />
                      <Label htmlFor="appel" className="font-normal cursor-pointer">
                        Appel
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="email" id="contact-email" />
                      <Label htmlFor="contact-email" className="font-normal cursor-pointer">
                        Email
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Request Type */}
                <div className="space-y-2">
                  <Label htmlFor="demandType">Type de demande *</Label>
                  <Select value={formData.demandType} onValueChange={(value) => handleChange("demandType", value)}>
                    <SelectTrigger className="rounded-none border-border">
                      <SelectValue placeholder="Sélectionnez..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="maquillage">Maquillage</SelectItem>
                      <SelectItem value="robe">Robe</SelectItem>
                      <SelectItem value="soin">Soin</SelectItem>
                      <SelectItem value="autre">Autre</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Conditional: Robe Selection */}
                {formData.demandType === "robe" && (
                  <div className="space-y-2">
                    <Label htmlFor="robe">Sélection de la robe</Label>
                    <Select value={formData.robe} onValueChange={(value) => handleChange("robe", value)}>
                      <SelectTrigger className="rounded-none border-border">
                        <SelectValue placeholder="Choisir une robe..." />
                      </SelectTrigger>
                      <SelectContent>
                        {robes.map((robe) => (
                          <SelectItem key={robe.id} value={robe.id}>
                            {robe.name} - {robe.price}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {/* Conditional: Soin Selection */}
                {formData.demandType === "soin" && (
                  <div className="space-y-2">
                    <Label htmlFor="soin">Sélection du soin</Label>
                    <Select value={formData.soin} onValueChange={(value) => handleChange("soin", value)}>
                      <SelectTrigger className="rounded-none border-border">
                        <SelectValue placeholder="Choisir un soin..." />
                      </SelectTrigger>
                      <SelectContent>
                        {soins.map((soin) => (
                          <SelectItem key={soin.id} value={soin.id}>
                            {soin.name} - {soin.price}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {/* Event Date (for makeup) */}
                {formData.demandType === "maquillage" && (
                  <div className="space-y-2">
                    <Label htmlFor="dateEvenement">Date de l'événement</Label>
                    <Input
                      id="dateEvenement"
                      type="date"
                      value={formData.dateEvenement}
                      onChange={(e) => handleChange("dateEvenement", e.target.value)}
                      className="rounded-none border-border focus:border-foreground"
                    />
                  </div>
                )}

                {/* Appointment Date/Time */}
                <div className="space-y-2">
                  <Label htmlFor="dateRdv">Date/Heure souhaitée pour le rendez-vous</Label>
                  <Input
                    id="dateRdv"
                    type="datetime-local"
                    value={formData.dateRdv}
                    onChange={(e) => handleChange("dateRdv", e.target.value)}
                    className="rounded-none border-border focus:border-foreground"
                  />
                </div>

                {/* City/Address */}
                <div className="space-y-2">
                  <Label htmlFor="ville">Ville / Adresse (optionnel)</Label>
                  <Input
                    id="ville"
                    value={formData.ville}
                    onChange={(e) => handleChange("ville", e.target.value)}
                    className="rounded-none border-border focus:border-foreground"
                    placeholder="Votre ville ou adresse"
                  />
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    className="rounded-none border-border focus:border-foreground min-h-[120px]"
                    placeholder="Décrivez votre projet, vos envies..."
                  />
                </div>

                {error && (
                  <div className="flex items-start gap-2 text-sm text-destructive">
                    <AlertCircle className="h-4 w-4 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                {/* Submit */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-foreground text-background hover:bg-foreground/90 rounded-none py-6 text-sm tracking-[0.2em] uppercase mt-4"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Envoi en cours...
                    </span>
                  ) : (
                    "Envoyer ma demande"
                  )}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-4">Vos informations ne sont utilisées que pour vous recontacter.</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
