'use client'

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Check, Download } from "lucide-react";

const plans = [
    {
        name: "Free",
        price: "$0",
        period: "",
        credits: "3 credits",
        description: "",
        features: ["Full creative analysis", "Heatmaps", "Context testing", "AI chat"],
        cta: "Start Free",
        highlight: false,
    },
    {
        name: "Starter",
        price: "$5",
        period: "/month",
        credits: "10 credits",
        description: "",
        features: ["Everything in Free plan", "Perfect for light testing"],
        cta: "Get Started",
        highlight: false,
    },
    {
        name: "Standard",
        price: "$15",
        period: "/month",
        credits: "30 credits",
        description: "",
        features: ["Everything in Free plan", "Best value for regular testing"],
        cta: "Get Started",
        highlight: true,
    },
    {
        name: "Growth",
        price: "$30",
        period: "/month",
        credits: "50 credits",
        description: "",
        features: ["Everything in Free plan", "Best for frequent testing"],
        cta: "Get Started",
        highlight: false,
    },
    {
        name: "Agency",
        price: "Custom",
        period: "",
        credits: "Unlimited",
        description: "High-volume usage or team access.",
        features: ["Everything in Free plan"],
        cta: "Contact",
        highlight: false,
    },
];

const faqs = [
    { q: "What counts as a credit?", a: "1 credit = 1 full creative analysis including scoring, heatmap, context testing, and conversational AI chat." },
    { q: "Can I re-test the same creative?", a: "Yes. Each new analysis uses 1 credit." },
    { q: "What happens if I run out of credits?", a: "You can purchase more credits or upgrade your plan at any time." },
    { q: "Do unused credits roll over?", a: "Credits reset monthly and do not roll over." },
];

const Pricing = () => {
    return (
        <div className="min-h-screen bg-background">
            <div className="pt-24 pb-20">
                <div className="container mx-auto px-4 md:px-6">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
                        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                            Simple pricing. <span className="text-gradient">No complexity.</span>
                        </h1>
                        <p className="text-lg text-muted-foreground">
                            All plans include full analysis. Only the number of credits changes.
                        </p>
                    </motion.div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 max-w-6xl mx-auto mb-16">
                        {plans.map((plan, i) => (
                            <motion.div
                                key={plan.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08 }}
                                className={`rounded-lg border p-6 flex flex-col ${plan.highlight ? "border-primary bg-primary/5 glow-border" : "border-border bg-card"}`}
                            >
                                <h3 className="font-semibold text-foreground mb-1">{plan.name}</h3>
                                <div className="flex items-baseline gap-1 mb-1">
                                    <span className="text-3xl font-bold text-foreground">{plan.price}</span>
                                    {plan.period && <span className="text-sm text-muted-foreground">{plan.period}</span>}
                                </div>
                                <p className="text-sm text-muted-foreground mb-4">{plan.credits}</p>
                                {plan.description && (
                                    <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>
                                )}
                                <div className="flex-grow">
                                    {plan.features.length > 0 && (
                                        <ul className="space-y-2 mb-6">
                                            {plan.features.map((f) => (
                                                <li key={f} className="text-sm text-secondary-foreground flex items-center gap-2">
                                                    <Check size={14} className="text-primary shrink-0" />
                                                    {f}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                                <Button variant={plan.highlight ? "hero" : "hero-secondary"} size="sm" className="w-full mt-auto">
                                    {plan.cta}
                                </Button>
                            </motion.div>
                        ))}
                    </div>

                    {/* FAQ */}
                    <div className="max-w-2xl mx-auto">
                        <h2 className="text-2xl font-bold text-foreground mb-8 text-center">FAQ</h2>
                        <div className="space-y-4">
                            {faqs.map((faq, i) => (
                                <div key={i} className="rounded-lg border border-border bg-card p-5">
                                    <h3 className="font-semibold text-foreground mb-1 text-sm">{faq.q}</h3>
                                    <p className="text-sm text-muted-foreground">{faq.a}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="text-center mt-16 space-y-3">
                        <p className="text-muted-foreground">Start free. See results in minutes.</p>
                        {/* <Button variant="hero" size="lg" asChild>
                            <a href="#install"><Download size={18} /> Install Chrome Extension — Free</a>
                        </Button> */}
                        <Button variant="hero" size="lg" className="text-base px-10 py-6" disabled>
                            <Download size={18} />
                            Install Chrome Extension — Coming Soon
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Pricing;
