'use client'

import { motion } from "framer-motion";

const bullets = [
  "Ads fail because message hierarchy is weak.",
  "CTAs are missed.",
  "Creatives run in wrong context.",
  "Visual focus is scattered.",
  "Too much cognitive load.",
];

const Problem = () => {
  return (
    <section className="section-padding border-t border-border/50">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-10 text-center">
            Most ad spend is wasted before campaigns even start.
          </h2>

          <div className="space-y-4 mb-10">
            {bullets.map((b, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-destructive shrink-0" />
                <span className="text-lg text-muted-foreground">{b}</span>
              </motion.div>
            ))}
          </div>

          <p className="text-center text-xl font-bold text-foreground">
            optml shows the failure points <span className="text-primary">before they cost you.</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Problem;
