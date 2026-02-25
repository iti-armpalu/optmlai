'use client'

import { motion } from "framer-motion";
import Image from "next/image";

const ContextIntelligence = () => {
    return (
        <section className="section-padding border-t border-border/50">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Left */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-6xl font-bold text-foreground mb-4 leading-tight">
                            Not every creative works{" "}
                            <span className="text-gradient">everywhere.</span>
                            <br />
                            <span className="text-muted-foreground text-2xl md:text-3xl font-semibold">Now you can see where it will.</span>
                        </h2>
                        <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                            Test your creative across real marketing contexts and click any element to see exactly what helps or hurts performance.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                    >
                        <div className="relative w-full aspect-square rounded-xl border-2 border-primary/30 bg-card shadow-lg shadow-primary/5">
                            <Image
                                src="/context-screenshot-1.png"
                                alt="Context screenshot"
                                fill
                                sizes="(max-width: 768px) 100vw, 400px"
                                className="object-cover object-top rounded-xl"
                                loading="lazy"
                            />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default ContextIntelligence;
