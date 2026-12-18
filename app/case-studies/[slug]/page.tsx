import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { caseStudies, getCaseStudyBySlug } from "../_data"
import { Approach, CaseCta, CaseHero, Insights, NextCase, Problem, Results, WhatChanged } from "@/components/case-studies/sections"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = getCaseStudyBySlug((await params).slug)
  if (!study) return { title: "Case study not found | optml.ai" }
  return {
    title: `${study.brand}: ${study.listingMetric} | optml.ai case study`,
    description: study.hero.subtitle,
  }
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params
  const study = getCaseStudyBySlug(slug)
  if (!study) notFound()

  const i = caseStudies.findIndex((c) => c.slug === study.slug)
  const next = caseStudies[(i + 1) % caseStudies.length]

  return (
    <main className="flex-1">
      <CaseHero study={study} />
      <Results study={study} />
      <Problem study={study} />
      <Approach study={study} />
      <WhatChanged study={study} />
      <Insights study={study} />
      <NextCase next={next} />
      <CaseCta source={`case-study-${study.slug}`} />
    </main>
  )
}
