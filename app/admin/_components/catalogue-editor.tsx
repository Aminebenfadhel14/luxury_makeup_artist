"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Pencil, Loader2, Check, Plus, Trash2 } from "lucide-react"
import type { Service, Robe, Soin } from "@/lib/catalogue"

type CatalogueItem = Service | Robe | Soin
type ItemType = "service" | "robe" | "soin"

// IDs qui existent dans lib/data.ts — on ne peut pas les supprimer
const DEFAULT_IDS: Record<ItemType, string[]> = {
  service: ["mariee", "essai-mariee", "soiree", "shooting", "evenement"],
  robe: ["robe-1", "robe-2", "robe-3", "robe-4"],
  soin: ["soin-1", "soin-2", "soin-3", "soin-4"],
}

const TEMPLATES: Record<ItemType, Record<string, unknown>> = {
  service: {
    id: "",
    name: "",
    description: "",
    price: "Sur devis",
    duration: "",
    includes: [],
  },
  robe: {
    id: "",
    name: "",
    description: "",
    price: "Sur devis",
    salePrice: "Sur devis",
    sizes: [],
    color: "",
    available: true,
    images: [],
  },
  soin: {
    id: "",
    name: "",
    description: "",
    price: "Sur devis",
    duration: "",
    benefits: [],
    recommended: "",
  },
}

const FIELD_LABELS: Record<string, string> = {
  name: "Nom",
  description: "Description",
  price: "Prix",
  salePrice: "Prix soldé",
  duration: "Durée",
  includes: "Inclus (une ligne par élément)",
  benefits: "Bénéfices (une ligne par élément)",
  sizes: "Tailles disponibles (une par ligne)",
  color: "Couleur",
  available: "Disponible (true / false)",
  recommended: "Recommandation",
}

interface Props {
  services: Service[]
  robes: Robe[]
  soins: Soin[]
}

export function CatalogueEditor({ services: initS, robes: initR, soins: initSo }: Props) {
  const router = useRouter()
  const [services, setServices] = useState(initS)
  const [robes, setRobes] = useState(initR)
  const [soins, setSoins] = useState(initSo)

  const [editing, setEditing] = useState<{
    type: ItemType
    item: CatalogueItem
    isNew: boolean
  } | null>(null)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState<string | null>(null)
  const [form, setForm] = useState<Record<string, string>>({})
  const [deleting, setDeleting] = useState<{ id: string; name: string } | null>(null)

  // ── Ouvrir édition ────────────────────────────────────────────────────────

  const openEdit = (type: ItemType, item: CatalogueItem) => {
    const flat: Record<string, string> = {}
    for (const [k, v] of Object.entries(item)) {
      flat[k] = Array.isArray(v) ? v.join("\n") : String(v ?? "")
    }
    setForm(flat)
    setEditing({ type, item, isNew: false })
    setSaved(null)
  }

  // ── Ouvrir ajout ──────────────────────────────────────────────────────────

  const openAdd = (type: ItemType) => {
    const tpl = TEMPLATES[type]
    const flat: Record<string, string> = {}
    for (const [k, v] of Object.entries(tpl)) {
      flat[k] = Array.isArray(v) ? "" : String(v ?? "")
    }
    setForm(flat)
    setEditing({ type, item: tpl as CatalogueItem, isNew: true })
    setSaved(null)
  }

  // ── Sauvegarder ──────────────────────────────────────────────────────────

  const save = async () => {
    if (!editing) return
    setSaving(true)

    const template = TEMPLATES[editing.type]
    const data: Record<string, unknown> = {}

    for (const [k, v] of Object.entries(form)) {
      const orig = (template as Record<string, unknown>)[k]
      if (Array.isArray(orig)) {
        data[k] = v.split("\n").map((s) => s.trim()).filter(Boolean)
      } else if (typeof orig === "boolean") {
        data[k] = v === "true"
      } else {
        data[k] = v
      }
    }

    // Générer un ID si nouvel item
    if (editing.isNew) {
      const slug = (form.name || "item")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")
      data.id = `${editing.type}-${slug}-${Date.now()}`
    } else {
      data.id = (editing.item as { id: string }).id
    }

    await fetch("/api/admin/catalogue", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: editing.type, id: data.id, data }),
    })

    // Mettre à jour l'état local
    const newItem = data as CatalogueItem
    if (editing.type === "service") {
      setServices((prev) =>
        editing.isNew
          ? [...prev, newItem as Service]
          : prev.map((x) => (x.id === (data.id as string) ? (newItem as Service) : x))
      )
    } else if (editing.type === "robe") {
      setRobes((prev) =>
        editing.isNew
          ? [...prev, newItem as Robe]
          : prev.map((x) => (x.id === (data.id as string) ? (newItem as Robe) : x))
      )
    } else {
      setSoins((prev) =>
        editing.isNew
          ? [...prev, newItem as Soin]
          : prev.map((x) => (x.id === (data.id as string) ? (newItem as Soin) : x))
      )
    }

    setSaving(false)
    setSaved(data.id as string)
    setEditing(null)
    router.refresh()
  }

  // ── Supprimer ─────────────────────────────────────────────────────────────

  const confirmDelete = async () => {
    if (!deleting) return
    await fetch("/api/admin/catalogue", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: deleting.id }),
    })
    setServices((prev) => prev.filter((x) => x.id !== deleting.id))
    setRobes((prev) => prev.filter((x) => x.id !== deleting.id))
    setSoins((prev) => prev.filter((x) => x.id !== deleting.id))
    setDeleting(null)
    router.refresh()
  }

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <>
      <div className="space-y-10">
        <Section
          title="Services de maquillage"
          items={services}
          type="service"
          onEdit={openEdit}
          onAdd={() => openAdd("service")}
          onDelete={(id, name) => setDeleting({ id, name })}
          savedId={saved}
        />
        <Section
          title="Location de robes"
          items={robes}
          type="robe"
          onEdit={openEdit}
          onAdd={() => openAdd("robe")}
          onDelete={(id, name) => setDeleting({ id, name })}
          savedId={saved}
        />
        <Section
          title="Soins"
          items={soins}
          type="soin"
          onEdit={openEdit}
          onAdd={() => openAdd("soin")}
          onDelete={(id, name) => setDeleting({ id, name })}
          savedId={saved}
        />
      </div>

      {/* Dialog édition / ajout */}
      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-serif">
              {editing?.isNew
                ? `Ajouter — ${editing.type === "service" ? "Service" : editing.type === "robe" ? "Robe" : "Soin"}`
                : `Modifier — ${form.name ?? ""}`}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-3 py-2">
            {editing &&
              Object.entries(form).map(([key, val]) => {
                if (key === "id" || key === "images") return null
                const orig = (TEMPLATES[editing.type] as Record<string, unknown>)[key]
                const isMultiline = Array.isArray(orig)
                const label = FIELD_LABELS[key] ?? (key.charAt(0).toUpperCase() + key.slice(1))

                return (
                  <div key={key} className="space-y-1">
                    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                      {label}
                    </label>
                    {isMultiline ? (
                      <Textarea
                        value={val}
                        onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                        rows={3}
                        className="text-sm"
                        placeholder="Une valeur par ligne"
                      />
                    ) : (
                      <Input
                        value={val}
                        onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                        className="text-sm"
                        placeholder={key === "available" ? "true ou false" : ""}
                      />
                    )}
                  </div>
                )
              })}
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" size="sm" onClick={() => setEditing(null)}>
              Annuler
            </Button>
            <Button size="sm" onClick={save} disabled={saving || !form.name?.trim()}>
              {saving ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 mr-1 animate-spin" />
                  Sauvegarde…
                </>
              ) : editing?.isNew ? (
                "Ajouter"
              ) : (
                "Sauvegarder"
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Confirmation suppression */}
      <AlertDialog open={!!deleting} onOpenChange={(o) => !o && setDeleting(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Supprimer cet item ?</AlertDialogTitle>
            <AlertDialogDescription>
              <strong>{deleting?.name}</strong> sera définitivement supprimé du catalogue.
              Cette action est irréversible.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Supprimer
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}

// ── Section ───────────────────────────────────────────────────────────────────

function Section({
  title,
  items,
  type,
  onEdit,
  onAdd,
  onDelete,
  savedId,
}: {
  title: string
  items: CatalogueItem[]
  type: ItemType
  onEdit: (type: ItemType, item: CatalogueItem) => void
  onAdd: () => void
  onDelete: (id: string, name: string) => void
  savedId: string | null
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">{title}</h2>
        <Button size="sm" className="gap-1.5" onClick={onAdd}>
          <Plus className="h-4 w-4" />
          Ajouter
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => {
          const i = item as { id: string; name: string; price?: string; available?: boolean }
          const isDeletable = !DEFAULT_IDS[type].includes(i.id)

          return (
            <div
              key={i.id}
              className="rounded-lg border border-border bg-background p-4 space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="font-medium text-sm leading-tight">{i.name}</p>
                <div className="flex items-center gap-1 shrink-0">
                  {savedId === i.id && (
                    <Check className="h-3.5 w-3.5 text-green-600" />
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    onClick={() => onEdit(type, item)}
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </Button>
                  {isDeletable && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-destructive hover:text-destructive"
                      onClick={() => onDelete(i.id, i.name)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  )}
                </div>
              </div>

              {i.price && (
                <Badge variant="outline" className="text-xs font-normal">
                  {i.price}
                </Badge>
              )}
              {i.available !== undefined && (
                <Badge
                  className={`text-xs font-normal border ${
                    i.available
                      ? "bg-green-100 text-green-700 border-green-200"
                      : "bg-red-100 text-red-700 border-red-200"
                  }`}
                >
                  {i.available ? "Disponible" : "Non disponible"}
                </Badge>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
