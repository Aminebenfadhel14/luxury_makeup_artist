"use client"

import { useState, useTransition } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Download, Filter } from "lucide-react"
import type { Lead, LeadStatus } from "@/lib/db"

const STATUS_LABELS: Record<LeadStatus, string> = {
  new: "Nouveau",
  contacted: "Contacté",
  closed: "Fermé",
}

const STATUS_COLORS: Record<LeadStatus, string> = {
  new: "bg-blue-100 text-blue-800 border-blue-200",
  contacted: "bg-amber-100 text-amber-800 border-amber-200",
  closed: "bg-green-100 text-green-800 border-green-200",
}

const DEMAND_LABELS: Record<string, string> = {
  maquillage: "Maquillage",
  robe: "Robe",
  soin: "Soin",
  autre: "Autre",
  chatbot: "Chatbot",
  "": "—",
}

interface Props {
  initialLeads: Lead[]
}

export function LeadsTable({ initialLeads }: Props) {
  const [leads, setLeads] = useState<Lead[]>(initialLeads)
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [isPending, startTransition] = useTransition()

  const filtered = leads.filter((l) => {
    if (statusFilter !== "all" && l.status !== statusFilter) return false
    if (typeFilter !== "all" && (l.demandType ?? "") !== typeFilter) return false
    return true
  })

  const updateStatus = (id: number, status: LeadStatus) => {
    startTransition(async () => {
      await fetch("/api/admin/leads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      })
      setLeads((prev) =>
        prev.map((l) => (l.id === id ? { ...l, status } : l))
      )
    })
  }

  const exportCsv = () => {
    window.open("/api/admin/leads/export", "_blank")
  }

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Filter className="h-4 w-4" />
          <span>Filtres :</span>
        </div>

        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-40 h-8 text-sm">
            <SelectValue placeholder="Statut" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous les statuts</SelectItem>
            <SelectItem value="new">Nouveau</SelectItem>
            <SelectItem value="contacted">Contacté</SelectItem>
            <SelectItem value="closed">Fermé</SelectItem>
          </SelectContent>
        </Select>

        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-40 h-8 text-sm">
            <SelectValue placeholder="Service" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous les services</SelectItem>
            <SelectItem value="maquillage">Maquillage</SelectItem>
            <SelectItem value="robe">Robe</SelectItem>
            <SelectItem value="soin">Soin</SelectItem>
            <SelectItem value="chatbot">Chatbot</SelectItem>
            <SelectItem value="autre">Autre</SelectItem>
          </SelectContent>
        </Select>

        <span className="text-xs text-muted-foreground ml-auto">
          {filtered.length} résultat{filtered.length !== 1 ? "s" : ""}
        </span>

        <Button variant="outline" size="sm" className="gap-2 h-8" onClick={exportCsv}>
          <Download className="h-3.5 w-3.5" />
          Exporter CSV
        </Button>
      </div>

      {/* Table */}
      <div className="rounded-lg border border-border overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50 text-muted-foreground text-xs uppercase tracking-wide">
              <th className="text-left px-4 py-3 font-medium">#</th>
              <th className="text-left px-4 py-3 font-medium">Nom</th>
              <th className="text-left px-4 py-3 font-medium">Téléphone</th>
              <th className="text-left px-4 py-3 font-medium">Service</th>
              <th className="text-left px-4 py-3 font-medium">Date RDV</th>
              <th className="text-left px-4 py-3 font-medium">Reçu le</th>
              <th className="text-left px-4 py-3 font-medium">Statut</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-muted-foreground">
                  Aucun lead ne correspond aux filtres.
                </td>
              </tr>
            )}
            {filtered.map((lead) => (
              <tr
                key={lead.id}
                className="border-b border-border/50 last:border-0 hover:bg-muted/30 transition-colors"
              >
                <td className="px-4 py-3 text-muted-foreground">{lead.id}</td>
                <td className="px-4 py-3 font-medium">{lead.nom}</td>
                <td className="px-4 py-3">
                  <a
                    href={`tel:+216${lead.telephone}`}
                    className="text-foreground hover:underline"
                  >
                    {lead.telephone}
                  </a>
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {DEMAND_LABELS[lead.demandType ?? ""] ?? lead.demandType ?? "—"}
                </td>
                <td className="px-4 py-3 text-muted-foreground text-xs">
                  {lead.dateRdv
                    ? new Date(lead.dateRdv).toLocaleString("fr-FR", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "2-digit",
                        hour: "2-digit",
                        minute: "2-digit",
                      })
                    : "—"}
                </td>
                <td className="px-4 py-3 text-muted-foreground text-xs">
                  {new Date(lead.receivedAt).toLocaleString("fr-FR", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "2-digit",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </td>
                <td className="px-4 py-3">
                  <Select
                    value={lead.status}
                    onValueChange={(v) => updateStatus(lead.id, v as LeadStatus)}
                    disabled={isPending}
                  >
                    <SelectTrigger className="h-7 w-36 text-xs border-0 p-1">
                      <Badge
                        className={`text-xs font-medium border ${STATUS_COLORS[lead.status]}`}
                      >
                        {STATUS_LABELS[lead.status]}
                      </Badge>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="new">Nouveau</SelectItem>
                      <SelectItem value="contacted">Contacté</SelectItem>
                      <SelectItem value="closed">Fermé</SelectItem>
                    </SelectContent>
                  </Select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
