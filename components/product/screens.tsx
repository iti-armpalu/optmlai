import Image from "next/image"
import { cn } from "@/lib/utils"

/**
 * Real screenshots of the Optml extension (optml-web-demo), analysing the fictional NORDA ad.
 * Files live in /public/screens. To refresh them, re-capture from the demo and keep the same names.
 */
export const SHOTS = {
  reportOverview: { src: "/screens/report-overview.webp", w: 2000, h: 1008, alt: "Optml report: visual impact High, cognitive impact Medium, creative fixes ranked by severity, and Ask Optml" },
  reportPanel: { src: "/screens/report-panel.webp", w: 1485, h: 1200, alt: "Optml report for the Norda ad: visual impact High, cognitive impact Medium, and the top fix highlighted on the ad" },
  ratings: { src: "/screens/ratings.webp", w: 1430, h: 340, alt: "Creative health: visual impact High, cognitive impact Medium" },
  fixes: { src: "/screens/fixes.webp", w: 1430, h: 860, alt: "Creative fixes ranked High and Medium, with the affected area highlighted on the ad" },
  heatmap: { src: "/screens/heatmap.webp", w: 1430, h: 1360, alt: "Attention overlay on the ad, with a drag-to-compare slider and intensity scale" },
  contexts: { src: "/screens/contexts.webp", w: 1430, h: 1405, alt: "Context summary: 4 run it, 6 fix first, 0 wrong context, with every placement listed" },
  contextsSummary: { src: "/screens/contexts-summary.webp", w: 1430, h: 305, alt: "Context summary: 4 run it, 6 fix first, 0 wrong context" },
  chat: { src: "/screens/chat.webp", w: 1074, h: 690, alt: "Ask Optml, with suggested questions about the report" },
  capture: { src: "/screens/capture.webp", w: 594, h: 741, alt: "Preview of a captured ad, ready to run a report for 1 credit" },
  analysing: { src: "/screens/analysing.webp", w: 597, h: 639, alt: "Optml analysing a capture: detecting elements and layout" },
  confirmElements: { src: "/screens/confirm-elements.webp", w: 1600, h: 1114, alt: "Confirm creative details: detected headline, sub-headline, CTA, brand mark and product visual" },
} as const

export type ShotName = keyof typeof SHOTS

/** A screenshot framed like a window: rounded, bordered, soft shadow. */
export function ProductShot({ name, className, priority = false, sizes = "(min-width: 1024px) 760px, 100vw" }: { name: ShotName; className?: string; priority?: boolean; sizes?: string }) {
  const s = SHOTS[name]
  return (
    <div className={cn("overflow-hidden rounded-xl border border-border bg-background shadow-[0_12px_32px_rgba(24,24,27,0.12),0_2px_6px_rgba(24,24,27,0.06)]", className)}>
      <Image src={s.src} width={s.w} height={s.h} alt={s.alt} priority={priority} sizes={sizes} className="block h-auto w-full" />
    </div>
  )
}

/** A screenshot that fills a fixed-height box (step and feature cards). */
export function ShotFill({ name, fit = "contain", position = "center", className }: { name: ShotName; fit?: "contain" | "cover"; position?: "center" | "top"; className?: string }) {
  const s = SHOTS[name]
  return (
    <Image
      src={s.src}
      alt={s.alt}
      fill
      sizes="(min-width: 1024px) 400px, 100vw"
      className={cn(fit === "contain" ? "object-contain p-3" : "object-cover", position === "top" ? "object-top" : "object-center", className)}
    />
  )
}
