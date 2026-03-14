"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { SectionCard } from "../ui/SectionCard";

export function AchievementsBloom() {
  return (
    <section id="achievements" className="relative min-h-screen py-20 px-4 z-10">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-right"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            The Leaves of Triumph.
          </h2>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl ml-auto">
            "Milestones achieved along the journey, blooming like vibrant leaves
            catching the sunlight."
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioData.achievements.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ 
                delay: i * 0.1, 
                type: "spring", 
                stiffness: 260, 
                damping: 20 
              }}
            >
              <SectionCard className="h-full group hover:shadow-[0_0_30px_-5px_rgba(74,222,128,0.2)] overflow-hidden relative">
                {/* Shimmer Effect for Gold/Silver */}
                {(item.title.includes("1st") || item.title.includes("2nd")) && (
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
                )}
                
                <div className="flex items-start gap-4">
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center text-2xl flex-shrink-0"
                    style={{ backgroundColor: `${item.color}20` }}
                  >
                    {item.badge}
                  </div>
                  <div>
                    <h3 
                      className="text-xl font-bold mb-1"
                      style={{ color: item.color }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-slate-300 font-medium">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              </SectionCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
