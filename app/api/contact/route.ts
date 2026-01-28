import { NextResponse } from "next/server"
import { z } from "zod"
import { promises as fs } from "fs"
import path from "path"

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
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
  const now = Date.now()
  const rate = rateMap.get(ip)

  if (rate && rate.reset > now && rate.count >= LIMIT) {
    return NextResponse.json({ error: "Trop de demandes, réessayez dans quelques minutes." }, { status: 429 })
  }

  const body = await request.json().catch(() => null)
  if (!body) {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 })
  }

  const parseResult = submissionSchema.safeParse(body)
  if (!parseResult.success) {
    return NextResponse.json({ error: "Certains champs sont invalides." }, { status: 400 })
  }

  const data = { ...parseResult.data, ip, receivedAt: new Date().toISOString() }

  // Persist lead locally (JSONL)
  await saveLead(data)

  rateMap.set(ip, {
    count: rate && rate.reset > now ? rate.count + 1 : 1,
    reset: rate && rate.reset > now ? rate.reset : now + WINDOW_MS,
  })

  return NextResponse.json({ success: true })
}

async function saveLead(entry: Record<string, unknown>) {
  const dir = path.join(process.cwd(), ".data")
  await fs.mkdir(dir, { recursive: true })
  const filePath = path.join(dir, "leads.jsonl")
  const line = `${JSON.stringify(entry)}\n`
  await fs.appendFile(filePath, line, "utf8")
}
