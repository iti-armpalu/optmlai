'use client'

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "$0",
    credits: "3 credits",
    cta: "Start Free",
    highlight: false,
  },
  {
    name: "Starter",
    price: "$5",
    period: "/month",
    credits: "10 credits",
    cta: "Get Started",
    highlight: false,
  },
  {
    name: "Standard",
    price: "$15",
    period: "/month",
    credits: "30 credits",
    cta: "Get Started",
    highlight: true,
  },
  {
    name: "Growth",
    price: "$30",
    period: "/month",
    credits: "50 credits",
    cta: "Get Started",
    highlight: false,
  },
  {
    name: "Agency",
    price: "Custom",
    credits: "Unlimited",
    cta: "Contact Us",
    highlight: false,
  },
];

const PricingPreview = () => {
  return (
    <section className="section-padding border-t border-border/50" id="pricing">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Simple pricing. <span className="text-gradient">No complexity.</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 max-w-6xl mx-auto mb-10">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`rounded-lg border p-6 ${plan.highlight
                  ? "border-primary bg-primary/5 glow-border"
                  : "border-border bg-card"
                }`}
            >
              <h3 className="font-semibold text-foreground mb-1">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-2xl font-bold text-foreground">{plan.price}</span>
                {plan.period && <span className="text-sm text-muted-foreground">{plan.period}</span>}
              </div>
              <p className="text-sm text-muted-foreground mb-4">{plan.credits}</p>
              <Button
                variant={plan.highlight ? "hero" : "hero-secondary"}
                size="sm"
                className="w-full"
              >
                {plan.cta}
              </Button>
            </motion.div>
          ))}
        </div>

        <div className="text-center space-y-2">
          <p className="text-base font-bold text-foreground">
            1 credit = full creative analysis
          </p>
          <p className="text-sm text-muted-foreground">
            (heatmap + context testing + optimization insights)
          </p>
          {/* <Button variant="hero" size="lg" className="mt-4" id="install" asChild>
            <a href="#install">
              <Download size={18} />
              Install Extension
            </a>
          </Button> */}
          <Button variant="hero" size="lg" className="mt-4" id="install" disabled>
            <Download size={18} />
            Install Extension — Coming Soon
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PricingPreview;
