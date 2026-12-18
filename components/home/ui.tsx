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

export type Level = "high" | "medium" | "low"
const LEVEL: Record<Level, [string, string, string, number]> = {
  high: ["High", "text-good-ink", "bg-good", 3],
  medium: ["Medium", "text-warn-ink", "bg-warn", 2],
  low: ["Low", "text-bad-ink", "bg-bad", 1],
}

/** A rating as the product shows it: a word, never a number. */
export function LevelText({ level, className }: { level: Level; className?: string }) {
  const [label, ink] = LEVEL[level]
  return <span className={cn("font-semibold", ink, className)}>{label}</span>
}

/** Three-step meter for Low / Medium / High. */
export function LevelMeter({ level, className }: { level: Level; className?: string }) {
  const [label, , fill, n] = LEVEL[level]
  return (
    <div className={cn("grid grid-cols-3 gap-1", className)} role="img" aria-label={label}>
      {[1, 2, 3].map((i) => (
        <span key={i} className={cn("h-1 rounded-full", i <= n ? fill : "bg-chart-4")} />
      ))}
    </div>
  )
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
