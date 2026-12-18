"use client"

import { useId, useState } from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { LAUNCH_NOTE } from "./ui"

type Status = "idle" | "sending" | "done" | "error"

export function WaitlistForm({ source, dark = false, center = false, demoLink = true }: { source: string; dark?: boolean; center?: boolean; demoLink?: boolean }) {
  const id = useId()
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<Status>("idle")
  const [message, setMessage] = useState("")

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus("sending")
    setMessage("")
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error ?? "Something went wrong. Please try again.")
      setStatus("done")
    } catch (err) {
      setStatus("error")
      setMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.")
    }
  }

  const muted = dark ? "text-zinc-400" : "text-text-tertiary"

  return (
    <div className={cn("flex w-full max-w-[460px] flex-col gap-3.5", center ? "items-center" : "items-start")}>
      {status === "done" ? (
        <p role="status" className={cn("m-0 text-lead", dark ? "text-white" : "text-foreground")}>
          You&apos;re on the list. We&apos;ll email you the day we launch.
        </p>
      ) : (
        <form onSubmit={onSubmit} className={cn("flex w-full flex-wrap gap-2", center && "justify-center")} noValidate={false}>
          <label htmlFor={id} className="sr-only">
            Work email
          </label>
          <input
            id={id}
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={cn(
              "min-h-12 min-w-0 flex-[1_1_170px] rounded-md border px-4 text-[15px] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              dark ? "border-zinc-600 bg-zinc-800 text-white placeholder:text-zinc-500" : "border-input bg-background text-foreground placeholder:text-text-tertiary",
            )}
          />
          <button
            type="submit"
            disabled={status === "sending"}
            className={cn(
              "inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md px-[22px] text-[15px] font-semibold transition-colors duration-[120ms] ease-optml disabled:opacity-60",
              dark ? "bg-white text-zinc-900 hover:bg-zinc-200" : "bg-primary text-primary-foreground hover:bg-primary/90",
            )}
          >
            {status === "sending" ? "Joining…" : "Join the waitlist"}
          </button>
        </form>
      )}
      {status === "error" && (
        <p role="alert" className="m-0 text-sm text-bad">
          {message}
        </p>
      )}
      <span className={cn("mono-eyebrow", muted)}>{LAUNCH_NOTE}</span>
      {demoLink && (
      <span className={cn("text-sm", muted)}>
        Want to see it first?{" "}
        <Link href="/schedule-demo" className={cn("font-semibold underline underline-offset-4", dark ? "text-white" : "text-foreground")}>
          Book a demo
        </Link>
      </span>
      )}
    </div>
  )
}
