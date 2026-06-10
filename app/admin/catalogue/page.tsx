import { getServices, getRobes, getSoins } from "@/lib/catalogue"
import { CatalogueEditor } from "../_components/catalogue-editor"

export default async function AdminCataloguePage() {
  const [services, robes, soins] = await Promise.all([getServices(), getRobes(), getSoins()])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-serif font-semibold">Catalogue</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Les modifications sont appliquées immédiatement au chatbot.
        </p>
      </div>
      <CatalogueEditor services={services} robes={robes} soins={soins} />
    </div>
  )
}
