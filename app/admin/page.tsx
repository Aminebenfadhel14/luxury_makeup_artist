import { getLeads, getLeadStats } from "@/lib/db"
import { StatsSection } from "./_components/stats-section"
import { LeadsTable } from "./_components/leads-table"

export default async function AdminPage() {
  const [leads, stats] = await Promise.all([getLeads(), getLeadStats()])

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-serif font-semibold">Tableau de bord</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Vue d'ensemble des demandes clients
        </p>
      </div>

      <StatsSection stats={stats} />

      <div>
        <h2 className="text-lg font-semibold mb-4">Demandes clients</h2>
        <LeadsTable initialLeads={leads} />
      </div>
    </div>
  )
}
