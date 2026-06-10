import { getLeads } from "@/lib/db"

const HEADERS = [
  "id", "nom", "telephone", "email", "contactMethod",
  "demandType", "robe", "soin", "dateEvenement", "dateRdv",
  "ville", "message", "status", "receivedAt",
]

function escape(val: unknown): string {
  if (val == null) return ""
  const s = String(val)
  if (s.includes(",") || s.includes('"') || s.includes("\n")) {
    return `"${s.replace(/"/g, '""')}"`
  }
  return s
}

export async function GET() {
  const leads = await getLeads()

  const rows = [
    HEADERS.join(","),
    ...leads.map((l) =>
      HEADERS.map((h) => escape(l[h as keyof typeof l])).join(",")
    ),
  ]

  const csv = rows.join("\r\n")
  const filename = `leads-${new Date().toISOString().slice(0, 10)}.csv`

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  })
}
