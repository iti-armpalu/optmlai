import Link from "next/link"
import { cn } from "@/lib/utils"
import type { CaseStudy } from "@/app/case-studies/_data"
import { Eyebrow, PrimaryButton, SecondaryButton, SectionTitle, wrap } from "@/components/home/ui"
import { WaitlistForm } from "@/components/home/waitlist-form"

/** "+24% ROAS" becomes { value: "+24%", unit: "roas" } so the number can lead. */
export function splitMetric(metric: string) {
  const [value, ...rest] = metric.split(" ")
  return { value, unit: rest.join(" ").toLowerCase() }
}

/** Card title without the brand prefix: "Bose: Context Optimization" becomes "Context Optimization". */
export function shortTitle(study: CaseStudy) {
  const i = study.listingTitle.indexOf(": ")
  return i === -1 ? study.listingTitle : study.listingTitle.slice(i + 2)
}

const label = "mono-label text-text-tertiary"

/* ───────────── Listing ───────────── */

export function CasesHero() {
  return (
    <section className="pt-28 pb-16 md:pt-[136px] md:pb-24">
      <div className={cn(wrap, "flex flex-wrap items-end justify-between gap-12")}>
        <div className="flex max-w-[780px] flex-col gap-[22px]">
          <Eyebrow>Case studies</Eyebrow>
          <h1 className="m-0 text-display-m text-foreground md:text-display-l">Real results from real creative fixes.</h1>
          <p className="m-0 max-w-[600px] text-lead text-muted-foreground">
            Four brands, one method: find what&apos;s failing in the creative, fix it, and measure the difference.
          </p>
        </div>
        <div className="flex flex-col items-start gap-3.5">
          <div className="flex flex-wrap gap-3">
            <PrimaryButton href="/schedule-demo">Book a demo</PrimaryButton>
            <SecondaryButton href="/#waitlist">Join the waitlist</SecondaryButton>
          </div>
          <span className={label}>See what we&apos;d fix in your ads</span>
        </div>
      </div>
    </section>
  )
}

function CaseCard({ study }: { study: CaseStudy }) {
  const { value, unit } = splitMetric(study.listingMetric)
  return (
    <Link
      href={`/case-studies/${study.slug}`}
      className="group flex flex-[1_1_520px] flex-col gap-5 rounded-2xl border border-border bg-background p-6 text-foreground transition-colors duration-[120ms] ease-optml hover:border-zinc-400 md:p-8"
    >
      <span className={label}>Case study · {study.brand}</span>
      <div className="flex items-baseline gap-3">
        <span className="text-[64px] leading-[60px] font-bold tracking-[-0.045em] tabular-nums md:text-[88px] md:leading-[84px]">{value}</span>
        <span className="text-[22px] font-medium">{unit}</span>
      </div>
      <div className="flex flex-col gap-1.5">
        <span className="text-[22px] leading-7 font-semibold tracking-[-0.02em]">{shortTitle(study)}</span>
        <span className="text-[15px] leading-[22px] text-muted-foreground">{study.listingDescription}</span>
      </div>
      <div className="flex gap-5 border-t border-border pt-5">
        {study.results.metrics.map((m) => (
          <div key={m.label} className="flex min-w-0 flex-1 flex-col gap-1">
            <span className="text-[22px] leading-[26px] font-semibold tracking-[-0.02em] tabular-nums">{m.value}</span>
            <span className="text-xs leading-4 text-muted-foreground">{m.label}</span>
          </div>
        ))}
      </div>
      <span className="text-[15px] font-semibold underline underline-offset-4 group-hover:text-muted-foreground">Read the case study</span>
    </Link>
  )
}

export function CasesGrid({ studies }: { studies: CaseStudy[] }) {
  return (
    <section className="pb-24 md:pb-32">
      <div className={cn(wrap, "flex flex-wrap gap-6")}>
        {studies.map((s) => (
          <CaseCard key={s.slug} study={s} />
        ))}
      </div>
    </section>
  )
}

const patterns = [
  { title: "Clarity drives conversion", body: "One focal point and one message beat crowded layouts, in feeds and in stores.", seen: "Lux · American Greetings" },
  { title: "Context decides performance", body: "The same creative performs differently by platform, device, store zone and time of day.", seen: "Bose · Spinneys" },
  { title: "Fix it before launch", body: "Catching weak visuals before deployment cuts wasted spend from the first campaign cycle.", seen: "All four" },
]

export function Pattern() {
  return (
    <section className="border-t border-border bg-zinc-50 py-24 md:py-32">
      <div className={cn(wrap, "flex flex-col gap-14")}>
        <div className="flex max-w-[720px] flex-col gap-[22px]">
          <Eyebrow>The pattern</Eyebrow>
          <SectionTitle>What all four had in common.</SectionTitle>
        </div>
        <div className="flex flex-wrap gap-10">
          {patterns.map((p, i) => (
            <div key={p.title} className="flex flex-[1_1_300px] flex-col gap-3 border-t-2 border-foreground pt-[22px]">
              <span className={label}>0{i + 1}</span>
              <span className="text-2xl leading-[30px] font-[650] tracking-[-0.02em]">{p.title}</span>
              <span className="text-[15px] leading-[23px] text-muted-foreground">{p.body}</span>
              <span className="mono-label text-[11px] text-text-tertiary">Seen in: {p.seen}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function CaseCta({ source }: { source: string }) {
  return (
    <section className="bg-zinc-900 py-32 md:py-36">
      <div className={cn(wrap, "flex flex-col items-center gap-7 text-center")}>
        <span className="mono-eyebrow text-zinc-400">Your ads, next</span>
        <h2 className="m-0 max-w-[900px] text-display-m text-white md:text-display-l">See what we&apos;d change in your ads.</h2>
        <p className="m-0 max-w-[560px] text-lead text-zinc-400">
          Join the waitlist for the extension, or book a demo and we&apos;ll walk through one of your creatives.
        </p>
        <WaitlistForm source={source} dark center />
      </div>
    </section>
  )
}

/* ───────────── Detail ───────────── */

export function CaseHero({ study }: { study: CaseStudy }) {
  return (
    <section className="pt-24 pb-16 md:pt-[120px] md:pb-20">
      <div className={cn(wrap, "flex flex-col gap-7")}>
        <nav aria-label="Breadcrumb" className="mono-label flex items-center gap-2.5">
          <Link href="/case-studies" className="text-text-tertiary hover:text-foreground">Case studies</Link>
          <span className="text-zinc-400">/</span>
          <span className="text-foreground">{study.brand}</span>
        </nav>
        <h1 className="m-0 max-w-[1040px] text-display-s text-foreground md:text-display-l">
          {study.hero.title} {study.hero.highlightWord}.
        </h1>
        <p className="m-0 max-w-[760px] text-lead text-muted-foreground">{study.hero.subtitle}</p>
      </div>
    </section>
  )
}

export function Results({ study }: { study: CaseStudy }) {
  return (
    <section className="border-y border-border bg-zinc-50">
      <div className={cn(wrap, "flex flex-col gap-1 py-6")}>
        <Eyebrow className="pt-2">Results</Eyebrow>
        <div className="-ml-7 flex flex-wrap">
          {study.results.metrics.map((m) => (
            <div key={m.label} className="flex flex-[1_1_260px] flex-col gap-2.5 border-l border-border px-7 py-8">
              <span className="text-[56px] leading-[56px] font-bold tracking-[-0.045em] tabular-nums md:text-[72px] md:leading-[72px]">{m.value}</span>
              <span className="max-w-[240px] text-base leading-[22px] text-muted-foreground">{m.label}</span>
            </div>
          ))}
        </div>
        <p className="m-0 py-2 text-[15px] leading-[22px] text-muted-foreground">{study.results.summary}</p>
      </div>
    </section>
  )
}

export function Problem({ study }: { study: CaseStudy }) {
  return (
    <section className="py-24 md:py-32">
      <div className={cn(wrap, "flex flex-wrap gap-16")}>
        <div className="flex max-w-[520px] flex-[1_1_400px] flex-col gap-[22px]">
          <Eyebrow>01 / The problem</Eyebrow>
          <SectionTitle>{study.problem.headline}</SectionTitle>
          <p className="m-0 text-lead text-muted-foreground">{study.problem.intro}</p>
        </div>
        <div className="flex flex-[1_1_480px] flex-col gap-7">
          <ol className="m-0 list-none p-0">
            {study.problem.issues.map((issue, i) => (
              <li key={issue} className="grid grid-cols-[40px_minmax(0,1fr)] gap-3 border-t border-border py-[18px]">
                <span className="mono-label leading-6 text-text-tertiary">0{i + 1}</span>
                <span className="text-lg leading-6 font-medium">{issue}</span>
              </li>
            ))}
          </ol>
          <div className="flex flex-col gap-1.5 rounded-xl bg-bad-bg px-6 py-[22px]">
            <span className="mono-label text-[11px] text-bad-ink">The cost</span>
            <span className="text-lg leading-[26px] font-medium text-bad-ink">{study.problem.result}</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Approach({ study }: { study: CaseStudy }) {
  return (
    <section className="border-y border-border bg-zinc-50 py-24 md:py-32">
      <div className={cn(wrap, "flex flex-col gap-12")}>
        <div className="flex max-w-[720px] flex-col gap-[22px]">
          <Eyebrow>02 / The approach</Eyebrow>
          <SectionTitle>{study.approach.headline}</SectionTitle>
        </div>
        <div className="flex flex-wrap gap-4">
          {study.approach.steps.map((s, i) => (
            <div key={s.title} className="flex flex-[1_1_240px] flex-col gap-3 rounded-xl border border-border bg-background p-6">
              <span className={label}>Step 0{i + 1}</span>
              <span className="text-xl leading-[26px] font-semibold tracking-[-0.015em]">{s.title}</span>
              <span className="text-[15px] leading-[22px] text-muted-foreground">{s.description}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function WhatChanged({ study }: { study: CaseStudy }) {
  return (
    <section className="py-24 md:py-32">
      <div className={cn(wrap, "flex flex-col gap-12")}>
        <div className="flex max-w-[720px] flex-col gap-[22px]">
          <Eyebrow>03 / What changed</Eyebrow>
          <SectionTitle>Before and after.</SectionTitle>
        </div>
        <div className="flex flex-wrap gap-6">
          <div className="flex flex-[1_1_420px] flex-col gap-3 rounded-2xl bg-zinc-100 p-6 md:p-8">
            <span className={label}>Before</span>
            <ul className="m-0 list-none p-0">
              {study.whatChanged.before.map((x) => (
                <li key={x} className="border-t border-zinc-300 py-3.5 text-base leading-6 text-muted-foreground">{x}</li>
              ))}
            </ul>
          </div>
          <div className="flex flex-[1_1_420px] flex-col gap-3 rounded-2xl border-2 border-foreground bg-background p-6 md:p-8">
            <span className="mono-label text-foreground">After</span>
            <ul className="m-0 list-none p-0">
              {study.whatChanged.after.map((x) => (
                <li key={x} className="border-t border-border py-3.5 text-base leading-6 text-foreground">{x}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="m-0 text-lead text-muted-foreground">{study.whatChanged.summary}</p>
      </div>
    </section>
  )
}

export function Insights({ study }: { study: CaseStudy }) {
  return (
    <section className="pb-24 md:pb-32">
      <div className={cn(wrap, "flex flex-col gap-10")}>
        <div className="flex max-w-[720px] flex-col gap-[22px]">
          <Eyebrow>04 / Key insights</Eyebrow>
          <SectionTitle>What to take from it.</SectionTitle>
        </div>
        <div className="flex flex-wrap gap-x-12">
          {study.insights.map((x, i) => (
            <div key={x.title} className="grid flex-[1_1_420px] grid-cols-[40px_minmax(0,1fr)] gap-3 border-t border-border py-6">
              <span className="mono-label leading-7 text-text-tertiary">0{i + 1}</span>
              <div className="flex flex-col gap-1.5">
                <span className="text-[22px] leading-7 font-semibold tracking-[-0.02em]">{x.title}</span>
                <span className="text-base leading-6 text-muted-foreground">{x.description}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function NextCase({ next }: { next: CaseStudy }) {
  const { value, unit } = splitMetric(next.listingMetric)
  return (
    <section className="pb-24 md:pb-32">
      <div className={cn(wrap, "flex flex-wrap items-stretch gap-6")}>
        <Link
          href={`/case-studies/${next.slug}`}
          className="flex flex-[999_1_520px] flex-wrap items-end justify-between gap-6 rounded-2xl bg-zinc-900 p-6 text-white transition-colors duration-[120ms] ease-optml hover:bg-zinc-800 md:p-8"
        >
          <div className="flex flex-col gap-3">
            <span className="mono-label text-zinc-400">Next case study · {next.brand}</span>
            <span className="text-[28px] leading-[34px] font-[650] tracking-[-0.025em]">{shortTitle(next)}</span>
            <span className="max-w-[460px] text-[15px] leading-[22px] text-zinc-300">{next.listingDescription}</span>
          </div>
          <div className="flex items-baseline gap-2.5">
            <span className="text-[56px] leading-[56px] font-bold tracking-[-0.045em] tabular-nums md:text-[72px] md:leading-[72px]">{value}</span>
            <span className="text-xl font-medium">{unit}</span>
          </div>
        </Link>
        <Link
          href="/case-studies"
          className="flex flex-[1_1_240px] flex-col justify-end gap-2 rounded-2xl border border-border p-6 text-foreground hover:border-zinc-400 md:p-8"
        >
          <span className={label}>All four</span>
          <span className="text-[22px] leading-7 font-semibold underline underline-offset-4">All case studies</span>
        </Link>
      </div>
    </section>
  )
}
