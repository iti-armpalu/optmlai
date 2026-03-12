'use client'

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Download } from "lucide-react";

const FinalClose = () => {
  return (
    <section className="section-padding border-t border-border/50">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Stop guessing. <span className="text-gradient">Start fixing what matters.</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Know what works before you spend.
          </p>
          {/* <Button variant="hero" size="lg" className="text-base px-10 py-6" asChild>
            <a href="#install">
              <Download size={18} />
              Install Chrome Extension — Free
            </a>
          </Button> */}
          <Button variant="hero" size="lg" className="text-base px-10 py-6" disabled>
            <Download size={18} />
            Install Chrome Extension — Coming Soon
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalClose;
