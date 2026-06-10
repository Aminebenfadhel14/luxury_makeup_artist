import { NextResponse } from "next/server"
import { z } from "zod"
import { getLeads, updateLeadStatus, getLeadStats, type LeadStatus } from "@/lib/db"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const status = searchParams.get("status") as LeadStatus | null
  const demandType = searchParams.get("demandType") ?? undefined

  const [leads, stats] = await Promise.all([
    getLeads({ status: status ?? undefined, demandType }),
    getLeadStats(),
  ])

  return NextResponse.json({ leads, stats })
}

const patchSchema = z.object({
  id: z.number().int().positive(),
  status: z.enum(["new", "contacted", "closed"]),
})

export async function PATCH(request: Request) {
  const body = await request.json().catch(() => null)
  const parsed = patchSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: "Données invalides." }, { status: 400 })
  }
  await updateLeadStatus(parsed.data.id, parsed.data.status)
  return NextResponse.json({ success: true })
}
