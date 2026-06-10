export const COOKIE_NAME = "admin_session"
export const COOKIE_MAX_AGE = 60 * 60 * 8 // 8 h

// ─── Web Crypto helpers (Edge + Node.js 18+) ──────────────────────────────────

function b64urlEncode(buf: ArrayBuffer): string {
  const bytes = new Uint8Array(buf)
  let bin = ""
  bytes.forEach((b) => (bin += String.fromCharCode(b)))
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "")
}

function b64urlDecode(s: string): Uint8Array<ArrayBuffer> {
  const base64 = s.replace(/-/g, "+").replace(/_/g, "/")
  const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "=")
  const binary = atob(padded)
  const buf = new ArrayBuffer(binary.length)
  const arr = new Uint8Array(buf)
  for (let i = 0; i < binary.length; i++) arr[i] = binary.charCodeAt(i)
  return arr
}

async function importKey(secret: string, usage: KeyUsage[]): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    usage
  )
}

// ─── Public API ───────────────────────────────────────────────────────────────

export async function createSession(): Promise<string> {
  // env.ts ensures ADMIN_COOKIE_SECRET is present at startup
  const secret = process.env.ADMIN_COOKIE_SECRET!
  const payload = Date.now().toString()
  const key = await importKey(secret, ["sign"])
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload))
  return `${payload}.${b64urlEncode(sig)}`
}

export async function verifySession(value: string): Promise<boolean> {
  const secret = process.env.ADMIN_COOKIE_SECRET
  if (!secret || !value) return false
  const dot = value.lastIndexOf(".")
  if (dot === -1) return false
  const payload = value.slice(0, dot)
  const sig = value.slice(dot + 1)
  try {
    const key = await importKey(secret, ["verify"])
    return await crypto.subtle.verify(
      "HMAC",
      key,
      b64urlDecode(sig),
      new TextEncoder().encode(payload)
    )
  } catch {
    return false
  }
}
