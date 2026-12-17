import type { Metadata } from "next"
import { caseStudies } from "./_data"
import { CaseCta, CasesGrid, CasesHero, Pattern } from "@/components/case-studies/sections"

export const metadata: Metadata = {
  title: "Case studies | optml.ai",
  description: "How Bose, Lux, Spinneys and American Greetings fixed their creative and measured the difference.",
}

export default function CaseStudiesPage() {
  return (
    <main className="flex-1">
      <CasesHero />
      <CasesGrid studies={caseStudies} />
      <Pattern />
      <CaseCta source="case-studies" />
    </main>
  )
}
