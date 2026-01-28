import { NextResponse } from "next/server"
import { z } from "zod"
import { services, robes, soins, siteConfig } from "@/lib/data"

type ChatMessage = { role: "user" | "assistant"; content: string }

const chatSchema = z.object({
  messages: z.array(z.object({ role: z.enum(["user", "assistant"]), content: z.string() })).min(1),
})

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const parsed = chatSchema.safeParse(body)

  if (!parsed.success) {
    return NextResponse.json({ error: "Requête invalide" }, { status: 400 })
  }

  const lastUser = [...parsed.data.messages].reverse().find((m) => m.role === "user")
  if (!lastUser) {
    return NextResponse.json({ error: "Aucun message utilisateur" }, { status: 400 })
  }

  const { reply, suggestions } = buildReply(lastUser.content)

  return NextResponse.json({ reply, suggestions })
}

function buildReply(message: string) {
  const text = message.toLowerCase()
  let reply = "Je suis SarraBot, je peux vous guider sur les maquillages, robes et soins disponibles."
  let suggestions: string[] = ["Voir les disponibilités", "Choisir un maquillage mariée", "Louer une robe"]

  if (text.includes("contact") || text.includes("appeler") || text.includes("téléphone") || text.includes("whatsapp")) {
    reply = `Je reste joignable au ${siteConfig.phone} ou par WhatsApp (${siteConfig.whatsapp}). Vous pouvez aussi remplir le formulaire pour que je vous rappelle.`
    suggestions = ["Envoyer mon numéro", "Fixer un rendez-vous", "Parler maquillage mariée"]
  } else if (text.includes("robe")) {
    const robesList = robes
      .slice(0, 3)
      .map((robe) => `${robe.name} (${robe.color}) — ${robe.price}${robe.available ? " disponible" : " non disponible"}`)
      .join("\n")
    reply = `Voici mes pièces phares actuellement :\n${robesList}\nDites-moi votre date et votre taille, je vérifie la disponibilité.`
    suggestions = ["Je veux la Riviera Dorée", "Vérifier la taille 38", "Quel acompte pour la robe ?"]
  } else if (text.includes("soin")) {
    const soinList = soins.slice(0, 3).map((s) => `${s.name} — ${s.price}`).join(" | ")
    reply = `Côté soins, je propose ${soinList}. Quel est votre objectif (éclat, regard, cils) et la date de l'événement ?`
    suggestions = ["Préparer ma peau", "Restructuration des sourcils", "Calendrier avant mariage"]
  } else if (text.includes("maquillage") || text.includes("makeup") || text.includes("prix")) {
    const makeup = services
      .filter((s) => s.id === "mariee" || s.id === "soiree" || s.id === "shooting")
      .map((s) => `${s.name} — ${s.price} (${s.duration})`)
      .join(" | ")
    reply = `Je propose ${makeup}. Partagez la date, l'horaire souhaité et le lieu pour bloquer un créneau.`
    suggestions = ["Disponibilités pour le mariage", "Essai maquillage", "Maquillage soirée"]
  } else if (text.includes("dispo") || text.includes("disponible") || text.includes("réserver") || text.includes("rdv")) {
    reply = "Indiquez la date et l'heure souhaitées ainsi que le service (maquillage, robe ou soin). Je confirme la disponibilité ou vous propose une alternative."
    suggestions = ["12 avril 2026", "Maquillage + coiffure", "Location robe + maquillage"]
  } else if (text.includes("adresse") || text.includes("où") || text.includes("localisation")) {
    reply = `Je suis basée à ${siteConfig.address}. Je me déplace aussi sur demande (frais selon distance). Donnez-moi le lieu exact pour un devis déplacement.`
    suggestions = ["Devis déplacement", "Intervention domicile", "Rendez-vous au studio"]
  } else {
    reply = "Je peux vous aider à choisir un look, vérifier une dispo ou préparer un devis personnalisé. Dites-moi votre date et le service souhaité."
  }

  return { reply, suggestions }
}
