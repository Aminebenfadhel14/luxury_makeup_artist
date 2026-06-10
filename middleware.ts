import { NextRequest, NextResponse } from "next/server"
import { verifySession, COOKIE_NAME } from "@/lib/auth"

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl

  // Laisser /admin/login et son API accessibles sans auth
  if (pathname.startsWith("/admin/login") || pathname === "/api/admin/login") {
    return NextResponse.next()
  }

  // Protéger toutes les pages /admin/* et toutes les routes API /api/admin/*
  const isAdminPage = pathname.startsWith("/admin")
  const isAdminApi = pathname.startsWith("/api/admin")

  if (!isAdminPage && !isAdminApi) {
    return NextResponse.next()
  }

  const cookieValue = req.cookies.get(COOKIE_NAME)?.value ?? ""
  const valid = await verifySession(cookieValue).catch(() => false)

  if (!valid) {
    // Pour les routes API → 401 JSON (pas de redirect)
    if (isAdminApi) {
      return NextResponse.json({ error: "Non autorisé." }, { status: 401 })
    }
    // Pour les pages → redirect vers login
    const loginUrl = new URL("/admin/login", req.url)
    loginUrl.searchParams.set("from", pathname)
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
}
