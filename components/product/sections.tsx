import { cn } from "@/lib/utils"
import { NordaAd } from "@/components/home/norda-ad"
import { WaitlistForm } from "@/components/home/waitlist-form"
import { Eyebrow, LAUNCH_NOTE, LevelMeter, LevelText, PrimaryButton, SecondaryButton, SectionTitle, wrap, type Level } from "@/components/home/ui"
import { InsideReport } from "./inside-report"
import { ReportPreview } from "./report-preview"

export function ProductHero() {
  return (
    <section id="waitlist" className="scroll-mt-24 pb-28 pt-32 md:pt-[136px]">
      <div className={cn(wrap, "flex flex-wrap items-center gap-14")}>
        <div className="flex max-w-[460px] flex-[1_1_380px] flex-col gap-6">
          <Eyebrow>Product</Eyebrow>
          <h1 className="m-0 text-display-m md:text-display-l text-foreground">How Optml works.</h1>
          <p className="m-0 text-lead text-muted-foreground">Capture any creative. Test it across real marketing contexts. See what to fix before you spend money.</p>
          <WaitlistForm source="product-hero" />
        </div>
        <div className="flex min-w-0 flex-[999_1_560px] justify-end">
          <ReportPreview interactive={false} />
        </div>
      </div>
    </section>
  )
}

function Step({ n, title, desc, children }: { n: string; title: string; desc: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-[1_1_250px] flex-col gap-[18px]">
      <div className="relative flex h-[190px] items-center justify-center overflow-hidden rounded-xl bg-muted">{children}</div>
      <div className="flex flex-col gap-1.5">
        <span className="mono-eyebrow text-text-tertiary">Step {n}</span>
        <span className="text-[22px] font-semibold leading-7 tracking-[-0.02em]">{title}</span>
        <span className="text-[15px] leading-[22px] text-muted-foreground">{desc}</span>
      </div>
    </div>
  )
}

function Chip({ children, on = false }: { children: React.ReactNode; on?: boolean }) {
  return <span className={cn("mono-label rounded-md px-2 py-1", on ? "bg-primary text-primary-foreground" : "border border-border bg-background text-foreground")}>{children}</span>
}

export function Workflow() {
  return (
    <section className="border-y border-border bg-sidebar py-24 md:py-32">
      <div className={cn(wrap, "flex flex-col gap-14")}>
        <div className="flex max-w-text flex-col gap-5">
          <Eyebrow>01 / Workflow</Eyebrow>
          <SectionTitle>Four steps from ad to answer.</SectionTitle>
        </div>
        <div className="flex flex-wrap gap-7">
          <Step n="01" title="Capture creative" desc="Screenshot any ad or landing page, or upload a creative.">
            <div className="relative">
              <NordaAd annotations={false} className="[--s:0.3]" />
              <div className="absolute -inset-[7px] rounded-lg border-[1.5px] border-dashed border-annotation" />
              <span className="annotation-tag absolute -left-[7px] -top-8">SELECT AREA</span>
            </div>
          </Step>
          <Step n="02" title="Confirm elements and context" desc="Check the detected headline, CTA, logo and imagery, and pick the channel and goal.">
            <div className="flex w-[220px] flex-col gap-2.5">
              <span className="mono-label text-text-tertiary">Detected elements</span>
              <div className="flex flex-wrap gap-1.5">
                <Chip on>Headline</Chip>
                <Chip on>CTA</Chip>
                <Chip on>Logo</Chip>
                <Chip>Imagery</Chip>
              </div>
              <span className="mono-label mt-1 text-text-tertiary">Context</span>
              <div className="flex justify-between rounded-lg border border-input bg-background px-3 py-2 text-[13px]">
                <span>Social · Awareness</span>
                <span className="text-text-tertiary">Change</span>
              </div>
            </div>
          </Step>
          <Step n="03" title="Generate report" desc="Visual impact, cognitive load and contextual performance, analyzed in minutes.">
            <div className="relative">
              <NordaAd annotations={false} className="[--s:0.3]" />
              <div className="absolute inset-0 overflow-hidden rounded-[5px] [--scan-distance:120px]">
                <div className="animate-scan absolute inset-x-0 top-0 h-px bg-annotation shadow-[0_0_0_1px_rgba(255,255,255,0.8),0_0_14px_4px_rgba(255,255,255,0.7)]" />
              </div>
              <span className="annotation-tag absolute -bottom-7 left-0">ABOUT 3 MIN</span>
            </div>
          </Step>
          <Step n="04" title="Explore insights" desc="See where it will perform, what's hurting conversion, and how to fix it.">
            <div className="flex w-[230px] flex-col gap-2">
              <span className="max-w-[180px] self-end rounded-[12px_12px_4px_12px] bg-primary px-3 py-2 text-[12.5px] leading-[17px] text-primary-foreground">Why is the cognitive score low?</span>
              <span className="max-w-[210px] self-start rounded-[12px_12px_12px_4px] border border-border bg-background px-3 py-2 text-[12.5px] leading-[17px]">
                The sub-headline asks for too much, too early. Lead with the product, then the benefit.
              </span>
            </div>
          </Step>
        </div>
      </div>
    </section>
  )
}

export function InsideTheReport() {
  return (
    <section className="py-24 md:py-32">
      <div className={cn(wrap, "flex flex-col gap-14")}>
        <div className="flex max-w-[760px] flex-col gap-5">
          <Eyebrow>02 / Inside the report</Eyebrow>
          <SectionTitle>Every report is a clear performance breakdown.</SectionTitle>
        </div>
        <InsideReport />
      </div>
    </section>
  )
}

const why = [
  {
    key: "Attention",
    title: "Visual attention",
    problem: "In crowded feeds, attention is the first filter. If the visual hierarchy is weak, your message is ignored.",
    answer: "Optml models attention flow and visual weight to predict whether the headline, CTA and product are seen first or missed entirely.",
  },
  {
    key: "Relevance",
    title: "User relevance",
    problem: "Relevance shifts with where people are in their decision. A creative built for exploration performs differently where people are ready to buy.",
    answer: "Optml checks whether message intensity, CTA strength and information density match the context you chose.",
  },
  {
    key: "Load",
    title: "Cognitive load",
    problem: "When a creative asks the brain to process too much, performance drops. Clarity falls and decisions slow down.",
    answer: "Optml analyzes structural complexity, message density and competing focal points to judge whether it feels intuitive or overwhelming.",
  },
]

export function WhyContext() {
  return (
    <section className="border-y border-border bg-sidebar py-24 md:py-32">
      <div className={cn(wrap, "flex flex-col gap-14")}>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="flex max-w-text flex-col gap-5">
            <Eyebrow>03 / Why context matters</Eyebrow>
            <SectionTitle>Context decides performance.</SectionTitle>
          </div>
          <p className="m-0 max-w-[440px] text-lead text-muted-foreground">Creative doesn&apos;t fail at random. It fails when attention, relevance or clarity break down.</p>
        </div>
        <div className="flex flex-wrap gap-10">
          {why.map((w) => (
            <div key={w.key} className="flex flex-[1_1_300px] flex-col gap-3.5 border-t-2 border-foreground pt-[22px]">
              <span className="mono-eyebrow text-text-tertiary">{w.key}</span>
              <span className="text-2xl font-semibold leading-[30px] tracking-[-0.02em]">{w.title}</span>
              <p className="m-0 text-[15px] leading-[23px] text-muted-foreground">{w.problem}</p>
              <p className="m-0 text-[15px] leading-[23px] text-foreground">{w.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const science = [
  ["Behavioral research foundation", "Built on multi-year research into visual attention, decision triggers and how people process messages."],
  ["Behavioral prediction models", "Machine learning trained on large-scale creative performance data to estimate visual impact and contextual fit."],
  ["Visual attention modeling", "Predictive heatmaps estimate how people scan and process your creative."],
  ["Natural language layer", "Ask direct questions about your creative's performance and how to improve it."],
  ["Continuous refinement", "The models improve as more creative performance data is analyzed."],
]

export function Science() {
  return (
    <section className="py-24 md:py-32">
      <div className={cn(wrap, "flex flex-col gap-12")}>
        <div className="flex max-w-[760px] flex-col gap-5">
          <Eyebrow>04 / The science</Eyebrow>
          <SectionTitle>What&apos;s behind the ratings.</SectionTitle>
          <p className="m-0 text-lead text-muted-foreground">Visual modeling, behavioral research and machine learning, combined to simulate how a creative performs before launch.</p>
        </div>
        <ol className="m-0 list-none p-0">
          {science.map(([t, d], i) => (
            <li key={t} className="grid gap-2 border-t border-border py-6 md:grid-cols-[48px_minmax(0,2fr)_minmax(0,3fr)] md:gap-6">
              <span className="mono-data leading-[26px] text-text-tertiary">0{i + 1}</span>
              <span className="text-xl font-semibold leading-[26px] tracking-[-0.015em]">{t}</span>
              <span className="text-base leading-6 text-muted-foreground">{d}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

// Cognitive impact rating per version, as the fixes are worked through.
const runs: [string, string, Level][] = [
  ["V1", "First draft · 4 fixes", "low"],
  ["V2", "CTA contrast fixed", "medium"],
  ["V3", "Clear entry point", "high"],
  ["V4", "Run it in 8 of 10", "high"],
]

export function Iteration() {
  return (
    <section className="border-t border-border bg-sidebar py-24 md:py-32">
      <div className={cn(wrap, "flex flex-col gap-12")}>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="flex max-w-text flex-col gap-5">
            <Eyebrow>05 / Built for fast iteration</Eyebrow>
            <SectionTitle>Fix. Re-test. Improve. Launch.</SectionTitle>
          </div>
          <p className="m-0 max-w-[440px] text-lead text-muted-foreground">Validate each change in minutes and iterate before any real budget goes out.</p>
        </div>
        <div className="flex flex-wrap gap-4">
          {runs.map(([v, label, level], i) => {
            const last = i === runs.length - 1
            return (
              <div key={v} className={cn("flex flex-[1_1_200px] flex-col gap-2.5 rounded-xl border bg-background p-[22px]", last ? "border-foreground" : "border-border")}>
                <span className="mono-label text-text-tertiary">
                  {v} · {label}
                </span>
                <span className="mono-label text-text-tertiary">Cognitive impact</span>
                <LevelText level={level} className={cn("text-[40px] leading-[44px] tracking-[-0.035em]", !last && "opacity-70")} />
                <LevelMeter level={level} />
              </div>
            )
          })}
        </div>
        <div className="flex flex-col items-start gap-3.5">
          <div className="flex flex-wrap gap-3">
            <PrimaryButton href="#waitlist">Join the waitlist</PrimaryButton>
            <SecondaryButton href="/schedule-demo">Book a demo</SecondaryButton>
          </div>
          <span className="mono-eyebrow text-text-tertiary">{LAUNCH_NOTE}</span>
        </div>
      </div>
    </section>
  )
}
