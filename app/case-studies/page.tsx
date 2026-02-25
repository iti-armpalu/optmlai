'use client'

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { caseStudies } from "./_data";

export default function Page() {
    return (
        <div className="min-h-screen bg-background">
            <div className="pt-24 pb-20">
                <div className="container mx-auto px-4 md:px-6">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto text-center mb-16">
                        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Case <span className="text-gradient">Studies</span></h1>
                        <p className="text-lg text-muted-foreground">Real results from real creative improvements.</p>
                    </motion.div>

                    <div className="max-w-3xl mx-auto space-y-6">
                        {caseStudies.map((c, i) => (
                            <motion.div
                                key={c.slug}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Link
                                    href={`/case-studies/${c.slug}`}
                                    className="block rounded-lg border border-border bg-card p-6 md:p-8 hover:border-primary/30 transition-colors group"
                                >
                                    <div className="flex items-center gap-4 mb-3">
                                        <span className="text-2xl font-bold text-primary">{c.listingMetric}</span>
                                        <span className="text-foreground font-semibold">{c.listingTitle}</span>
                                    </div>
                                    <p className="text-sm text-muted-foreground mb-4">{c.listingDescription}</p>
                                    <span className="inline-flex items-center gap-1.5 text-sm text-primary font-medium group-hover:gap-2.5 transition-all">
                                        Read Case Study <ArrowRight size={14} />
                                    </span>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
