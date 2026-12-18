'use client'

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Camera, Settings, Zap, MessageSquare, Eye, BarChart3, Layers, Brain, Scan, Target, Sparkles, Database, FlaskConical, Languages, RefreshCw } from "lucide-react";

const steps = [
  { icon: Camera, title: "Capture creative", desc: "Screenshot any ad or landing page — or upload a creative asset." },
  { icon: Settings, title: "Confirm elements and context", desc: "Review detected elements (headline, CTA, logo, imagery) and select the marketing context. This ensures the analysis matches how the creative will actually be used." },
  { icon: Zap, title: "Generate report", desc: "Analyze visual impact, cognitive load, and contextual performance in minutes." },
  { icon: MessageSquare, title: "Explore insights", desc: "See where it will perform, what's hurting conversion, and how to improve it." },
];

const tabs = [
  { icon: BarChart3, title: "Overview Tab", desc: "Clear snapshot of performance scores and priority fixes." },
  { icon: Eye, title: "Heatmap Tab", desc: "See predicted attention flow and visual hierarchy issues." },
  { icon: Layers, title: "Contexts Tab", desc: "Test how the creative performs across different marketing environments." },
  { icon: Brain, title: "Score Drivers Tab", desc: "Understand exactly what's pushing performance up or down — and what to change." },
  { icon: MessageSquare, title: "AI Chat", desc: "Ask direct questions about your creative and get actionable recommendations." },
];

const Product = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto text-center mb-20">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">How optml <span className="text-gradient">works.</span></h1>
            <p className="text-lg text-muted-foreground">Capture any creative.<br />Test it across real marketing contexts.<br />See what to fix before you spend money.</p>
          </motion.div>

          {/* Workflow */}
          <div className="max-w-3xl mx-auto mb-24">
            <h2 className="text-2xl font-bold text-foreground mb-10 text-center">Workflow</h2>
            <div className="space-y-6">
              {steps.map((s, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex items-start gap-4 p-4 rounded-lg border border-border bg-card">
                  <div className="w-10 h-10 rounded-md bg-secondary flex items-center justify-center shrink-0">
                    <s.icon size={20} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-xs text-primary font-medium mb-1">Step {i + 1}</div>
                    <h3 className="font-semibold text-foreground">{s.title}</h3>
                    <p className="text-sm text-muted-foreground">{s.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Inside the Report */}
          <div className="max-w-4xl mx-auto mb-24">
            <h2 className="text-2xl font-bold text-foreground mb-3 text-center">Inside the Report</h2>
            <p className="text-muted-foreground text-center mb-10">Every report turns your creative into a clear performance breakdown.</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {tabs.map((t, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="p-5 rounded-lg border border-border bg-card hover:border-primary/30 transition-colors">
                  <t.icon size={20} className="text-primary mb-3" />
                  <h3 className="font-semibold text-foreground mb-1 text-sm">{t.title}</h3>
                  <p className="text-xs text-muted-foreground">{t.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Why Context Affects Performance */}
          <div className="max-w-6xl mx-auto mb-24">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why context determines <span className="text-gradient">performance</span></h2>
              <p className="text-muted-foreground max-w-xl mx-auto">Creative doesn't fail randomly. It fails when attention, relevance, and cognitive clarity break down.</p>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: Scan,
                  title: "Visual Attention",
                  lines: [
                    "In crowded digital feeds, attention is the first filter. If visual hierarchy is weak, your message is ignored.",
                    "optml models attention flow and visual weight to predict whether key elements (headline, CTA, product) are seen first or missed entirely.",
                  ],
                },
                {
                  icon: Target,
                  title: "User Relevance",
                  lines: [
                    "Relevance changes depending on where the user is in their decision journey. A creative built for exploration performs differently in a conversion-focused environment.",
                    "optml evaluates whether your message intensity, CTA strength, and information density match the selected marketing context.",
                  ],
                },
                {
                  icon: Sparkles,
                  title: "Cognitive Load",
                  lines: [
                    "When a creative asks the brain to process too much, performance drops. High cognitive load reduces clarity and slows decision-making.",
                    "optml analyzes structural complexity, message density, and competing focal points to estimate whether your creative feels intuitive or overwhelming.",
                  ],
                },
              ].map((item, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="p-6 rounded-lg border border-border bg-card">
                  <item.icon size={22} className="text-primary mb-4" />
                  <h3 className="font-semibold text-foreground mb-3">{item.title}</h3>
                  {item.lines.map((line, j) => (
                    <p key={j} className="text-sm text-muted-foreground mb-2 last:mb-0">{line}</p>
                  ))}
                </motion.div>
              ))}
            </div>
          </div>

          {/* The Science Behind the Scores */}
          <div className="max-w-4xl mx-auto mb-24">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">The Science Behind the <span className="text-gradient">Performance Scores</span></h2>
              <p className="text-muted-foreground max-w-xl mx-auto">optml combines visual modeling, behavioral research, and machine learning to simulate how creatives perform before launch.</p>
            </motion.div>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { icon: FlaskConical, title: "Behavioral Research Foundation", desc: "Trained on multi-year research into visual attention, consumer decision triggers, and message processing patterns." },
                { icon: Database, title: "Behavioral Prediction Models", desc: "Machine learning models trained on large-scale creative performance data to estimate visual impact and contextual fit." },
                { icon: Eye, title: "Visual Attention Modeling", desc: "Predictive heatmap simulations estimate how users scan and process your creative." },
                { icon: Languages, title: "Natural Language AI Layer", desc: "NLP enables conversational analysis of your creative so you can ask direct questions about performance and improvement." },
                { icon: RefreshCw, title: "Continuous Model Refinement", desc: "The system improves as more creative performance data is analyzed." },
              ].map((item, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="flex gap-4 p-5 rounded-lg border border-border bg-card">
                  <div className="w-10 h-10 rounded-md bg-secondary flex items-center justify-center shrink-0">
                    <item.icon size={18} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm mb-1">{item.title}</h3>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Built for Fast Iteration */}
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-foreground mb-4">Built for Fast Iteration</h2>
            <p className="text-lg text-foreground font-medium mb-2">Fix → Re-test → Improve → Launch with confidence.</p>
            <p className="text-muted-foreground mb-10">Validate changes in minutes and iterate before spending real budget.</p>
            <p className="text-sm text-muted-foreground italic mb-8">optml is designed for pre-launch validation.</p>
            {/* <Button variant="hero" size="lg" asChild>
              <a href="#install">Install Extension — Free</a>
            </Button> */}
            <Button variant="hero" size="lg" disabled>
              Install Extension — Coming Soon
            </Button>
            <p className="text-sm text-muted-foreground/60 mt-4">Free 3 tests · No credit card required</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
