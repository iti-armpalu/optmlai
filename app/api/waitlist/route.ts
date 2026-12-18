import { NextResponse } from "next/server"

/**
 * Waitlist sign-ups.
 * Set WAITLIST_WEBHOOK_URL to where sign-ups should go (Zapier, Make, a Google Sheets
 * Apps Script, Slack, your CRM...). Each sign-up is POSTed there as JSON:
 * { email, source, createdAt }.
 * Without the variable, sign-ups are only logged in development and refused in production,
 * so no email is silently lost.
 */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export async function POST(req: Request) {
  let body: { email?: unknown; source?: unknown }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 })
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : ""
  const source = typeof body.source === "string" ? body.source.slice(0, 40) : "unknown"
  if (!EMAIL.test(email) || email.length > 254) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 })
  }

  const entry = { email, source, createdAt: new Date().toISOString() }
  const webhook = process.env.WAITLIST_WEBHOOK_URL

  if (!webhook) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[waitlist] (no WAITLIST_WEBHOOK_URL set, not stored)", entry)
      return NextResponse.json({ ok: true })
    }
    console.error("[waitlist] WAITLIST_WEBHOOK_URL is not set")
    return NextResponse.json({ error: "Sign-ups are not available right now. Please try again later." }, { status: 503 })
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entry),
    })
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`)
  } catch (err) {
    console.error("[waitlist] forwarding failed", err)
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 502 })
  }

  return NextResponse.json({ ok: true })
}
