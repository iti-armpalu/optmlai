import { Eyebrow, PrimaryButton, SecondaryButton, wrap } from "@/components/home/ui"
import { cn } from "@/lib/utils"

export default function NotFound() {
  return (
    <main className="flex-1">
      <section className="pt-32 pb-32 md:pt-[176px]">
        <div className={cn(wrap, "flex max-w-[760px] flex-col gap-6")}>
          <Eyebrow>404</Eyebrow>
          <h1 className="m-0 text-display-m text-foreground md:text-display-l">This page doesn&apos;t exist.</h1>
          <p className="m-0 text-lead text-muted-foreground">The link may be old, or the page has moved.</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <PrimaryButton href="/">Back to home</PrimaryButton>
            <SecondaryButton href="/case-studies">See the case studies</SecondaryButton>
          </div>
        </div>
      </section>
    </main>
  )
}
