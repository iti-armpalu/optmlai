import { cn } from "@/lib/utils"
import { Eyebrow, PrimaryButton, SecondaryButton, SectionTitle, wrap } from "@/components/home/ui"
import { WaitlistForm } from "@/components/home/waitlist-form"
import { ReportPreview } from "@/components/product/report-preview"
import { PLANS, type Plan } from "./plans"

const label = "mono-label text-text-tertiary"

export function PricingHero() {
  return (
    <section id="waitlist" className="scroll-mt-24 pt-28 pb-14 md:pt-[136px]">
      <div className={cn(wrap, "flex flex-wrap items-end justify-between gap-x-14 gap-y-10")}>
        <div className="flex max-w-[700px] flex-[1_1_520px] flex-col gap-[22px]">
          <Eyebrow>Pricing</Eyebrow>
          <h1 className="m-0 text-display-m text-foreground md:text-display-l">Simple pricing. Free to start.</h1>
          <p className="m-0 max-w-[560px] text-lead text-muted-foreground">
            Every plan gets the full analysis. Only the number of credits changes.
          </p>
        </div>
        <div className="flex-[0_1_460px]">
          <WaitlistForm source="pricing-hero" />
        </div>
      </div>
    </section>
  )
}

function PlanCard({ plan }: { plan: Plan }) {
  const Button = plan.popular ? PrimaryButton : SecondaryButton
  return (
    <div
      className={cn(
        "flex flex-[1_1_200px] flex-col gap-3.5 rounded-2xl bg-background p-6",
        plan.popular ? "border-2 border-foreground shadow-float" : "border border-border",
      )}
    >
      {plan.popular ? (
        <span className="mono-label self-start rounded-[4px] bg-foreground px-2 py-0.5 text-background">Most popular</span>
      ) : (
        <span className="h-5" aria-hidden="true" />
      )}
      <span className="text-[17px] font-semibold">{plan.name}</span>
      <div className="flex items-baseline gap-1">
        <span className="text-[44px] leading-[46px] font-[650] tracking-[-0.035em] tabular-nums">{plan.price}</span>
        <span className="text-sm text-text-tertiary">{plan.per}</span>
      </div>
      <span className="mono-label text-foreground">{plan.credits}</span>
      <span className="min-h-10 text-sm leading-5 text-muted-foreground">{plan.who}</span>
      <Button href={plan.cta.href} className="mt-auto w-full">{plan.cta.label}</Button>
    </div>
  )
}

export function Plans() {
  return (
    <section className="pb-14">
      <div className={cn(wrap, "flex flex-col gap-5")}>
        <div className="flex flex-wrap items-stretch gap-4">
          {PLANS.map((p) => (
            <PlanCard key={p.name} plan={p} />
          ))}
        </div>
        <span className={label}>Launch prices in USD · 1 credit = 1 full analysis</span>
      </div>
    </section>
  )
}

const included = [
  ["Two ratings", "Visual impact and cognitive impact, each rated High, Medium or Low."],
  ["Creative fixes", "Every issue ranked by severity and pinned on your ad."],
  ["Heatmap", "Where attention lands, and what gets missed."],
  ["Context testing", "Run it, fix first or wrong context, across 10 placements in social, e-commerce and retail."],
  ["Ask Optml", "Ask why a rating is low and what to change."],
]

export function WhatACreditBuys() {
  return (
    <section className="border-y border-border bg-zinc-50 py-24 md:py-32">
      <div className={cn(wrap, "flex flex-wrap items-center gap-14")}>
        <div className="flex max-w-[480px] flex-[1_1_380px] flex-col gap-[22px]">
          <Eyebrow>What a credit buys</Eyebrow>
          <SectionTitle>One credit, one full report.</SectionTitle>
          <p className="m-0 text-lead text-muted-foreground">No feature tiers. Free and Growth get exactly the same analysis.</p>
          <div>
            {included.map(([t, d], i) => (
              <div key={t} className="grid grid-cols-[40px_minmax(0,1fr)] gap-3 border-t border-border py-[18px]">
                <span className="mono-label leading-[26px] text-text-tertiary">0{i + 1}</span>
                <div className="flex flex-col gap-1">
                  <span className="text-[19px] leading-[26px] font-semibold tracking-[-0.015em]">{t}</span>
                  <span className="text-[15px] leading-[22px] text-muted-foreground">{d}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex min-w-0 flex-[999_1_520px] justify-end">
          <ReportPreview interactive={false} />
        </div>
      </div>
    </section>
  )
}

const fits = [
  ["A few ads a month", "Starter", "10 credits · $5"],
  ["A new campaign every week", "Standard", "30 credits · $15"],
  ["Always-on testing across channels", "Growth", "50 credits · $30"],
  ["An agency or in-house team", "Agency", "Unlimited · custom"],
]

export function WhichPlan() {
  return (
    <section className="py-24 md:py-32">
      <div className={cn(wrap, "flex flex-col gap-10")}>
        <div className="flex max-w-[720px] flex-col gap-[22px]">
          <Eyebrow>Which plan fits</Eyebrow>
          <SectionTitle>Pick by how often you launch.</SectionTitle>
        </div>
        <div>
          {fits.map(([need, plan, detail]) => (
            <div key={plan} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-border py-[22px]">
              <span className="flex-[1_1_320px] text-[22px] leading-7 font-medium tracking-[-0.015em]">{need}</span>
              <span className="flex-[0_0_160px] text-[22px] leading-7 font-[650] tracking-[-0.02em]">{plan}</span>
              <span className="mono-label flex-[0_0_200px] text-text-tertiary">{detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const faq = [
  ["What counts as a credit?", "1 credit is 1 full creative analysis: both ratings, ranked fixes, heatmap, context testing and AI chat."],
  ["Can I re-test the same creative?", "Yes. Each new analysis uses 1 credit."],
  ["What happens if I run out of credits?", "You can buy more credits or upgrade your plan at any time."],
  ["Do unused credits roll over?", "Credits reset monthly and do not roll over."],
  ["When can I start?", "Optml is launching soon. Join the waitlist and you get 3 free credits when we do."],
  ["Do you offer team or agency plans?", "Yes. Agency covers high volume and team access. Book a demo and we'll set it up with you."],
]

export function PricingQuestions() {
  return (
    <section className="pb-24 md:pb-32">
      <div className={cn(wrap, "flex flex-col gap-8")}>
        <Eyebrow>Questions</Eyebrow>
        <dl className="m-0">
          {faq.map(([q, a]) => (
            <div key={q} className="flex flex-wrap gap-x-8 gap-y-2 border-t border-border py-6">
              <dt className="flex-[2_1_280px] text-lg leading-[26px] font-semibold tracking-[-0.01em]">{q}</dt>
              <dd className="m-0 flex-[3_1_360px] text-base leading-6 text-muted-foreground">{a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export function PricingCta() {
  return (
    <section className="bg-zinc-900 py-32 md:py-36">
      <div className={cn(wrap, "flex flex-col items-center gap-7 text-center")}>
        <span className="mono-eyebrow text-zinc-400">Your ads, next</span>
        <h2 className="m-0 max-w-[900px] text-display-m text-white md:text-display-l">Start free when we launch.</h2>
        <p className="m-0 max-w-[560px] text-lead text-zinc-400">
          Join the waitlist and your first 3 credits are free. Need a team plan? Book a demo.
        </p>
        <WaitlistForm source="pricing-final" dark center />
      </div>
    </section>
  )
}
