"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { SectionCard } from "../ui/SectionCard";

export function RootsEducation() {
  return (
    <section id="education" className="relative min-h-screen py-20 px-4 z-10">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Roots spreading underground.
          </h2>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl">
            "The unseen foundation built through years of disciplined education,
            preparing the tree to finally break the surface."
          </p>
        </motion.div>

        <div className="space-y-8 relative">
          {/* Vertical Timeline Line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-green-500/50 via-blue-500/50 to-orange-500/50" />

          {portfolioData.education.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              className="pl-8 md:pl-20 relative"
            >
              <div 
                className="absolute left-[-4px] md:left-[28px] top-8 w-2 h-2 rounded-full border-2 border-slate-900 z-10"
                style={{ backgroundColor: item.color }}
              />
              <SectionCard className="group">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                  <div>
                    <span className="text-sm font-mono text-slate-500 mb-1 block">
                      {item.period}
                    </span>
                    <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                      <span className="text-xl">{item.icon}</span>
                      {item.institution}
                    </h3>
                    <p className="text-slate-400">{item.level}</p>
                  </div>
                  <div 
                    className="px-3 py-1 rounded-full text-xs font-semibold"
                    style={{ backgroundColor: `${item.color}20`, color: item.color }}
                  >
                    {item.location}
                  </div>
                </div>
                
                {item.exams && (
                  <p className="text-sm font-mono text-slate-400 mb-3 bg-slate-800/50 p-2 rounded border border-white/5">
                    {item.exams}
                  </p>
                )}
                
                <p className="text-slate-500 italic">
                  — {item.description}
                </p>
              </SectionCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
