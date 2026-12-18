import type { Metadata } from "next"
import { BookDemo, DemoProof, NotReady } from "@/components/schedule-demo/sections"

export const metadata: Metadata = {
  title: "Book a demo | optml.ai",
  description: "A 30 minute call with the Optml team. We analyze one of your creatives live and show you what to fix.",
}

export default function ScheduleDemoPage() {
  return (
    <main className="flex-1">
      <BookDemo />
      <DemoProof />
      <NotReady />
    </main>
  )
}
