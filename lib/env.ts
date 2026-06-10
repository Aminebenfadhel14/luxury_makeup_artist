import { z } from "zod"

const envSchema = z.object({
  DATABASE_URL: z.string().min(1, "DATABASE_URL est requis"),
  ADMIN_PASSWORD: z
    .string()
    .min(4, "ADMIN_PASSWORD doit comporter au moins 4 caractères"),
  ADMIN_COOKIE_SECRET: z
    .string()
    .min(16, "ADMIN_COOKIE_SECRET doit comporter au moins 16 caractères"),
  SMTP_USER: z.string().email("SMTP_USER doit être un email valide"),
  SMTP_PASS: z.string().min(1, "SMTP_PASS est requis"),
  ADMIN_EMAIL: z.string().email().default("benfadhelamine9@gmail.com"),
  GROQ_API_KEY: z.string().optional(),
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
})

function validate() {
  const result = envSchema.safeParse(process.env)
  if (!result.success) {
    const lines = result.error.issues
      .map((i) => `  • ${i.path.join(".")}: ${i.message}`)
      .join("\n")
    throw new Error(`Variables d'environnement invalides :\n${lines}`)
  }
  return result.data
}

// Validated at import time — fails fast on misconfiguration
export const env = validate()
