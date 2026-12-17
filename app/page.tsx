import { ContextTesting, FinalCta, Hero, HowItWorks, Pricing, Problem, ProofBar, Questions, WhatYouGet, WhoItsFor } from "@/components/home/sections"

export default function HomePage() {
  return (
    <main className="flex-1">
      <Hero />
      <ProofBar />
      <Problem />
      <HowItWorks />
      <ContextTesting />
      <WhatYouGet />
      <WhoItsFor />
      <Pricing />
      <Questions />
      <FinalCta />
    </main>
  )
}
