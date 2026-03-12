'use client'

import { motion } from "framer-motion";
import { Camera, BarChart3, RefreshCw } from "lucide-react";
import Image from "next/image";

const steps = [
    {
        icon: Camera,
        imageUrl: "/capture-screenshot.png",
        title: "Capture",
        description: "Screenshot tool or upload any creative.",
    },
    {
        icon: BarChart3,
        imageUrl: "/analyze-screenshot.png",
        title: "Analyze",
        description: "Full scoring + context testing in minutes.",
    },
    {
        icon: RefreshCw,
        imageUrl: "/optimize-screenshot.png",
        title: "Optimize",
        description: "Fix issues. Re-test. Improve.",
    },
];

const HowItWorks = () => {
    return (
        <section className="section-padding border-t border-border/50">
            <div className="container mx-auto px-4 md:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
                        From screenshot to decision in <span className="text-gradient">minutes, not days.</span>
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-2">
                        Upload or capture any creative.<br />
                        Get a full performance breakdown before you spend budget.
                    </p>
                    <p className="text-sm text-muted-foreground/60">Full analysis typically completes in ~3 minutes.</p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {steps.map((step, i) => (
                        <motion.div
                            key={step.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.15 }}
                            className="text-center group"
                        >
                            {/* GIF placeholder */}
                            <div className="w-full aspect-video rounded-lg bg-secondary border border-border flex items-center justify-center mx-auto mb-5 group-hover:border-primary/40 transition-colors overflow-hidden">
                                <Image
                                    src={step.imageUrl}
                                    alt={step.title}
                                    width={500}
                                    height={500}
                                    className="w-full h-full object-cover"
                                    loading="lazy"
                                />
                            </div>
                            <div className="text-sm font-medium text-primary mb-2">Step {i + 1}</div>
                            <h3 className="text-xl font-semibold text-foreground mb-2">{step.title}</h3>
                            <p className="text-muted-foreground text-sm">{step.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
