import { NextResponse } from "next/server"
import { FIX, forward, getWebhook, redact, referenceId } from "@/lib/waitlist"

/**
 * Waitlist sign-ups. See lib/waitlist.ts for how forwarding works and what each error code means.
 * Responses: { ok: true } or { error, code, ref }. The form maps `code` to a friendly message.
 */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export async function POST(req: Request) {
  const ref = referenceId()

  let body: { email?: unknown; source?: unknown }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "Invalid request.", code: "bad_request", ref }, { status: 400 })
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : ""
  const source = typeof body.source === "string" ? body.source.slice(0, 40) : "unknown"
  if (!EMAIL.test(email) || email.length > 254) {
    return NextResponse.json({ error: "Please enter a valid email address.", code: "invalid_email", ref }, { status: 400 })
  }

  const entry = { email, source, createdAt: new Date().toISOString() }
  const webhook = getWebhook()

  if (!webhook.ok) {
    if (webhook.code === "not_configured" && process.env.NODE_ENV !== "production") {
      console.info(`[waitlist] ${ref} not stored (no WAITLIST_WEBHOOK_URL in development)`, entry)
      return NextResponse.json({ ok: true })
    }
    console.error(`[waitlist] ${ref} FAILED code=${webhook.code} source=${source} | ${webhook.detail} | fix: ${FIX[webhook.code]}`)
    return NextResponse.json({ error: "Sign-ups are paused for a moment.", code: webhook.code, ref }, { status: 503 })
  }

  const result = await forward(webhook.url, entry)
  if (!result.ok) {
    console.error(
      `[waitlist] ${ref} FAILED code=${result.code} status=${result.status ?? "-"} ms=${result.ms} ` +
        `source=${source} webhook=${redact(webhook.url)} | ${result.detail} | fix: ${FIX[result.code]}`,
    )
    return NextResponse.json({ error: "We couldn't save your spot.", code: result.code, ref }, { status: 502 })
  }

  console.info(`[waitlist] ${ref} ok source=${source} ms=${result.ms}`)
  return NextResponse.json({ ok: true })
}
