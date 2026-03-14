"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { SectionCard } from "../ui/SectionCard";

export function ExperienceTrunk() {
  return (
    <section id="experience" className="relative min-h-screen py-20 px-4 z-10">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            The Weight of Experience.
          </h2>
          <p className="text-lg md:text-xl text-slate-400 max-w-3xl">
            "Thick branches representing professional roles and leadership responsibilities."
          </p>
        </motion.div>

        <div className="space-y-12">
          {portfolioData.experience.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="relative pl-8 md:pl-12"
            >
              {/* Vertical accent line */}
              <div 
                className="absolute left-0 top-0 bottom-0 w-1 rounded-full opacity-50"
                style={{ backgroundColor: exp.color }}
              />

              <SectionCard className="relative overflow-hidden group">
                {/* Background glow for primary experience */}
                {i === 0 && (
                  <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 blur-[80px] rounded-full -z-10" />
                )}

                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                       <span 
                        className="px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider"
                        style={{ backgroundColor: `${exp.color}20`, color: exp.color }}
                       >
                         {exp.type}
                       </span>
                       <span className="text-slate-500 text-sm">{exp.period || exp.year}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-green-400 transition-colors">
                      {exp.role}
                    </h3>
                    <p className="text-lg text-slate-400 font-medium">
                      {exp.company || exp.org}
                    </p>
                  </div>
                </div>

                <ul className="space-y-3">
                  {exp.work.map((item, wi) => (
                    <li key={wi} className="flex gap-3 text-slate-400 leading-relaxed group/item">
                      <span className="text-green-500 mt-1 flex-shrink-0 group-hover/item:scale-125 transition-transform">▹</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </SectionCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
