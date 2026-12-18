"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { OptmlLogo } from "@/components/brand/optml-mark"
import { NordaAd } from "@/components/home/norda-ad"
import { LevelMeter, LevelText, SeverityChip, VerdictChip, type Level, type Verdict } from "@/components/home/ui"

export const REPORT_TABS = [
  { id: "overview", label: "Overview", desc: "Visual and cognitive impact rated High, Medium or Low, plus every fix ranked by severity." },
  { id: "heatmap", label: "Heatmap", desc: "Where attention is likely to land, and what gets missed." },
  { id: "contexts", label: "Contexts", desc: "Run it, fix first or wrong context, across 10 placements." },
  { id: "chat", label: "Ask Optml", desc: "Ask about your ratings, fixes and contexts, in plain language." },
] as const

export type ReportTab = (typeof REPORT_TABS)[number]["id"]

// Ratings and notes as the product words them.
const ratings: [string, Level, string][] = [
  ["Visual impact", "high", "Creative can stop attention. Problems here are placement-driven, not structural."],
  ["Cognitive impact", "medium", "Message requires effort to process. You are losing fast-scroll audiences."],
]

const fixes = [
  ["CTA contrast too low", "high"],
  ["No clear entry point", "high"],
  ["Headline hierarchy too flat", "medium"],
] as const

const attention: [string, string, string][] = [
  ["Headline", "Very high", "text-good-ink"],
  ["Product", "High", "text-good-ink"],
  ["CTA", "Very low", "text-bad-ink"],
]

const contexts: [string, string, Verdict][] = [
  ["Social feed", "Social · 0.5 to 2s", "run"],
  ["Category grid", "E-commerce · 0.5 to 3s", "fix"],
  ["Product page", "E-commerce · 5 to 20s", "run"],
  ["Billboards and transit", "Retail · 1 to 2s", "fix"],
]

function Bubble({ me, children }: { me?: boolean; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        "max-w-[250px] px-3 py-2 text-[13px] leading-[18px]",
        me ? "self-end rounded-[12px_12px_4px_12px] bg-primary text-primary-foreground" : "self-start rounded-[12px_12px_12px_4px] border border-border",
      )}
    >
      {children}
    </span>
  )
}

function Panel({ tab }: { tab: ReportTab }) {
  switch (tab) {
    case "overview":
      return (
        <div className="flex flex-col gap-3">
          {ratings.map(([label, level, note]) => (
            <div key={label} className="flex flex-col gap-1.5">
              <div className="flex items-baseline justify-between">
                <span className="mono-label text-text-tertiary">{label}</span>
                <LevelText level={level} className="text-xl tracking-[-0.02em]" />
              </div>
              <LevelMeter level={level} />
              <span className="text-body-sm text-muted-foreground">{note}</span>
            </div>
          ))}
          <div className="flex flex-col pt-1">
            <span className="mono-label pb-1 text-text-tertiary">Creative fixes</span>
            {fixes.map(([t, sev]) => (
              <div key={t} className="flex items-center justify-between gap-3 border-b border-border py-2 last:border-b-0">
                <span className="text-[13px] font-medium">{t}</span>
                <SeverityChip s={sev} />
              </div>
            ))}
          </div>
        </div>
      )
    case "heatmap":
      return (
        <div className="flex flex-col gap-3">
          <span className="mono-label text-text-tertiary">Predicted attention</span>
          {attention.map(([el, label, ink]) => (
            <div key={el} className="flex items-baseline justify-between gap-3 border-b border-border pb-2.5 last:border-b-0">
              <span className="text-sm font-medium">{el}</span>
              <span className={cn("text-sm font-semibold", ink)}>{label}</span>
            </div>
          ))}
          <span className="text-body-sm text-muted-foreground">Attention clusters on the headline and product. The CTA is barely seen, which is why contrast is the top fix.</span>
        </div>
      )
    case "contexts":
      return (
        <div className="flex flex-col">
          <div className="flex flex-wrap gap-2 pb-2">
            <VerdictChip v="run" />
            <span className="mono-label text-text-tertiary">4</span>
            <VerdictChip v="fix" className="ml-2" />
            <span className="mono-label text-text-tertiary">6</span>
          </div>
          {contexts.map(([n, m, v]) => (
            <div key={n} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border py-2.5 last:border-b-0">
              <div className="flex min-w-0 flex-col">
                <span className="text-[13px] font-medium">{n}</span>
                <span className="mono-label text-text-tertiary">{m}</span>
              </div>
              <VerdictChip v={v} />
            </div>
          ))}
        </div>
      )
    case "chat":
      return (
        <div className="flex flex-col gap-2.5">
          <Bubble me>Why is the cognitive score low?</Bubble>
          <Bubble>
            The sub-headline asks people to process benefit claims before they know what the product is. Lead with the product, then the benefit.
          </Bubble>
          <Bubble me>Which context should I prioritise?</Bubble>
        </div>
      )
  }
}

/** A product report preview. Tabs are clickable unless `tab` is fixed. */
export function ReportPreview({
  tab: controlled,
  onTabChange,
  interactive = true,
  className,
}: {
  tab?: ReportTab
  onTabChange?: (t: ReportTab) => void
  interactive?: boolean
  className?: string
}) {
  const [own, setOwn] = useState<ReportTab>("overview")
  const tab = controlled ?? own
  const setTab = (t: ReportTab) => (onTabChange ? onTabChange(t) : setOwn(t))

  return (
    <div className={cn("w-full max-w-[760px] overflow-hidden rounded-xl border border-border bg-background shadow-[0_12px_32px_rgba(24,24,27,0.12),0_2px_6px_rgba(24,24,27,0.06)]", className)}>
      <div className="flex items-start gap-2.5 px-5 pt-4">
        <OptmlLogo size={20} />
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="mono-label text-text-tertiary">Report · Norda-0412</span>
          <span className="text-lg font-semibold leading-6 tracking-[-0.02em]">Norda shell · Social, brand awareness</span>
        </div>
        <span className="ml-auto hidden items-center gap-1.5 rounded-full bg-good-bg px-2.5 py-1 text-[11px] font-medium text-good-ink sm:inline-flex">
          <span className="size-1.5 rounded-full bg-good" />
          Analysis complete
        </span>
      </div>
      <div role="tablist" aria-label="Report sections" className="flex gap-4 overflow-x-auto border-b border-border px-5 pt-3 text-[13px]">
        {REPORT_TABS.map((t) => {
          const on = t.id === tab
          return interactive ? (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setTab(t.id)}
              className={cn("-mb-px whitespace-nowrap border-b-2 pb-2.5 transition-colors duration-[120ms]", on ? "border-foreground font-semibold text-foreground" : "border-transparent text-muted-foreground hover:text-foreground")}
            >
              {t.label}
            </button>
          ) : (
            <span key={t.id} className={cn("-mb-px whitespace-nowrap border-b-2 pb-2.5", on ? "border-foreground font-semibold text-foreground" : "border-transparent text-muted-foreground")}>
              {t.label}
            </span>
          )
        })}
      </div>
      <div className="flex flex-wrap gap-5 p-5" role="tabpanel">
        <NordaAd heatmap={tab === "heatmap" || tab === "overview"} annotations={tab !== "heatmap"} className="[--s:0.44] sm:[--s:0.6]" />
        <div className="min-w-0 flex-[1_1_220px]">
          <Panel tab={tab} />
        </div>
      </div>
    </div>
  )
}
