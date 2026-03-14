"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { SectionCard } from "../ui/SectionCard";
import { SkillPill } from "../ui/SkillPill";

export function VitalitySkills() {
  return (
    <section id="skills" className="relative min-h-screen py-20 px-4 z-10">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Branches of Knowledge.
          </h2>
          <p className="text-lg md:text-xl text-slate-400 max-w-3xl">
            "Extending dedicated branches across diverse tech domains.
            Each leaf representing a tool, each branch a core strength."
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioData.skills.map((domain, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <SectionCard className="h-full border-l-4 group hover:bg-slate-800/20" style={{ borderLeftColor: domain.color }}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-green-400 transition-colors">
                    {domain.domain}
                  </h3>
                  {domain.badge && (
                    <span className="bg-blue-500/10 text-blue-400 text-[10px] uppercase font-bold px-2 py-0.5 rounded border border-blue-500/20">
                      {domain.badge}
                    </span>
                  )}
                </div>
                
                {domain.level && (
                  <p className="text-xs font-mono text-slate-500 mb-4 uppercase tracking-wider">
                    Level: {domain.level}
                  </p>
                )}

                <div className="flex flex-wrap gap-2">
                  {domain.skills.map((skill, si) => (
                    <SkillPill key={si}>
                      {skill}
                    </SkillPill>
                  ))}
                </div>
              </SectionCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
