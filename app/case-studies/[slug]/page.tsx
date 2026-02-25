'use client'

import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft, Lightbulb, AlertTriangle, CheckCircle2, Target, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useParams } from "next/navigation";
import { caseStudies, getCaseStudyBySlug } from "../_data";
import Link from "next/link";


const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const CaseStudyDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const study = getCaseStudyBySlug(slug || "");

  if (!study) {
    return (
      <div className="min-h-screen bg-background">
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">Case study not found</h1>
            <Button asChild>
              <Link href="/case-studies">
                <ArrowLeft size={16} /> Back to Case Studies
              </Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const otherStudies = caseStudies.filter((cs) => cs.slug !== study.slug);

  return (
    <div className="min-h-screen bg-background">

      {/* 1. HERO */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-20">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <motion.div {...fadeUp}>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft size={14} /> All Case Studies
            </Link>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-[1.1] text-foreground mb-6">
              {study.hero.title}{" "}
              <span className="text-gradient">{study.hero.highlightWord}</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl leading-relaxed">
              {study.hero.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. RESULTS — visually dominant */}
      <section className="py-16 md:py-20 border-t border-border/50">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <motion.div {...fadeUp}>
            <h2 className="text-xs font-semibold text-primary uppercase tracking-widest mb-10">
              Results
            </h2>
            <div className="grid sm:grid-cols-3 gap-6 mb-8">
              {study.results.metrics.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="rounded-lg border border-primary/20 bg-primary/[0.03] p-6 text-center"
                >
                  <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{m.value}</div>
                  <div className="text-sm text-muted-foreground">{m.label}</div>
                </motion.div>
              ))}
            </div>
            <p className="text-muted-foreground text-sm">{study.results.summary}</p>
          </motion.div>
        </div>
      </section>

      {/* 3. THE PROBLEM */}
      <section className="py-16 md:py-20 border-t border-border/50">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <motion.div {...fadeUp}>
            <div className="flex items-center gap-2 mb-6">
              <AlertTriangle size={16} className="text-destructive" />
              <h2 className="text-xs font-semibold text-destructive uppercase tracking-widest">
                The Problem
              </h2>
            </div>
            <p className="text-foreground text-lg mb-6 leading-relaxed">
              {study.problem.intro}
            </p>
            <ul className="space-y-3 mb-6">
              {study.problem.issues.map((issue, i) => (
                <li key={i} className="flex items-start gap-3 text-muted-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-destructive mt-2 shrink-0" />
                  {issue}
                </li>
              ))}
            </ul>
            <div className="rounded-md border border-destructive/20 bg-destructive/[0.03] p-4">
              <p className="text-sm text-foreground font-medium">{study.problem.result}</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. THE APPROACH */}
      <section className="py-16 md:py-20 border-t border-border/50">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <motion.div {...fadeUp}>
            <div className="flex items-center gap-2 mb-10">
              <h2 className="text-xs font-semibold text-primary uppercase tracking-widest">
                The Approach
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {study.approach.steps.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="relative"
                >
                  <div className="text-3xl font-bold text-primary/15 mb-2">{i + 1}</div>
                  <h3 className="text-sm font-semibold text-foreground mb-1.5">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. WHAT CHANGED */}
      <section className="py-16 md:py-20 border-t border-border/50">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <motion.div {...fadeUp}>
            <div className="flex items-center gap-2 mb-10">
              <h2 className="text-xs font-semibold text-primary uppercase tracking-widest">
                What Changed
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {/* Before */}
              <div className="rounded-lg border border-border bg-card p-6">
                <h3 className="text-xs font-semibold text-destructive uppercase tracking-wider mb-4">
                  Before
                </h3>
                <ul className="space-y-3">
                  {study.whatChanged.before.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-destructive mt-1.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              {/* After */}
              <div className="rounded-lg border border-primary/20 bg-primary/[0.02] p-6">
                <h3 className="text-xs font-semibold text-primary uppercase tracking-wider mb-4">
                  After
                </h3>
                <ul className="space-y-3">
                  {study.whatChanged.after.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <CheckCircle2 size={14} className="text-primary mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mt-6">{study.whatChanged.summary}</p>
          </motion.div>
        </div>
      </section>

      {/* 6. KEY INSIGHTS */}
      <section className="py-16 md:py-20 border-t border-border/50">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <motion.div {...fadeUp}>
            <div className="flex items-center gap-2 mb-10">
              <h2 className="text-xs font-semibold text-primary uppercase tracking-widest">
                Key Insights
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {study.insights.map((insight, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="rounded-lg border border-border bg-card p-5"
                >
                  <h3 className="text-sm font-semibold text-foreground mb-1.5">{insight.title}</h3>
                  <p className="text-sm text-muted-foreground">{insight.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 7. CTA */}
      <section className="py-20 md:py-28 border-t border-border/50">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl text-center">
          <motion.div {...fadeUp}>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              See how optml predicts creative performance{" "}
              <span className="text-gradient">before launch</span>
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              optml analyzes visual attention, context fit, and cognitive clarity to show what to fix before you spend budget.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg" className="text-base px-8 py-6" asChild>
                <a href="#install">Try optml free</a>
              </Button>
              {otherStudies.length > 0 && (
                <Button variant="hero-secondary" size="lg" className="text-base px-8 py-6" asChild>
                  <Link href={`/case-studies/${otherStudies[0].slug}`}>
                    View another case study <ArrowRight size={16} />
                  </Link>
                </Button>
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default CaseStudyDetail;
