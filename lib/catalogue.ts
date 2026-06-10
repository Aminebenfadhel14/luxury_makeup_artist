import {
  services as defaultServices,
  robes as defaultRobes,
  soins as defaultSoins,
} from "./data"
import { getCatalogueOverrides } from "./db"

type Service = (typeof defaultServices)[0]
type Robe = (typeof defaultRobes)[0]
type Soin = (typeof defaultSoins)[0]

export async function getServices(): Promise<Service[]> {
  const ov = await getCatalogueOverrides("service")
  const defaultIds = new Set(defaultServices.map((s) => s.id))
  const merged = defaultServices.map((s) =>
    ov[s.id] ? ({ ...s, ...(ov[s.id] as Partial<Service>) } as Service) : s
  )
  const extras = Object.entries(ov)
    .filter(([id]) => !defaultIds.has(id))
    .map(([, data]) => data as Service)
  return [...merged, ...extras]
}

export async function getRobes(): Promise<Robe[]> {
  const ov = await getCatalogueOverrides("robe")
  const defaultIds = new Set(defaultRobes.map((r) => r.id))
  const merged = defaultRobes.map((r) =>
    ov[r.id] ? ({ ...r, ...(ov[r.id] as Partial<Robe>) } as Robe) : r
  )
  const extras = Object.entries(ov)
    .filter(([id]) => !defaultIds.has(id))
    .map(([, data]) => data as Robe)
  return [...merged, ...extras]
}

export async function getSoins(): Promise<Soin[]> {
  const ov = await getCatalogueOverrides("soin")
  const defaultIds = new Set(defaultSoins.map((s) => s.id))
  const merged = defaultSoins.map((s) =>
    ov[s.id] ? ({ ...s, ...(ov[s.id] as Partial<Soin>) } as Soin) : s
  )
  const extras = Object.entries(ov)
    .filter(([id]) => !defaultIds.has(id))
    .map(([, data]) => data as Soin)
  return [...merged, ...extras]
}

export type { Service, Robe, Soin }
