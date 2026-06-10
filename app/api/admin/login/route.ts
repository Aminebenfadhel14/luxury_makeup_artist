import { NextResponse } from "next/server"
import { z } from "zod"
import { createSession, COOKIE_NAME, COOKIE_MAX_AGE } from "@/lib/auth"
import { env } from "@/lib/env"

// ─── Anti brute-force : 5 tentatives / 15 min par IP ─────────────────────────
type RateEntry = { count: number; reset: number }
const loginRateMap = new Map<string, RateEntry>()
const LOGIN_LIMIT = 5
const LOGIN_WINDOW = 15 * 60 * 1000

const schema = z.object({ password: z.string().min(1) })

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown"
  const now = Date.now()
  const rate = loginRateMap.get(ip)

  if (rate && rate.reset > now && rate.count >= LOGIN_LIMIT) {
    return NextResponse.json(
      { error: "Trop de tentatives. Réessayez dans 15 minutes." },
      { status: 429 }
    )
  }

  const body = await request.json().catch(() => null)
  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 })
  }

  if (parsed.data.password !== env.ADMIN_PASSWORD) {
    // Incrémenter le compteur seulement sur échec
    loginRateMap.set(ip, {
      count: rate && rate.reset > now ? rate.count + 1 : 1,
      reset: rate && rate.reset > now ? rate.reset : now + LOGIN_WINDOW,
    })
    return NextResponse.json({ error: "Mot de passe incorrect." }, { status: 401 })
  }

  // Succès → réinitialiser le compteur
  loginRateMap.delete(ip)

  const session = await createSession()
  const res = NextResponse.json({ success: true })
  res.cookies.set(COOKIE_NAME, session, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: COOKIE_MAX_AGE,
    path: "/",
  })
  return res
}
