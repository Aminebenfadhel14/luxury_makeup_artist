import { neon } from "@neondatabase/serverless"
import { env } from "./env"

const sql = neon(env.DATABASE_URL)

export async function initDb(): Promise<void> {
  await sql`
    CREATE TABLE IF NOT EXISTS leads (
      id              SERIAL PRIMARY KEY,
      nom             TEXT NOT NULL,
      telephone       TEXT NOT NULL,
      email           TEXT,
      "contactMethod" TEXT,
      "demandType"    TEXT,
      robe            TEXT,
      soin            TEXT,
      "dateEvenement" TEXT,
      "dateRdv"       TEXT,
      ville           TEXT,
      message         TEXT,
      ip              TEXT,
      status          TEXT NOT NULL DEFAULT 'new',
      "receivedAt"    TEXT NOT NULL
    )
  `
  await sql`
    CREATE TABLE IF NOT EXISTS catalogue_overrides (
      id          TEXT PRIMARY KEY,
      type        TEXT NOT NULL,
      json_data   TEXT NOT NULL,
      "updatedAt" TEXT NOT NULL
    )
  `
}

// ─── Types ────────────────────────────────────────────────────────────────────

export type LeadStatus = "new" | "contacted" | "closed"

export type Lead = {
  id: number
  nom: string
  telephone: string
  email: string | null
  contactMethod: string | null
  demandType: string | null
  robe: string | null
  soin: string | null
  dateEvenement: string | null
  dateRdv: string | null
  ville: string | null
  message: string | null
  ip: string | null
  status: LeadStatus
  receivedAt: string
}

export type NewLead = Omit<Lead, "id" | "status">

// ─── CRUD ────────────────────────────────────────────────────────────────────

export async function createLead(data: NewLead): Promise<Lead> {
  const rows = await sql`
    INSERT INTO leads
      (nom, telephone, email, "contactMethod", "demandType", robe, soin,
       "dateEvenement", "dateRdv", ville, message, ip, "receivedAt")
    VALUES
      (${data.nom}, ${data.telephone}, ${data.email}, ${data.contactMethod},
       ${data.demandType}, ${data.robe}, ${data.soin}, ${data.dateEvenement},
       ${data.dateRdv}, ${data.ville}, ${data.message}, ${data.ip}, ${data.receivedAt})
    RETURNING *
  `
  return rows[0] as Lead
}

export async function getLeads(filters?: {
  status?: LeadStatus
  demandType?: string
}): Promise<Lead[]> {
  const { status, demandType } = filters ?? {}

  if (status && demandType) {
    return sql`
      SELECT * FROM leads
      WHERE status = ${status} AND "demandType" = ${demandType}
      ORDER BY "receivedAt" DESC
    ` as unknown as Lead[]
  }
  if (status) {
    return sql`
      SELECT * FROM leads WHERE status = ${status} ORDER BY "receivedAt" DESC
    ` as unknown as Lead[]
  }
  if (demandType) {
    return sql`
      SELECT * FROM leads WHERE "demandType" = ${demandType} ORDER BY "receivedAt" DESC
    ` as unknown as Lead[]
  }
  return sql`SELECT * FROM leads ORDER BY "receivedAt" DESC` as unknown as Lead[]
}

export async function getLeadById(id: number): Promise<Lead | null> {
  const rows = await sql`SELECT * FROM leads WHERE id = ${id}`
  return (rows[0] as Lead | undefined) ?? null
}

export async function updateLeadStatus(id: number, status: LeadStatus): Promise<void> {
  await sql`UPDATE leads SET status = ${status} WHERE id = ${id}`
}

// ─── Catalogue overrides ─────────────────────────────────────────────────────

export async function getCatalogueOverrides(type: string): Promise<Record<string, object>> {
  const rows = await sql`
    SELECT id, json_data FROM catalogue_overrides WHERE type = ${type}
  ` as { id: string; json_data: string }[]
  return Object.fromEntries(rows.map((r) => [r.id, JSON.parse(r.json_data)]))
}

export async function upsertCatalogueItem(type: string, id: string, data: object): Promise<void> {
  const jsonData = JSON.stringify(data)
  const updatedAt = new Date().toISOString()
  await sql`
    INSERT INTO catalogue_overrides (id, type, json_data, "updatedAt")
    VALUES (${id}, ${type}, ${jsonData}, ${updatedAt})
    ON CONFLICT (id) DO UPDATE SET
      json_data   = EXCLUDED.json_data,
      "updatedAt" = EXCLUDED."updatedAt"
  `
}

export async function deleteCatalogueItem(id: string): Promise<void> {
  await sql`DELETE FROM catalogue_overrides WHERE id = ${id}`
}

// ─── Lead stats ───────────────────────────────────────────────────────────────

export async function getLeadStats(): Promise<{
  total: number
  byStatus: Record<LeadStatus, number>
  byDemandType: Record<string, number>
  byDay: { date: string; count: number }[]
}> {
  const [totalRows, statusRows, typeRows, dayRows] = await Promise.all([
    sql`SELECT COUNT(*) AS c FROM leads`,
    sql`SELECT status, COUNT(*) AS c FROM leads GROUP BY status`,
    sql`SELECT "demandType", COUNT(*) AS c FROM leads WHERE "demandType" IS NOT NULL GROUP BY "demandType"`,
    sql`
      SELECT LEFT("receivedAt", 10) AS date, COUNT(*) AS count
      FROM leads
      GROUP BY 1
      ORDER BY 1 DESC
      LIMIT 30
    `,
  ])

  const total = Number((totalRows[0] as { c: string }).c)

  const byStatus: Record<string, number> = { new: 0, contacted: 0, closed: 0 }
  for (const r of statusRows as { status: string; c: string }[]) {
    byStatus[r.status] = Number(r.c)
  }

  const byDemandType: Record<string, number> = {}
  for (const r of typeRows as { demandType: string; c: string }[]) {
    byDemandType[r.demandType] = Number(r.c)
  }

  return {
    total,
    byStatus: byStatus as Record<LeadStatus, number>,
    byDemandType,
    byDay: (dayRows as { date: string; count: string }[]).map((r) => ({
      date: r.date,
      count: Number(r.count),
    })),
  }
}
