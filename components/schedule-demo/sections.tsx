import Link from "next/link"
import { cn } from "@/lib/utils"
import { Eyebrow, SectionTitle, wrap } from "@/components/home/ui"
import { WaitlistForm } from "@/components/home/waitlist-form"

/** Google Calendar appointment schedule: "Optml demo", 30 min, Google Meet. */
const BOOKING_URL =
  "https://calendar.google.com/calendar/appointments/schedules/AcZssZ0ZijaO2e3RG5DhWTJB_CKbEr_3-Bm-hsfNs_C-i94WXsJHvNAFXD3_NdOaYr-LFg-Snuo-iiZi?gv=true"

const label = "mono-label text-text-tertiary"

const agenda = [
  ["00:00", "Your ad, analyzed live", "Bring one creative. We run it through Optml while you watch."],
  ["10:00", "What to fix, and why", "Ratings, fixes, heatmap and context verdicts, explained for your channels."],
  ["20:00", "Your questions", "Workflow, team setup, plans and pricing."],
]

export function BookDemo() {
  return (
    <section className="pt-28 pb-24 md:pt-[136px] md:pb-28">
      <div className={cn(wrap, "flex flex-col gap-12")}>
        <div className="flex max-w-[760px] flex-col gap-[22px]">
          <Eyebrow>Book a demo</Eyebrow>
          <h1 className="m-0 text-display-m text-foreground md:text-display-l">See Optml on your own ads.</h1>
          <p className="m-0 text-lead text-muted-foreground">
            A 30 minute call with the team. We analyze one of your creatives live and show you what to fix before you spend.
          </p>
        </div>
        <div className="flex flex-wrap items-start gap-12">
          <div className="max-w-[380px] flex-[1_1_300px]">
            <span className={label}>What happens in 30 minutes</span>
            <div className="mt-3.5">
              {agenda.map(([t, h, d]) => (
                <div key={t} className="grid grid-cols-[64px_minmax(0,1fr)] gap-3.5 border-t border-border py-[18px]">
                  <span className="mono-data leading-[26px] text-foreground tabular-nums">{t}</span>
                  <div className="flex flex-col gap-1">
                    <span className="text-[19px] leading-[26px] font-semibold tracking-[-0.015em]">{h}</span>
                    <span className="text-[15px] leading-[22px] text-muted-foreground">{d}</span>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-5 mb-0 text-sm leading-5 text-text-tertiary">
              You&apos;ll get a calendar invite with the Meet link as soon as you book.
            </p>
          </div>
          <div className="min-w-0 flex-[999_1_560px] overflow-hidden rounded-2xl border border-border bg-background shadow-float">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 border-b border-border px-7 pt-6 pb-4">
              <h2 className="m-0 text-[22px] leading-7 font-[650] tracking-[-0.02em]">Pick a time</h2>
              <span className={label}>30 min · Google Meet</span>
            </div>
            {/* Google always prints the owner's name, title, duration and Meet line at the top of the
                widget. Our header above already says this, so on wide screens we crop that block off by
                shifting the iframe up. If Google changes its layout, adjust lg:-mt-[190px] and lg:h-[830px] together (height = 640 + crop). */}
            <div className="overflow-hidden">
              <iframe
                src={BOOKING_URL}
                title="Book a 30 minute Optml demo"
                className="block h-[640px] w-full border-0 lg:-mt-[190px] lg:h-[830px]"
              />
            </div>
            <p className="m-0 border-t border-border px-7 py-3 text-sm text-text-tertiary">
              Calendar not loading?{" "}
              <a href={BOOKING_URL.replace("?gv=true", "")} target="_blank" rel="noopener noreferrer" className="font-semibold text-foreground underline underline-offset-4">
                Open the booking page
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

const proof = [
  ["+24%", "ROAS", "Bose", "/case-studies/bose-roas-optimization"],
  ["+86%", "sales", "Lux", "/case-studies/lux-sales-optimization"],
  ["4.5×", "engagement", "Spinneys", "/case-studies/spinneys-in-store-engagement"],
  ["3×", "ROAS", "American Greetings", "/case-studies/american-greetings-holiday-roas"],
]

export function DemoProof() {
  return (
    <section className="border-y border-border bg-zinc-50 py-24">
      <div className={cn(wrap, "flex flex-col gap-10")}>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <div className="flex max-w-[640px] flex-col gap-[22px]">
            <Eyebrow>Results from teams like yours</Eyebrow>
            <SectionTitle>What a fix is worth.</SectionTitle>
          </div>
          <Link href="/case-studies" className="text-[15px] font-semibold text-foreground underline underline-offset-4">
            Read the case studies
          </Link>
        </div>
        <div className="flex flex-wrap gap-8">
          {proof.map(([v, u, b, href]) => (
            <Link key={b} href={href} className="flex flex-[1_1_220px] flex-col gap-1.5 border-t-2 border-foreground pt-6 text-foreground hover:text-muted-foreground">
              <div className="flex items-baseline gap-2">
                <span className="text-[44px] leading-[46px] font-bold tracking-[-0.04em] tabular-nums">{v}</span>
                <span className="text-[17px] font-medium">{u}</span>
              </div>
              <span className={label}>{b}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export function NotReady() {
  return (
    <section id="waitlist" className="scroll-mt-24 py-24">
      <div className={cn(wrap, "flex flex-wrap items-center justify-between gap-x-14 gap-y-8")}>
        <div className="flex max-w-[560px] flex-col gap-3.5">
          <h2 className="m-0 text-[40px] leading-[44px] font-[650] tracking-[-0.03em]">Not ready for a call?</h2>
          <p className="m-0 text-lead text-muted-foreground">Join the waitlist and try it yourself with 3 free credits when we launch.</p>
        </div>
        <div className="flex-[0_1_460px]">
          <WaitlistForm source="schedule-demo" demoLink={false} />
        </div>
      </div>
    </section>
  )
}
