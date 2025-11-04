import { z } from 'zod'

const envSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url().optional(),
  NEXT_PUBLIC_PRIMARY_PHONE: z.string().optional(),
  NEXT_PUBLIC_PRIMARY_EMAIL: z.string().email().optional(),
  RESEND_API_KEY: z.string().optional(),
  RESEND_FROM_EMAIL: z.string().email().optional(),
  RESEND_TO_EMAIL: z.string().email().optional(),
  TWILIO_ACCOUNT_SID: z.string().optional(),
  TWILIO_AUTH_TOKEN: z.string().optional(),
  TWILIO_FROM_NUMBER: z.string().optional(),
  TWILIO_TO_NUMBER: z.string().optional(),
})

export type Env = z.infer<typeof envSchema>

let cachedEnv: Env | null = null

export function getEnv(): Env {
  if (cachedEnv) {
    return cachedEnv
  }

  const parsed = envSchema.safeParse(process.env)
  
  if (!parsed.success) {
    if (process.env.NODE_ENV === 'production') {
      console.error('Environment validation errors:', parsed.error.flatten())
    }
    // Return partial env object for dev/build
    cachedEnv = process.env as Env
    return cachedEnv
  }
  
  cachedEnv = parsed.data
  return cachedEnv
}
