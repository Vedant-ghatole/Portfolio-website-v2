"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { SectionCard } from "../ui/SectionCard";

export function CanopyStats() {
  return (
    <section id="stats" className="relative min-h-screen py-20 px-4 z-10 flex items-center justify-center">
      <div className="max-w-4xl w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Full Bloom.
          </h2>
          <p className="text-xl text-slate-400 italic">
            "A tree defined by its growth, measured by the strength of its trunk and the reach of its branches."
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {portfolioData.stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
            >
              <SectionCard className="text-center bg-white/5 backdrop-blur-xl border-white/10 group hover:border-green-500/30 transition-all duration-500">
                <span className="text-sm font-mono text-slate-500 mb-2 block uppercase tracking-widest">
                  {stat.label}
                </span>
                <div className="text-5xl font-bold text-white mb-1 group-hover:scale-110 transition-transform duration-500">
                  {stat.value}
                </div>
                <p className="text-xs text-slate-500 font-medium">
                   {stat.subtext}
                </p>
              </SectionCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
