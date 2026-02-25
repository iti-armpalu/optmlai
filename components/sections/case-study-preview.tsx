'use client'

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { caseStudies } from "@/app/case-studies/_data";
import Link from "next/link";




const CaseStudyPreview = () => {
    return (
        <section className="section-padding border-t border-border/50">
            <div className="container mx-auto px-4 md:px-6">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-4xl font-bold text-foreground text-center mb-16"
                >
                    Proven creative <span className="text-gradient">improvements.</span>
                </motion.h2>

                <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    {caseStudies.map((c, i) => (
                        <motion.div
                            key={c.slug}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="rounded-lg border border-border bg-card p-6"
                        >
                            <div className="text-3xl font-bold text-primary mb-3">{c.listingMetric}</div>
                            <p className="text-sm text-muted-foreground mb-4">{c.listingDescription}</p>
                            <Button variant="ghost" size="sm" className="text-primary hover:text-primary p-0 h-auto" asChild>
                                <Link href={`/case-studies/${c.slug}`}>
                                    View Case Study <ArrowRight size={14} />
                                </Link>
                            </Button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CaseStudyPreview;
