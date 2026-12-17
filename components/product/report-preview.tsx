"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { OptmlLogo } from "@/components/brand/optml-mark"
import { NordaAd } from "@/components/home/norda-ad"
import { ScoreBar, toneFor } from "@/components/home/ui"

export const REPORT_TABS = [
  { id: "overview", label: "Overview", desc: "Performance scores and priority fixes in one snapshot." },
  { id: "heatmap", label: "Heatmap", desc: "Predicted attention flow and visual hierarchy issues." },
  { id: "contexts", label: "Contexts", desc: "How the creative performs across marketing environments." },
  { id: "drivers", label: "Score drivers", desc: "What pushes performance up or down, and what to change." },
  { id: "chat", label: "AI chat", desc: "Ask direct questions and get actionable recommendations." },
] as const

export type ReportTab = (typeof REPORT_TABS)[number]["id"]

const contexts: [string, string, number][] = [
  ["Instagram feed", "Social", 86],
  ["YouTube pre-roll", "Video", 74],
  ["Display banner", "Display", 61],
  ["Billboard", "Out of home", 34],
]
const overviewContexts = contexts.filter(([n]) => n !== "YouTube pre-roll")

function ContextRow({ name, meta, score }: { name: string; meta: string; score: number }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_40px_72px] items-center gap-3 border-b border-border py-2.5 last:border-b-0">
      <div className="flex min-w-0 flex-col">
        <span className="text-[13px] font-medium">{name}</span>
        <span className="mono-label text-text-tertiary">{meta}</span>
      </div>
      <span className="text-right text-[22px] font-semibold tracking-[-0.03em] tabular-nums">{score}</span>
      <ScoreBar value={score} tone={toneFor(score)} />
    </div>
  )
}

function Panel({ tab }: { tab: ReportTab }) {
  switch (tab) {
    case "overview":
      return (
        <div className="flex flex-col gap-2">
          <span className="mono-label text-text-tertiary">Overall score</span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-[48px] font-semibold leading-[48px] tracking-[-0.04em] tabular-nums">72</span>
            <span className="mono-data text-text-tertiary">/100</span>
          </div>
          <ScoreBar value={72} tone="good" />
          <span className="text-body-sm text-muted-foreground">Strong headline. The CTA is found late: move it up.</span>
          <div className="mt-1.5">
            {overviewContexts.map(([n, m, s]) => (
              <ContextRow key={n} name={n} meta={m} score={s} />
            ))}
          </div>
        </div>
      )
    case "heatmap":
      return (
        <div className="flex flex-col gap-3">
          <span className="mono-label text-text-tertiary">First 3 seconds</span>
          {[
            ["Product", "Seen first · 0.2s", "good"],
            ["Headline", "Seen second · 0.4s", "good"],
            ["CTA", "Found late · 2.1s", "bad"],
          ].map(([el, t, tone]) => (
            <div key={el} className="flex items-center justify-between gap-3 border-b border-border pb-2.5 last:border-b-0">
              <span className="text-sm font-medium">{el}</span>
              <span className={cn("mono-data", tone === "good" ? "text-good-ink" : "text-bad-ink")}>{t}</span>
            </div>
          ))}
          <span className="text-body-sm text-muted-foreground">Attention lands on the product, then the headline. The CTA competes with the product and loses.</span>
        </div>
      )
    case "contexts":
      return (
        <div className="flex flex-col">
          <span className="mono-label pb-1 text-text-tertiary">Score by context</span>
          {contexts.map(([n, m, s]) => (
            <ContextRow key={n} name={n} meta={m} score={s} />
          ))}
        </div>
      )
    case "drivers":
      return (
        <div className="flex flex-col gap-2">
          <span className="mono-label pb-1 text-text-tertiary">What moves the score</span>
          {[
            ["Headline clarity", "+12", true],
            ["Product focus", "+8", true],
            ["CTA visibility", "-18", false],
            ["Copy density", "-6", false],
          ].map(([t, v, up]) => (
            <div key={t as string} className="flex justify-between gap-2.5 rounded-lg border border-border px-3 py-2">
              <span className="text-body-sm">{t}</span>
              <span className={cn("mono-data", up ? "text-good-ink" : "text-bad-ink")}>{v}</span>
            </div>
          ))}
        </div>
      )
    case "chat":
      return (
        <div className="flex flex-col gap-2.5">
          <span className="max-w-[220px] self-end rounded-[12px_12px_4px_12px] bg-primary px-3 py-2 text-[13px] leading-[18px] text-primary-foreground">
            Why is the CTA scoring 41?
          </span>
          <span className="max-w-[250px] self-start rounded-[12px_12px_12px_4px] border border-border px-3 py-2 text-[13px] leading-[18px]">
            It sits below the product and is found after 2.1s. Move it under the headline and give it more contrast.
          </span>
          <span className="max-w-[220px] self-end rounded-[12px_12px_4px_12px] bg-primary px-3 py-2 text-[13px] leading-[18px] text-primary-foreground">
            Will that help on billboards too?
          </span>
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
          <span className="text-lg font-semibold leading-6 tracking-[-0.02em]">Norda shell, Instagram feed</span>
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
