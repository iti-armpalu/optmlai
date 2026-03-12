'use client'

import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Download, X } from "lucide-react";
import { useState } from "react";

const YOUTUBE_EMBED_URL = "https://www.youtube.com/embed/dQw4w9WgXcQ"; // Replace with your demo video

const Hero = () => {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Subtle grid bg */}
      <div className="absolute inset-0 bg-[linear-gradient(hsl(220_14%_92%_/_0.5)_1px,transparent_1px),linear-gradient(90deg,hsl(220_14%_92%_/_0.5)_1px,transparent_1px)] bg-[size:60px_60px]" />
      {/* Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/5 rounded-full blur-[120px]" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-[1.1] mb-6 text-foreground">
              Stop launching ads{" "}
              <span className="text-gradient">blindly.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-lg mb-8 leading-relaxed">
              Capture any ad or image.<br />
              See what will convert, what won't, and what to fix — before you spend.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              {/* <Button variant="hero" size="lg" className="text-base px-8 py-6" asChild>
                <a href="#install">
                  <Download size={18} />
                  Install Chrome Extension — Free
                </a>
              </Button> */}
              <Button variant="hero" size="lg" className="text-base px-8 py-6" disabled>
                <Download size={18} />
                Install Chrome Extension — Coming Soon
              </Button>
              {/* <Button
                variant="hero-secondary"
                size="lg"
                className="text-base px-8 py-6"
                onClick={() => setVideoOpen(true)}
              >
                <Play size={18} />
                Watch 60s Demo
              </Button> */}
              <Button
                variant="hero-secondary"
                size="lg"
                className="text-base px-8 py-6"
                disabled
              >
                <Play size={18} />
                Watch 60s Demo — Coming Soon
              </Button>
            </div>
            <p className="text-sm text-muted-foreground/60 mt-4">3 free credits included. No card required.</p>
          </motion.div>

          {/* Right - Video placeholder */}
          {/* <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative cursor-pointer"
            onClick={() => setVideoOpen(true)}
          >
            <div className="relative aspect-video rounded-lg border border-border bg-card overflow-hidden glow-border">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center hover:bg-primary/20 transition-colors">
                    <Play size={24} className="text-primary ml-1" />
                  </div>
                  <span className="text-sm text-muted-foreground">60s product demo</span>
                </div>
              </div>
              <div className="absolute top-0 left-0 right-0 h-8 bg-secondary/50 flex items-center px-3 gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-muted-foreground/20" />
                <div className="w-2.5 h-2.5 rounded-full bg-muted-foreground/20" />
                <div className="w-2.5 h-2.5 rounded-full bg-muted-foreground/20" />
              </div>
            </div>
          </motion.div> */}
        </div>
      </div>

      {/* Video Overlay */}
      <AnimatePresence>
        {videoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            onClick={() => setVideoOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-4xl aspect-video"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setVideoOpen(false)}
                className="absolute -top-12 right-0 text-white/70 hover:text-white transition-colors"
              >
                <X size={28} />
              </button>
              <iframe
                src={`${YOUTUBE_EMBED_URL}?autoplay=1&rel=0`}
                className="w-full h-full rounded-lg"
                allow="autoplay; encrypted-media; fullscreen"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Hero;
