'use client'

import { motion } from "framer-motion";
import { Rocket, Target, Users } from "lucide-react";

const personas = [
  {
    icon: Rocket,
    title: "Founders Running Paid Ads",
    description: "Validate creatives before spending budget.",
  },
  {
    icon: Target,
    title: "Media Buyers & Freelancers",
    description: "Test faster. Kill weak creatives early.",
  },
  {
    icon: Users,
    title: "Agencies",
    description: "Show clients exactly why creative works.",
  },
];

const BuiltForOperators = () => {
  return (
    <section className="section-padding border-t border-border/50">
      <div className="container mx-auto px-4 md:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-foreground text-center mb-16"
        >
          Built for people spending <span className="text-gradient">real ad money.</span>
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {personas.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-lg border border-border bg-card p-6 text-center"
            >
              <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center mx-auto mb-4">
                <p.icon size={22} className="text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground">{p.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BuiltForOperators;
