import { NextResponse } from "next/server"
import { z } from "zod"
import { createLead } from "@/lib/db"
import { sendConfirmationEmails } from "@/lib/email"

const submissionSchema = z.object({
  nom: z.string().min(2),
  telephone: z.string().min(6),
  email: z.string().email().optional().or(z.literal("")),
  contactMethod: z.enum(["whatsapp", "appel", "email"]),
  demandType: z.enum(["maquillage", "robe", "soin", "autre", ""]),
  robe: z.string().optional(),
  soin: z.string().optional(),
  dateEvenement: z.string().optional(),
  dateRdv: z.string().optional(),
  ville: z.string().optional(),
  message: z.string().optional(),
})

type RateEntry = { count: number; reset: number }
const rateMap = new Map<string, RateEntry>()
const WINDOW_MS = 15 * 60 * 1000
const LIMIT = 6

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown"
  const now = Date.now()
  const rate = rateMap.get(ip)

  if (rate && rate.reset > now && rate.count >= LIMIT) {
    return NextResponse.json(
      { error: "Trop de demandes, réessayez dans quelques minutes." },
      { status: 429 }
    )
  }

  const body = await request.json().catch(() => null)
  if (!body) {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 })
  }

  const parsed = submissionSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Certains champs sont invalides." },
      { status: 400 }
    )
  }

  const { data } = parsed

  const leadData = {
    nom: data.nom,
    telephone: data.telephone,
    email: data.email || null,
    contactMethod: data.contactMethod,
    demandType: data.demandType || null,
    robe: data.robe || null,
    soin: data.soin || null,
    dateEvenement: data.dateEvenement || null,
    dateRdv: data.dateRdv || null,
    ville: data.ville || null,
    message: data.message || null,
    ip,
    receivedAt: new Date().toISOString(),
  }

  await createLead(leadData)
  sendConfirmationEmails(leadData).catch(console.error)

  rateMap.set(ip, {
    count: rate && rate.reset > now ? rate.count + 1 : 1,
    reset: rate && rate.reset > now ? rate.reset : now + WINDOW_MS,
  })

  return NextResponse.json({ success: true })
}
