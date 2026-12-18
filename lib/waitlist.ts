/**
 * Waitlist forwarding, shared by /api/waitlist and /api/waitlist/health.
 *
 * Sign-ups are POSTed as JSON { email, source, createdAt } to WAITLIST_WEBHOOK_URL
 * (a Google Apps Script web app, Zapier, Make...). Every failure gets a short `code`
 * that is logged with a reference id, so a user's "Reference: wl-xxxx" can be found
 * in the Vercel logs.
 */

export type WaitlistCode =
  | "invalid_email"
  | "bad_request"
  | "not_configured" // WAITLIST_WEBHOOK_URL missing
  | "bad_config" // WAITLIST_WEBHOOK_URL is not a valid https URL
  | "timeout" // webhook took longer than TIMEOUT_MS
  | "unreachable" // DNS / network error reaching the webhook
  | "auth_required" // Google redirected to a sign-in page: web app access is not "Anyone"
  | "rejected_key" // Apps Script answered "forbidden": ?key= does not match SECRET
  | "script_error" // Apps Script returned an error page (exception, missing doPost, old deployment)
  | "upstream_status" // webhook answered with a non-2xx status

export type ForwardResult =
  | { ok: true; status: number; ms: number; detail: string }
  | { ok: false; code: WaitlistCode; status?: number; ms: number; detail: string }

const TIMEOUT_MS = 10_000

/** Webhook URL with the ?key= value hidden, safe to log. */
export function redact(url: string) {
  try {
    const u = new URL(url)
    if (u.searchParams.has("key")) u.searchParams.set("key", "***")
    return `${u.host}${u.pathname.length > 40 ? u.pathname.slice(0, 40) + "…" : u.pathname}${u.search}`
  } catch {
    return "(not a valid URL)"
  }
}

export function referenceId() {
  return "wl-" + Math.random().toString(36).slice(2, 8)
}

export function getWebhook():
  | { ok: true; url: string }
  | { ok: false; code: "not_configured" | "bad_config"; detail: string } {
  const raw = process.env.WAITLIST_WEBHOOK_URL?.trim()
  if (!raw) return { ok: false, code: "not_configured", detail: "WAITLIST_WEBHOOK_URL is not set" }
  // Common paste mistakes: the whole "NAME=value" line, or surrounding quotes.
  const cleaned = raw.replace(/^WAITLIST_WEBHOOK_URL=/, "").replace(/^["']|["']$/g, "")
  try {
    const u = new URL(cleaned)
    const local = u.hostname === "localhost" || u.hostname === "127.0.0.1"
    if (u.protocol !== "https:" && !local) return { ok: false, code: "bad_config", detail: `Webhook must be https, got ${u.protocol}` }
    return { ok: true, url: u.toString() }
  } catch {
    return { ok: false, code: "bad_config", detail: "WAITLIST_WEBHOOK_URL is not a valid URL" }
  }
}

export async function forward(url: string, payload: Record<string, unknown>): Promise<ForwardResult> {
  const started = Date.now()
  const ms = () => Date.now() - started
  const target = new URL(url)
  const isAppsScript = target.host === "script.google.com" || target.pathname.endsWith("/exec")

  let res: Response
  try {
    res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      redirect: "follow", // Apps Script answers POST with a 302 to script.googleusercontent.com
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: "no-store",
    })
  } catch (err) {
    const name = err instanceof Error ? err.name : ""
    if (name === "TimeoutError" || name === "AbortError") {
      return { ok: false, code: "timeout", ms: ms(), detail: `No answer within ${TIMEOUT_MS / 1000}s` }
    }
    const cause = err instanceof Error && err.cause instanceof Error ? `: ${err.cause.message}` : ""
    return { ok: false, code: "unreachable", ms: ms(), detail: (err instanceof Error ? err.message : String(err)) + cause }
  }

  const text = (await res.text().catch(() => "")).trim()
  const snippet = text.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").slice(0, 200)
  const finalHost = (() => {
    try {
      return new URL(res.url).host
    } catch {
      return ""
    }
  })()

  if (finalHost === "accounts.google.com") {
    return { ok: false, code: "auth_required", status: res.status, ms: ms(), detail: "Redirected to Google sign-in" }
  }
  if (!res.ok) {
    return { ok: false, code: "upstream_status", status: res.status, ms: ms(), detail: snippet || res.statusText }
  }

  if (isAppsScript) {
    // Our script answers with plain text: "ok", "pong", "forbidden" or "missing email".
    if (text === "ok" || text === "pong") return { ok: true, status: res.status, ms: ms(), detail: text }
    if (text === "forbidden") return { ok: false, code: "rejected_key", status: res.status, ms: ms(), detail: "Script rejected the key" }
    return { ok: false, code: "script_error", status: res.status, ms: ms(), detail: snippet || "Empty response" }
  }

  return { ok: true, status: res.status, ms: ms(), detail: snippet.slice(0, 60) }
}

/** What each code means and how to fix it, for logs and the health check. */
export const FIX: Record<WaitlistCode, string> = {
  invalid_email: "User typed an invalid email.",
  bad_request: "Request body was not JSON.",
  not_configured: "Add WAITLIST_WEBHOOK_URL in Vercel (Production + Preview), then redeploy.",
  bad_config: "WAITLIST_WEBHOOK_URL must be just the https://…/exec?key=… link, no quotes or name.",
  timeout: "Webhook was too slow. Check the Apps Script executions log for slow or stuck runs.",
  unreachable: "Could not reach the webhook host. Check the URL for typos.",
  auth_required: "Apps Script deployment access must be 'Anyone' (not 'Anyone with Google account').",
  rejected_key: "The ?key= in WAITLIST_WEBHOOK_URL does not match SECRET in the script.",
  script_error: "The script ran but errored. Open Apps Script > Executions to see the error; after editing, deploy a New version.",
  upstream_status: "Webhook answered with an error status. A 404 usually means the deployment URL is wrong or was archived.",
}
