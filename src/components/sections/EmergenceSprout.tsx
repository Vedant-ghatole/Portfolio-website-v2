"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { SectionCard } from "../ui/SectionCard";

export function EmergenceSprout() {
  return (
    <section id="emergence" className="relative min-h-screen py-20 px-4 z-10">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            The first breakthrough.
          </h2>
          <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto italic">
            "Breaking through the surface of logic. A sprout emerging with raw ambition,
            driven by a growing fascination with intelligent systems."
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {portfolioData.involvements.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
            >
              <SectionCard className="h-full border-t-4" style={{ borderTopColor: item.color }}>
                <div className="text-3xl mb-4">{item.icon || "🌱"}</div>
                <h3 className="text-xl font-bold text-white mb-1">{item.role}</h3>
                <p className="text-sm font-medium text-slate-400 mb-3">{item.org}</p>
                {item.detail && (
                  <div className="inline-block px-2 py-1 rounded bg-slate-800 text-xs font-mono text-green-400 mb-3">
                    {item.detail}
                  </div>
                )}
                <p className="text-slate-500 text-sm leading-relaxed">
                  {item.description}
                </p>
              </SectionCard>
            </motion.div>
          ))}
        </div>

        {/* Interests Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {portfolioData.interests.map((interest, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10, scale: 1.05 }}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="flex flex-col items-center group cursor-default"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl group-hover:border-green-500/50 group-hover:bg-green-500/10 transition-all duration-300">
                {interest.icon}
              </div>
              <span className="mt-3 text-sm font-medium text-slate-400 group-hover:text-green-400 transition-colors">
                {interest.name}
              </span>
              <p className="text-[10px] text-slate-600 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                {interest.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
