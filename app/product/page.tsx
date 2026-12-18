import type { Metadata } from "next"
import { FinalCta } from "@/components/home/sections"
import { InsideTheReport, Iteration, ProductHero, Science, WhyContext, Workflow } from "@/components/product/sections"

export const metadata: Metadata = {
  title: "How Optml works | optml.ai",
  description: "Capture any creative, test it across real marketing contexts, and see what to fix before you spend.",
}

export default function ProductPage() {
  return (
    <main className="flex-1">
      <ProductHero />
      <Workflow />
      <InsideTheReport />
      <WhyContext />
      <Science />
      <Iteration />
      <FinalCta />
    </main>
  )
}
