"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { portfolioData } from "@/data/portfolio";

export function HeroSeed() {
  const { name, tagline, subtitle, cta } = portfolioData.hero;
  const [displayText, setDisplayText] = useState("");
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayText(subtitle.slice(0, i));
      i++;
      if (i > subtitle.length) clearInterval(interval);
    }, 80);
    return () => clearInterval(interval);
  }, [subtitle]);

  return (
    <section id="hero" className="relative h-screen flex flex-col items-center justify-center text-center px-4 z-10 pointer-events-none">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        className="max-w-4xl"
      >
        <h1 className="text-5xl md:text-8xl font-bold text-white mb-6 tracking-tight leading-tight min-h-[2.4em] md:min-h-[1.2em]">
          {displayText}
          <span className="animate-pulse">|</span>
        </h1>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <h2 className="text-2xl md:text-3xl text-slate-400 font-medium mb-2">
            {name}
          </h2>
          <p className="text-slate-500 font-mono text-sm md:text-base">
            {tagline}
          </p>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 3, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-slate-500 text-sm uppercase tracking-widest font-medium">
          {cta}
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-1 h-6 bg-gradient-to-b from-green-400 to-transparent rounded-full"
        />
      </motion.div>
    </section>
  );
}
