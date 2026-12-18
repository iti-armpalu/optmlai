import Link from "next/link"
import { cn } from "@/lib/utils"
import { NordaAd } from "./norda-ad"
import { WaitlistForm } from "./waitlist-form"
import { PLANS as plans } from "@/components/pricing/plans"
import { Eyebrow, LAUNCH_NOTE, PrimaryButton, ScoreBar, SecondaryButton, SectionTitle, SeverityChip, VerdictChip, wrap, type Verdict } from "./ui"

/* ── Hero ─────────────────────────────────────────────── */
export function Hero() {
  return (
    <section id="waitlist" className="scroll-mt-24 pb-24 pt-32 md:pt-36">
      <div className={cn(wrap, "flex flex-col gap-12")}>
        <div className="flex flex-col gap-5">
          <Eyebrow>Creative analysis for paid ads</Eyebrow>
          <h1 className="m-0 max-w-[960px] text-display-m md:text-display-l lg:text-display-xl text-foreground">
            Know before
            <br />
            you spend.
          </h1>
        </div>
        <div className="flex flex-wrap items-start gap-14">
          <div className="flex max-w-[420px] flex-[1_1_360px] flex-col gap-7">
            <p className="m-0 text-lead text-muted-foreground">
              Capture any ad or upload a creative. See if it stops attention, how fast it reads, where it&apos;s ready to run, and what to fix before the budget goes out.
            </p>
            <WaitlistForm source="hero" />
          </div>
          <div className="relative min-w-0 flex-[999_1_640px] md:min-h-[440px]">
            <NordaAd className="[--s:0.48] sm:[--s:0.8] lg:[--s:0.94]" />
            <div className="surface-float mt-4 flex w-64 flex-col gap-3 rounded-xl p-5 md:absolute md:right-0 md:top-[210px] md:mt-0">
              {([["Visual impact", 74, "good"], ["Cognitive impact", 61, "warn"]] as const).map(([label, v, tone]) => (
                <div key={label} className="flex flex-col gap-1.5">
                  <div className="flex items-baseline justify-between">
                    <span className="mono-label text-text-tertiary">{label}</span>
                    <span className="text-[28px] font-semibold leading-8 tracking-[-0.03em] tabular-nums">{v}</span>
                  </div>
                  <ScoreBar value={v} tone={tone} />
                </div>
              ))}
              <div className="flex items-center justify-between gap-2 border-t border-border pt-3">
                <span className="text-body-sm text-foreground">CTA contrast too low</span>
                <SeverityChip s="high" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Proof bar ────────────────────────────────────────── */
const proof = [
  { metric: "+24%", unit: "ROAS", brand: "Bose", note: "Context optimization across 3 major retailers", href: "/case-studies/bose-roas-optimization" },
  { metric: "+86%", unit: "sales", brand: "Lux", note: "Visual clarity for in-store digital screens", href: "/case-studies/lux-sales-optimization" },
  { metric: "4.5×", unit: "engagement", brand: "Spinneys", note: "Placement, clarity and daypart timing", href: "/case-studies" },
  { metric: "3×", unit: "ROAS", brand: "American Greetings", note: "Holiday creative across Target and Walmart", href: "/case-studies" },
]

export function ProofBar() {
  return (
    <section className="border-y border-border bg-sidebar">
      <div className={cn(wrap, "flex flex-col gap-1 py-5")}>
        <Eyebrow className="pt-2">Results from our case studies</Eyebrow>
        <div className="-ml-6 flex flex-wrap">
          {proof.map((p) => (
            <Link key={p.brand} href={p.href} className="flex flex-[1_1_220px] flex-col gap-2 border-l border-border px-6 py-7 text-foreground no-underline hover:bg-muted/60">
              <div className="flex items-baseline gap-2">
                <span className="text-[44px] font-semibold leading-[44px] tracking-[-0.04em] tabular-nums">{p.metric}</span>
                <span className="text-[15px] font-medium">{p.unit}</span>
              </div>
              <span className="mono-eyebrow text-foreground">{p.brand}</span>
              <span className="text-body-sm text-muted-foreground">{p.note}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Problem ──────────────────────────────────────────── */
const failures = [
  ["01", "Message hierarchy is weak.", "People can't tell what the ad is about in the first second."],
  ["02", "The CTA is missed.", "The action is found too late, or not at all."],
  ["03", "It runs in the wrong context.", "A creative built for a feed lands on a billboard."],
  ["04", "Visual focus is scattered.", "Eyes jump around and land on nothing."],
  ["05", "There is too much to process.", "Cognitive load loses fast-scrolling audiences."],
]

export function Problem() {
  return (
    <section className="py-24 md:py-32">
      <div className={cn(wrap, "flex flex-wrap gap-16")}>
        <div className="flex max-w-[520px] flex-[1_1_420px] flex-col gap-5">
          <Eyebrow>01 / The problem</Eyebrow>
          <SectionTitle>Most ad spend is wasted before the campaign starts.</SectionTitle>
          <p className="m-0 text-lead text-muted-foreground">Five failure points sink most creatives. Optml finds them before they cost you.</p>
        </div>
        <ol className="m-0 flex-[1_1_480px] list-none p-0">
          {failures.map(([n, title, desc]) => (
            <li key={n} className="grid grid-cols-[48px_minmax(0,1fr)] gap-4 border-t border-border py-5">
              <span className="mono-data leading-6 text-text-tertiary">{n}</span>
              <div className="flex flex-col gap-1">
                <span className="text-xl font-semibold leading-[26px] tracking-[-0.015em]">{title}</span>
                <span className="text-[15px] leading-[22px] text-muted-foreground">{desc}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ── How it works ─────────────────────────────────────── */
function Step({ n, title, desc, children }: { n: string; title: string; desc: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-[1_1_300px] flex-col gap-5">
      <div className="relative flex h-[220px] items-center justify-center overflow-hidden rounded-xl bg-muted">{children}</div>
      <div className="flex flex-col gap-1.5">
        <span className="mono-eyebrow text-text-tertiary">{n}</span>
        <span className="text-2xl font-semibold leading-[30px] tracking-[-0.02em]">{title}</span>
        <span className="text-[15px] leading-[22px] text-muted-foreground">{desc}</span>
      </div>
    </div>
  )
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 border-y border-border bg-sidebar py-24 md:py-32">
      <div className={cn(wrap, "flex flex-col gap-14")}>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="flex max-w-text flex-col gap-5">
            <Eyebrow>02 / How it works</Eyebrow>
            <SectionTitle>From screenshot to decision in minutes, not days.</SectionTitle>
          </div>
          <span className="mono-eyebrow text-foreground">Full analysis in about 3 minutes</span>
        </div>
        <div className="flex flex-wrap gap-8">
          <Step n="Step 01" title="Capture" desc="Select any ad on any page, or upload a creative.">
            <div className="relative">
              <NordaAd annotations={false} className="[--s:0.34]" />
              <div className="absolute -inset-2 rounded-lg border-[1.5px] border-dashed border-annotation" />
              <span className="annotation-tag absolute -left-2 -top-[34px]">SELECT AREA · 700 × 400</span>
            </div>
          </Step>
          <Step n="Step 02" title="Analyze" desc="Two scores, an attention heatmap and a verdict for 10 placements, in one pass.">
            <div className="relative overflow-visible">
              <NordaAd annotations={false} className="[--s:0.34]" />
              <div className="absolute inset-0 overflow-hidden rounded-[6px] [--scan-distance:136px]">
                <div className="animate-scan absolute inset-x-0 top-0 h-px bg-annotation shadow-[0_0_0_1px_rgba(255,255,255,0.8),0_0_14px_4px_rgba(255,255,255,0.7)]" />
              </div>
              <span className="annotation-tag absolute -bottom-[30px] left-0">ANALYZING · 10 CONTEXTS</span>
            </div>
          </Step>
          <Step n="Step 03" title="Fix" desc="Work through the fixes, ranked by severity. Re-test and watch the scores move.">
            <div className="flex items-end gap-7">
              {[
                { label: "Before", score: 41, tone: "bad" as const, dim: true },
                { label: "After fixes", score: 78, tone: "good" as const, dim: false },
              ].map((s) => (
                <div key={s.label} className="flex w-[110px] flex-col gap-2">
                  <span className="mono-label text-text-tertiary">{s.label}</span>
                  <span className={cn("text-[48px] font-semibold leading-[48px] tracking-[-0.04em] tabular-nums", s.dim ? "text-zinc-400" : "text-foreground")}>{s.score}</span>
                  <ScoreBar value={s.score} tone={s.tone} />
                </div>
              ))}
            </div>
          </Step>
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

/* ── Context testing ──────────────────────────────────── */
const contexts: [string, string, Verdict][] = [
  ["Social feed", "Social · Awareness · 0.5 to 2s", "run"],
  ["Paused in feed", "Social · Consideration · 3 to 8s", "fix"],
  ["Category grid", "E-commerce · Discovery · 0.5 to 3s", "fix"],
  ["Product page", "E-commerce · Evaluation · 5 to 20s", "run"],
  ["Checkout and promo displays", "Retail · Impulse · 3 to 5s", "run"],
  ["Billboards and transit", "Retail · Proximity · 1 to 2s", "fix"],
]

export function ContextTesting() {
  return (
    <section className="py-24 md:py-32">
      <div className={cn(wrap, "flex flex-wrap items-center gap-16")}>
        <div className="flex max-w-[500px] flex-[1_1_420px] flex-col gap-5">
          <Eyebrow>03 / Context testing</Eyebrow>
          <SectionTitle>Not every creative works everywhere.</SectionTitle>
          <p className="m-0 text-lead text-muted-foreground">
            Now you can see where it will. Optml checks one creative against 10 placements across social, e-commerce and retail, and tells you whether to run it, fix it first, or keep it out.
          </p>
        </div>
        <div className="flex-[1_1_520px] rounded-xl border border-border px-7 pb-4 pt-3 shadow-[0_4px_12px_rgba(24,24,27,0.08)]">
          <div className="flex justify-between pb-1.5 pt-3.5">
            <span className="mono-label text-text-tertiary">Example: Norda shell · 6 of 10 contexts</span>
            <span className="mono-label text-text-tertiary">Verdict</span>
          </div>
          {contexts.map(([name, meta, verdict], i) => (
            <div
              key={name}
              className={cn("grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-3.5", i < contexts.length - 1 && "border-b border-border")}
            >
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className="text-[15px] font-medium">{name}</span>
                <span className="mono-label text-text-tertiary">{meta}</span>
              </div>
              <VerdictChip v={verdict} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── What you get ─────────────────────────────────────── */
function Feature({ title, desc, children }: { title: string; desc: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-[1_1_260px] flex-col gap-4 rounded-2xl border border-border p-6">
      <div className="relative flex h-[180px] items-center justify-center overflow-hidden rounded-lg bg-muted">{children}</div>
      <div className="flex flex-col gap-1.5">
        <span className="text-xl font-semibold leading-[26px] tracking-[-0.015em]">{title}</span>
        <span className="text-[15px] leading-[22px] text-muted-foreground">{desc}</span>
      </div>
    </div>
  )
}

export function WhatYouGet() {
  return (
    <section className="pb-24 md:pb-32">
      <div className={cn(wrap, "flex flex-col gap-14")}>
        <div className="flex max-w-text flex-col gap-5">
          <Eyebrow>04 / What you get</Eyebrow>
          <SectionTitle>Make better creative decisions. Fast.</SectionTitle>
        </div>
        <div className="flex flex-wrap gap-6">
          <Feature title="Performance scoring" desc="Visual and cognitive impact, scored before launch.">
            <div className="flex w-[200px] flex-col gap-3">
              {([["Visual", 74, "good"], ["Cognitive", 61, "warn"]] as const).map(([n, s, tone]) => (
                <div key={n} className="flex flex-col gap-1.5">
                  <div className="flex justify-between">
                    <span className="mono-label text-muted-foreground">{n}</span>
                    <span className="text-[15px] font-semibold tabular-nums">{s}</span>
                  </div>
                  <ScoreBar value={s} tone={tone} />
                </div>
              ))}
            </div>
          </Feature>
          <Feature title="Attention heatmaps" desc="See where attention lands, and what gets missed.">
            <NordaAd annotations={false} heatmap className="[--s:0.3]" />
          </Feature>
          <Feature title="Context testing" desc="Run it, fix first or wrong context, for every placement.">
            <div className="flex w-[210px] flex-col gap-2.5">
              {([["Social feed", "run"], ["Category grid", "fix"], ["Billboards", "fix"]] as [string, Verdict][]).map(([n, v]) => (
                <div key={n} className="flex items-center justify-between gap-2">
                  <span className="text-body-sm">{n}</span>
                  <VerdictChip v={v} />
                </div>
              ))}
            </div>
          </Feature>
          <Feature title="Creative fixes" desc="Every issue ranked by severity and pinned on your ad.">
            <div className="flex w-[210px] flex-col gap-2">
              {([["CTA contrast too low", "high"], ["No clear entry point", "high"], ["Flat headline hierarchy", "medium"]] as const).map(([t, s]) => (
                <div key={t} className="flex items-center justify-between gap-2.5 rounded-lg border border-border bg-background px-2.5 py-2">
                  <span className="text-body-sm">{t}</span>
                  <SeverityChip s={s} />
                </div>
              ))}
            </div>
          </Feature>
        </div>
      </div>
    </section>
  )
}

/* ── Who it's for + case studies ──────────────────────── */
const audiences = [
  ["Founders running paid ads", "Validate creatives before spending budget."],
  ["Media buyers and freelancers", "Test faster. Kill weak creatives early."],
  ["Agencies", "Show clients exactly why a creative works."],
]
const cases = [
  { metric: "+24%", unit: "ROAS", brand: "Bose", text: "After repositioning creative for contextual relevance across 3 major retailers.", href: "/case-studies/bose-roas-optimization" },
  { metric: "+86%", unit: "sales", brand: "Lux", text: "After aligning visual simplicity and shopper context across in-store digital screens.", href: "/case-studies/lux-sales-optimization" },
]

export function WhoItsFor() {
  return (
    <section className="border-y border-border bg-sidebar py-24 md:py-32">
      <div className={cn(wrap, "flex flex-col gap-14")}>
        <div className="flex max-w-text flex-col gap-5">
          <Eyebrow>05 / Who it&apos;s for</Eyebrow>
          <SectionTitle>Built for people spending real ad money.</SectionTitle>
        </div>
        <div className="flex flex-wrap gap-8">
          {audiences.map(([t, d]) => (
            <div key={t} className="flex flex-[1_1_280px] flex-col gap-2 border-t-2 border-foreground pt-5">
              <span className="text-[22px] font-semibold leading-7 tracking-[-0.02em]">{t}</span>
              <span className="text-[15px] leading-[22px] text-muted-foreground">{d}</span>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-6">
          {cases.map((c) => (
            <Link key={c.brand} href={c.href} className="group flex flex-[1_1_420px] flex-col gap-4 rounded-2xl bg-zinc-900 p-8 text-white no-underline">
              <span className="mono-eyebrow text-zinc-400">Case study · {c.brand}</span>
              <div className="flex items-baseline gap-2.5">
                <span className="text-display-l text-white">{c.metric}</span>
                <span className="text-xl font-medium">{c.unit}</span>
              </div>
              <span className="text-base leading-6 text-zinc-300">{c.text}</span>
              <span className="text-[15px] font-semibold underline underline-offset-4 group-hover:text-zinc-300">Read the case study</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Pricing ──────────────────────────────────────────── */

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-20 py-24 md:py-32">
      <div className={cn(wrap, "flex flex-col gap-12")}>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="flex max-w-text flex-col gap-5">
            <Eyebrow>06 / Pricing</Eyebrow>
            <SectionTitle>Simple pricing. Free to start.</SectionTitle>
          </div>
          <p className="m-0 max-w-[420px] text-lead text-muted-foreground">
            Prices at launch. 1 credit is 1 full creative analysis: scoring, heatmap, context testing and AI chat.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          {plans.map((p) => (
            <div key={p.name} className={cn("flex flex-[1_1_190px] flex-col gap-3.5 rounded-xl bg-background p-6", p.popular ? "border-2 border-foreground" : "border border-border")}>
              {p.popular ? (
                <span className="mono-label self-start rounded-[4px] bg-foreground px-2 py-0.5 text-background">Most popular</span>
              ) : (
                <span className="h-5" aria-hidden="true" />
              )}
              <span className="text-base font-semibold">{p.name}</span>
              <div className="flex items-baseline gap-1">
                <span className="text-display-s">{p.price}</span>
                <span className="text-sm text-text-tertiary">{p.per}</span>
              </div>
              <span className="mono-eyebrow text-muted-foreground">{p.credits}</span>
              {p.popular ? (
                <PrimaryButton href={p.cta.href} className="mt-2 w-full">{p.cta.label}</PrimaryButton>
              ) : (
                <SecondaryButton href={p.cta.href} className="mt-2 w-full">{p.cta.label}</SecondaryButton>
              )}
            </div>
          ))}
        </div>
        <Link href="/pricing" className="self-start text-[15px] font-semibold underline underline-offset-4">
          Compare plans in detail
        </Link>
      </div>
    </section>
  )
}

/* ── Questions ────────────────────────────────────────── */
const faq = [
  ["What counts as a credit?", "1 credit is 1 full creative analysis: both scores, ranked fixes, heatmap, context testing and AI chat."],
  ["Can I re-test the same creative?", "Yes. Each new analysis uses 1 credit."],
  ["What happens if I run out of credits?", "You can buy more credits or upgrade your plan at any time."],
  ["Do unused credits roll over?", "Credits reset monthly and do not roll over."],
]

export function Questions() {
  return (
    <section className="pb-24 md:pb-32">
      <div className={cn(wrap, "flex max-w-content flex-col gap-8")}>
        <Eyebrow>Questions</Eyebrow>
        <dl className="m-0">
          {faq.map(([q, a]) => (
            <div key={q} className="grid gap-2 border-t border-border py-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-8">
              <dt className="text-lg font-semibold leading-[26px] tracking-[-0.01em]">{q}</dt>
              <dd className="m-0 text-base leading-6 text-muted-foreground">{a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/* ── Final call to action ─────────────────────────────── */
export function FinalCta() {
  return (
    <section className="bg-zinc-900 py-32 md:py-40">
      <div className={cn(wrap, "flex flex-col items-center gap-7 text-center")}>
        <span className="mono-eyebrow text-zinc-400">Ready when your next ad is</span>
        <h2 className="m-0 max-w-[900px] text-display-m text-white md:text-display-l">Stop guessing. Start fixing what matters.</h2>
        <p className="m-0 max-w-[560px] text-lead text-zinc-400">Know what works before you spend.</p>
        <WaitlistForm source="final" dark center />
      </div>
    </section>
  )
}
