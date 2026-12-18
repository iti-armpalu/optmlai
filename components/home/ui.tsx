import Link from "next/link"
import { cn } from "@/lib/utils"

/** Shared building blocks for the homepage, following the Optml design system. */

export const wrap = "mx-auto w-full max-w-wide px-6 md:px-16"

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn("mono-eyebrow text-text-tertiary", className)}>{children}</span>
}

export function SectionTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return <h2 className={cn("m-0 text-display-s md:text-display-m text-foreground", className)}>{children}</h2>
}

const btn =
  "inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md px-[22px] text-[15px] transition-colors duration-[120ms] ease-optml focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"

export function PrimaryButton({ href, children, dark = false, className }: { href: string; children: React.ReactNode; dark?: boolean; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        btn,
        "font-semibold",
        dark ? "bg-white text-zinc-900 hover:bg-zinc-200" : "bg-primary text-primary-foreground hover:bg-primary/90",
        className,
      )}
    >
      {children}
    </Link>
  )
}

export function SecondaryButton({ href, children, dark = false, className }: { href: string; children: React.ReactNode; dark?: boolean; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        btn,
        "border font-medium",
        dark ? "border-zinc-600 text-white hover:bg-zinc-800" : "border-input text-foreground hover:bg-muted",
        className,
      )}
    >
      {children}
    </Link>
  )
}

export function ScoreBar({ value, tone }: { value: number; tone: "good" | "warn" | "bad" }) {
  const fill = tone === "good" ? "bg-good" : tone === "warn" ? "bg-warn" : "bg-bad"
  return (
    <div className="h-1 overflow-hidden rounded-full bg-chart-4" role="img" aria-label={`${value} out of 100`}>
      <div className={cn("h-full rounded-full", fill)} style={{ width: `${value}%` }} />
    </div>
  )
}

export function toneFor(score: number): "good" | "warn" | "bad" {
  return score >= 70 ? "good" : score >= 40 ? "warn" : "bad"
}

export type Verdict = "run" | "fix" | "wrong"
const VERDICT: Record<Verdict, [string, string]> = {
  run: ["Run it", "bg-good-bg text-good-ink"],
  fix: ["Fix first", "bg-warn-bg text-warn-ink"],
  wrong: ["Wrong context", "bg-bad-bg text-bad-ink"],
}

/** Context verdict, as in the product: Run it, Fix first, Wrong context. */
export function VerdictChip({ v, className }: { v: Verdict; className?: string }) {
  const [label, tone] = VERDICT[v]
  return <span className={cn("mono-label inline-flex whitespace-nowrap rounded-[4px] px-2 py-0.5", tone, className)}>{label}</span>
}

const SEVERITY = { high: ["High", "bg-bad-bg text-bad-ink"], medium: ["Medium", "bg-warn-bg text-warn-ink"], low: ["Low", "bg-muted text-muted-foreground"] } as const

/** Fix severity, as in the product: High, Medium, Low. */
export function SeverityChip({ s }: { s: keyof typeof SEVERITY }) {
  const [label, tone] = SEVERITY[s]
  return <span className={cn("mono-label inline-flex rounded-[4px] px-2 py-0.5", tone)}>{label}</span>
}

export const LAUNCH_NOTE = "Launching soon · 3 free credits when we do"
