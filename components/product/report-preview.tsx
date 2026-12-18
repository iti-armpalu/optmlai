import { ProductShot, type ShotName } from "./screens"

export const REPORT_TABS = [
  { id: "overview", label: "Overview", desc: "Visual and cognitive impact rated High, Medium or Low, plus every fix ranked by severity." },
  { id: "heatmap", label: "Heatmap", desc: "Where attention is likely to land, and what gets missed." },
  { id: "contexts", label: "Contexts", desc: "Run it, fix first or wrong context, across 10 placements." },
  { id: "chat", label: "Ask Optml", desc: "Ask about your ratings, fixes and contexts, in plain language." },
] as const

export type ReportTab = (typeof REPORT_TABS)[number]["id"]

const SHOT_FOR: Record<ReportTab, ShotName> = {
  overview: "reportOverview",
  heatmap: "heatmap",
  contexts: "contexts",
  chat: "chat",
}

/** The real report, as a screenshot of the extension. */
export function ReportPreview({ tab = "overview", className, priority }: { tab?: ReportTab; className?: string; priority?: boolean }) {
  return <ProductShot name={SHOT_FOR[tab]} priority={priority} className={className} />
}
