import type { Metadata } from "next"
import { Plans, PricingCta, PricingHero, PricingQuestions, WhatACreditBuys, WhichPlan } from "@/components/pricing/sections"

export const metadata: Metadata = {
  title: "Pricing | optml.ai",
  description: "Simple credit-based pricing. Every plan gets the full creative analysis. Start free with 3 credits.",
}

export default function PricingPage() {
  return (
    <main className="flex-1">
      <PricingHero />
      <Plans />
      <WhatACreditBuys />
      <WhichPlan />
      <PricingQuestions />
      <PricingCta />
    </main>
  )
}
