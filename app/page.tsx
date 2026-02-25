import BuiltForOperators from "@/components/sections/built-for-operators";
import CaseStudyPreview from "@/components/sections/case-study-preview";
import ContextIntelligence from "@/components/sections/context-intelligence";
import FinalClose from "@/components/sections/final-close";
import Hero from "@/components/sections/hero";
import HowItWorks from "@/components/sections/how-it-works";
import PricingPreview from "@/components/sections/pricing-preview";
import Problem from "@/components/sections/problem";
import WhatYouGet from "@/components/sections/what-you-get";


export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <Hero />
        <HowItWorks />
        <Problem />
        <ContextIntelligence />
        <WhatYouGet />
        <BuiltForOperators />
        <CaseStudyPreview />
        <PricingPreview />
        <FinalClose />
      </main>
    </div>
  )
}
