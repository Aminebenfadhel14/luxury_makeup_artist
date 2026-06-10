import Link from "next/link"
import { LogoutButton } from "./_components/logout-button"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-muted/20">
      <header className="sticky top-0 z-40 bg-background border-b border-border px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <span className="font-serif font-semibold tracking-wide text-sm uppercase">
            Sarra Chorfane — Admin
          </span>
          <nav className="hidden sm:flex items-center gap-4 text-sm text-muted-foreground">
            <Link href="/admin" className="hover:text-foreground transition-colors">
              Leads
            </Link>
            <Link href="/admin/catalogue" className="hover:text-foreground transition-colors">
              Catalogue
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            ← Voir le site
          </Link>
          <LogoutButton />
        </div>
      </header>
      <main className="p-6 max-w-7xl mx-auto">{children}</main>
    </div>
  )
}
