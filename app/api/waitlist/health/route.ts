import { NextResponse } from "next/server"
import { FIX, forward, getWebhook, redact } from "@/lib/waitlist"

/**
 * Internal check: open /api/waitlist/health?key=YOUR_SECRET in a browser.
 * The key must match the ?key= in WAITLIST_WEBHOOK_URL. It sends { ping: true } to the
 * webhook; the Apps Script answers "pong" without saving a row or sending an email.
 */
export const dynamic = "force-dynamic"

export async function GET(req: Request) {
  const webhook = getWebhook()
  if (!webhook.ok) {
    return NextResponse.json({ ok: false, code: webhook.code, detail: webhook.detail, fix: FIX[webhook.code] }, { status: 503 })
  }

  const expected = new URL(webhook.url).searchParams.get("key")
  const given = new URL(req.url).searchParams.get("key")
  if (!expected || given !== expected) {
    return NextResponse.json({ ok: false, error: "Add ?key= with the waitlist secret." }, { status: 401 })
  }

  const result = await forward(webhook.url, { ping: true })
  return NextResponse.json(
    {
      ok: result.ok,
      webhook: redact(webhook.url),
      ms: result.ms,
      status: "status" in result ? result.status : undefined,
      detail: result.detail,
      ...(result.ok ? {} : { code: result.code, fix: FIX[result.code] }),
    },
    { status: result.ok ? 200 : 502 },
  )
}
