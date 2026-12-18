import { cn } from "@/lib/utils"

/**
 * A fictional ad ("NORDA") with Optml's annotation layer drawn on top.
 * Drawn at 700 × 400 and scaled with the CSS variable --s (set it on className, e.g. "[--s:0.5] md:[--s:0.9]").
 */
export function NordaAd({
  className,
  annotations = true,
  heatmap = false,
}: {
  className?: string
  annotations?: boolean
  heatmap?: boolean
}) {
  return (
    <div className={cn("relative h-[calc(400px*var(--s,1))] w-[calc(700px*var(--s,1))] shrink-0", className)}>
      <div
        className="absolute left-0 top-0 h-[400px] w-[700px] origin-top-left overflow-hidden rounded-[16px] bg-[#2B2A33] text-white [transform:scale(var(--s,1))]"
        role="img"
        aria-label="A fictional ad for an outdoor brand, analysed by Optml"
      >
        <div className="absolute inset-y-0 right-0 w-[46%] bg-[linear-gradient(160deg,#8A7360_0%,#4E4038_100%)]">
          <div className="absolute left-[22%] top-[16%] h-[70%] w-[56%] rounded-[40%_40%_18%_18%] bg-[linear-gradient(170deg,#E3D2BE,#B99777)]" />
        </div>
        <div className="absolute left-10 top-9 w-[330px]">
          <div className="text-[15px] font-bold tracking-[0.12em] opacity-70">NORDA</div>
          <div className="mt-10 text-[38px] font-extrabold leading-[40px] tracking-[-0.03em]">Made for the long way home.</div>
          <div className="mt-3.5 text-base opacity-75">All-weather. 30% lighter.</div>
        </div>
        <div className="absolute bottom-14 left-10 rounded-full bg-white px-6 py-[13px] text-base font-bold text-[#2B2A33]">Shop the shell</div>

        {heatmap && (
          <>
            <div className="absolute left-[470px] top-[110px] size-[170px] rounded-full bg-[radial-gradient(circle,var(--heat-4)_0%,var(--heat-3)_30%,var(--heat-2)_55%,var(--heat-1)_75%,transparent_100%)]" />
            <div className="absolute left-10 top-24 h-[90px] w-[220px] rounded-full bg-[radial-gradient(ellipse,var(--heat-2)_0%,var(--heat-1)_60%,transparent_100%)]" />
          </>
        )}

        {annotations && (
          <>
            <div className="annotation-box absolute left-[26px] top-[88px] h-[90px] w-[330px]">
              <span className="annotation-tag absolute -left-0.5 bottom-[calc(100%+2px)] origin-bottom-left [transform:scale(calc(1/var(--s,1)))]">
                HEADLINE · HIGH ATTENTION <span className="size-1.5 rounded-full bg-good" />
              </span>
            </div>
            <div className="annotation-box absolute left-[26px] top-[292px] h-[62px] w-[188px]">
              <span className="annotation-tag absolute -left-0.5 bottom-[calc(100%+2px)] origin-bottom-left [transform:scale(calc(1/var(--s,1)))]">
                CTA · LOW ATTENTION <span className="size-1.5 rounded-full bg-bad" />
              </span>
            </div>
            <div className="absolute left-[400px] top-[30px] h-[340px] w-[270px]">
              {[
                "left-0 top-0 border-l-2 border-t-2",
                "right-0 top-0 border-r-2 border-t-2",
                "bottom-0 left-0 border-b-2 border-l-2",
                "bottom-0 right-0 border-b-2 border-r-2",
              ].map((pos) => (
                <i key={pos} className={cn("absolute size-3 border-annotation [filter:drop-shadow(0_0_1.5px_#fff)_drop-shadow(0_0_1px_#fff)]", pos)} />
              ))}
              <span className="annotation-tag absolute bottom-[calc(100%+2px)] left-0 origin-bottom-left [transform:scale(calc(1/var(--s,1)))]">PRODUCT · HIGH ATTENTION</span>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
