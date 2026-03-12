'use client'

import { motion } from "framer-motion";

const features = [
  {
    image: "performance-scoring.png",
    title: "Performance Scoring",
    description: "Visual and cognitive impact scores — before launch.",
  },
  {
    image: "attention-heatmap.png",
    title: "Attention Heatmaps",
    description: "See where users focus first.",
  },
  {
    image: "context-testing.png",
    title: "Context Testing",
    description: "Know where this creative will actually perform.",
  },
  {
    image: "score-drivers.png",
    title: "Score Drivers",
    description: "Clear reasons. Clear fixes.",
  },
];

const WhatYouGet = () => {
  return (
    <section className="section-padding border-t border-border/50">
      <div className="container mx-auto px-4 md:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-foreground text-center mb-16"
        >
          Make better creative decisions.{" "}
          <span className="text-gradient">Fast.</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-lg border border-border bg-card p-6 hover:border-primary/30 transition-colors group"
            >
              {/* Screenshot placeholder */}
              <div className="w-full aspect-square rounded-md bg-secondary border border-border mb-4 group-hover:border-primary/30 transition-colors overflow-hidden">
                <img
                  src={f.image}
                  alt={f.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatYouGet;
