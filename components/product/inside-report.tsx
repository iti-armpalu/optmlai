"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { REPORT_TABS, ReportPreview, type ReportTab } from "./report-preview"

/** Numbered tab list beside the report preview; both stay in sync. */
export function InsideReport() {
  const [tab, setTab] = useState<ReportTab>("overview")
  return (
    <div className="flex flex-wrap items-start gap-12">
      <ol className="m-0 max-w-[400px] flex-[1_1_320px] list-none p-0">
        {REPORT_TABS.map((t, i) => {
          const on = t.id === tab
          return (
            <li key={t.id}>
              <button
                type="button"
                onClick={() => setTab(t.id)}
                aria-pressed={on}
                className={cn(
                  "grid w-full grid-cols-[36px_minmax(0,1fr)] gap-3 border-l-2 border-t border-t-border py-[18px] pl-4 text-left transition-colors duration-[120ms]",
                  on ? "border-l-foreground" : "border-l-transparent hover:bg-muted/50",
                )}
              >
                <span className="mono-data leading-6 text-text-tertiary">0{i + 1}</span>
                <span className="flex flex-col gap-0.5">
                  <span className={cn("text-lg font-semibold leading-6 tracking-[-0.01em]", on ? "text-foreground" : "text-zinc-700")}>{t.label}</span>
                  <span className="text-sm leading-5 text-muted-foreground">{t.desc}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ol>
      <div className="min-w-0 flex-[999_1_560px]">
        <ReportPreview tab={tab} className="max-h-[620px] [&_img]:object-top" />
      </div>
    </div>
  )
}
