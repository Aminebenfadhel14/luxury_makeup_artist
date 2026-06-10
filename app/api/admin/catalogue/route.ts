import { NextResponse } from "next/server"
import { z } from "zod"
import { getServices, getRobes, getSoins } from "@/lib/catalogue"
import { upsertCatalogueItem, deleteCatalogueItem } from "@/lib/db"

export async function GET() {
  const [services, robes, soins] = await Promise.all([
    getServices(),
    getRobes(),
    getSoins(),
  ])
  return NextResponse.json({ services, robes, soins })
}

const patchSchema = z.object({
  type: z.enum(["service", "robe", "soin"]),
  id: z.string().min(1),
  data: z.record(z.unknown()),
})

export async function PATCH(request: Request) {
  const body = await request.json().catch(() => null)
  const parsed = patchSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: "Données invalides." }, { status: 400 })
  }
  const { type, id, data } = parsed.data
  await upsertCatalogueItem(type, id, data)
  return NextResponse.json({ success: true })
}

const deleteSchema = z.object({ id: z.string().min(1) })

export async function DELETE(request: Request) {
  const body = await request.json().catch(() => null)
  const parsed = deleteSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: "Données invalides." }, { status: 400 })
  }
  await deleteCatalogueItem(parsed.data.id)
  return NextResponse.json({ success: true })
}
