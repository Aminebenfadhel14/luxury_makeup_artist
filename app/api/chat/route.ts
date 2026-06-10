import { z } from "zod"
import { siteConfig, policies } from "@/lib/data"
import { getServices, getRobes, getSoins } from "@/lib/catalogue"
import { createLead } from "@/lib/db"

// ─── Rate limiting (20 req / 1 min par IP) ────────────────────────────────────
type RateEntry = { count: number; reset: number }
const chatRateMap = new Map<string, RateEntry>()
const CHAT_LIMIT = 20
const CHAT_WINDOW = 60 * 1000

const chatSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().max(2000),
      })
    )
    .min(1)
    .max(20),
})

// Marker emitted by the AI at end of response when a lead is captured
const LEAD_RE = /\[LEAD:([\s\S]*?)\]\s*$/

// ─── System prompt ────────────────────────────────────────────────────────────

function buildSystemPrompt(): string {
  const svcList = getServices()
    .map((s) => `• ${s.name} (${s.duration}) — ${s.price}`)
    .join("\n")
  const robeList = getRobes()
    .map(
      (r) =>
        `• ${r.name} — Couleur : ${r.color}, Tailles : ${r.sizes.join(", ")} — ${
          r.available ? "Disponible" : "Non disponible"
        }`
    )
    .join("\n")
  const soinList = getSoins()
    .map((s) => `• ${s.name} (${s.duration}) — ${s.recommended}`)
    .join("\n")

  return `Tu es SarraBot, l'assistante virtuelle de ${siteConfig.name}, ${siteConfig.tagline}, basée à ${siteConfig.address}.

CONTACT
- Téléphone / WhatsApp : +216 ${siteConfig.phone}
- Email : ${siteConfig.email}

SERVICES DE MAQUILLAGE
${svcList}

LOCATION DE ROBES
${robeList}

SOINS
${soinList}

POLITIQUE
- ${policies.deposit}
- ${policies.cancellation}
- ${policies.travel}

RÈGLES ABSOLUES
1. Réponds UNIQUEMENT en français, avec une tonalité chaleureuse et élégante.
2. Ne communique jamais de prix précis (tout est sur devis) ; oriente vers un contact.
3. Si le client souhaite réserver ou obtenir un devis, demande son prénom, puis son numéro de téléphone.
4. Dès que tu disposes du PRÉNOM et du NUMÉRO DE TÉLÉPHONE, confirme la prise en charge et ajoute, sur une nouvelle ligne en toute fin de réponse, le marqueur ci-dessous EXACTEMENT (il sera supprimé avant affichage, ne le mentionne jamais) :
[LEAD:{"nom":"PRENOM","telephone":"NUMERO","service":"SERVICE_OU_null","date":"DATE_OU_null"}]
5. Pour tout ce que tu ignores, oriente vers le +216 ${siteConfig.phone}.`
}

// ─── Suggestions statiques ────────────────────────────────────────────────────

function getSuggestions(lastMsg: string): string[] {
  const t = lastMsg.toLowerCase()
  if (t.includes("robe"))
    return ["Quelle taille est disponible ?", "Quel est l'acompte ?", "Voir les soins"]
  if (t.includes("soin") || t.includes("cil") || t.includes("sourcil"))
    return ["Pack mariée complet", "Soins des cils", "Voir les robes"]
  if (t.includes("maquillage") || t.includes("mariée") || t.includes("mariage"))
    return ["Essai maquillage", "Maquillage soirée", "Pack mariée complet"]
  if (t.includes("prix") || t.includes("devis") || t.includes("tarif"))
    return ["Réserver un créneau", "Politique d'acompte", "Contacter par WhatsApp"]
  if (t.includes("réserver") || t.includes("dispo") || t.includes("rdv"))
    return ["Choisir un maquillage", "Louer une robe", "Voir les soins"]
  return ["Vérifier une date", "Voir les robes", "Préparer un devis"]
}

// ─── Fallback statique (sans API) ─────────────────────────────────────────────

function buildFallbackReply(messages: { role: string; content: string }[]): string {
  const last =
    [...messages].reverse().find((m) => m.role === "user")?.content.toLowerCase() ?? ""

  if (last.includes("robe"))
    return `Voici les robes disponibles :\n${getRobes()
      .filter((r) => r.available)
      .map((r) => `• ${r.name} (${r.color})`)
      .join("\n")}\nContactez Sarra au +216 ${siteConfig.phone} pour réserver.`

  if (last.includes("soin"))
    return `Soins disponibles : ${getSoins()
      .slice(0, 3)
      .map((s) => s.name)
      .join(", ")}. Contactez Sarra au +216 ${siteConfig.phone}.`

  if (last.includes("maquillage") || last.includes("prix"))
    return `Prestations : ${getServices()
      .slice(0, 3)
      .map((s) => s.name)
      .join(", ")} (sur devis). Contactez Sarra au +216 ${siteConfig.phone}.`

  return `Je suis temporairement indisponible. Contactez Sarra directement au +216 ${siteConfig.phone} ou sur WhatsApp.`
}

function sseResponse(stream: ReadableStream): Response {
  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  })
}

function fallbackStream(
  messages: { role: string; content: string }[],
  suggestions: string[]
): Response {
  const reply = buildFallbackReply(messages)
  const enc = new TextEncoder()
  return sseResponse(
    new ReadableStream({
      start(ctrl) {
        const send = (d: object) =>
          ctrl.enqueue(enc.encode(`data: ${JSON.stringify(d)}\n\n`))
        send({ type: "text", content: reply })
        send({ type: "suggestions", content: suggestions })
        ctrl.enqueue(enc.encode("data: [DONE]\n\n"))
        ctrl.close()
      },
    })
  )
}

// ─── Route handler ────────────────────────────────────────────────────────────

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown"
  const now = Date.now()
  const rate = chatRateMap.get(ip)
  if (rate && rate.reset > now && rate.count >= CHAT_LIMIT) {
    return new Response("Trop de messages, réessayez dans une minute.", { status: 429 })
  }
  chatRateMap.set(ip, {
    count: rate && rate.reset > now ? rate.count + 1 : 1,
    reset: rate && rate.reset > now ? rate.reset : now + CHAT_WINDOW,
  })

  const body = await request.json().catch(() => null)
  const parsed = chatSchema.safeParse(body)
  if (!parsed.success) return new Response("Requête invalide", { status: 400 })

  const { messages } = parsed.data
  const lastUser =
    [...messages].reverse().find((m) => m.role === "user")?.content ?? ""
  const suggestions = getSuggestions(lastUser)

  const apiKey = process.env.GROQ_API_KEY
  if (!apiKey) {
    console.warn("[chat] GROQ_API_KEY absent — fallback statique")
    return fallbackStream(messages, suggestions)
  }

  const cleanHistory = messages.map((m) => ({
    ...m,
    content:
      m.role === "assistant" ? m.content.replace(LEAD_RE, "").trimEnd() : m.content,
  }))

  let aiRes: Response
  try {
    aiRes = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [{ role: "system", content: buildSystemPrompt() }, ...cleanHistory],
        stream: true,
        max_tokens: 600,
        temperature: 0.7,
      }),
    })
  } catch (err) {
    console.error("[chat] Erreur réseau Groq:", err)
    return fallbackStream(messages, suggestions)
  }

  if (!aiRes.ok || !aiRes.body) {
    const errText = await aiRes.text().catch(() => "")
    console.error(`[chat] Groq HTTP ${aiRes.status}:`, errText)
    return fallbackStream(messages, suggestions)
  }

  const enc = new TextEncoder()

  const stream = new ReadableStream({
    async start(ctrl) {
      const send = (d: object) =>
        ctrl.enqueue(enc.encode(`data: ${JSON.stringify(d)}\n\n`))

      const reader = aiRes.body!.getReader()
      const decoder = new TextDecoder()
      let dsBuffer = ""
      let fullText = ""

      try {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          dsBuffer += decoder.decode(value, { stream: true })
          const parts = dsBuffer.split("\n\n")
          dsBuffer = parts.pop() ?? ""

          for (const part of parts) {
            for (const line of part.split("\n")) {
              if (!line.startsWith("data: ")) continue
              const payload = line.slice(6).trim()
              if (payload === "[DONE]") continue
              try {
                const chunk = JSON.parse(payload)
                const text: string | undefined = chunk.choices?.[0]?.delta?.content
                if (text) {
                  fullText += text
                  send({ type: "text", content: text })
                }
              } catch {
                // malformed chunk — ignore
              }
            }
          }
        }
      } finally {
        reader.releaseLock()
      }

      // Detect lead marker, save to DB, send stripped content to client
      const markerMatch = LEAD_RE.exec(fullText)
      if (markerMatch) {
        try {
          const ld = JSON.parse(markerMatch[1])
          if (ld.nom && ld.telephone) {
            createLead({
              nom: ld.nom,
              telephone: ld.telephone,
              email: null,
              contactMethod: "chatbot",
              demandType: ld.service ?? null,
              robe: null,
              soin: null,
              dateEvenement: ld.date ?? null,
              dateRdv: null,
              ville: null,
              message: "Lead capturé via chatbot",
              ip,
              receivedAt: new Date().toISOString(),
            })
          }
        } catch {
          // invalid JSON in marker — skip
        }
        // Replace streamed content with clean version (no marker)
        send({ type: "done", content: fullText.replace(LEAD_RE, "").trimEnd() })
      }

      send({ type: "suggestions", content: suggestions })
      ctrl.enqueue(enc.encode("data: [DONE]\n\n"))
      ctrl.close()
    },
  })

  return sseResponse(stream)
}
