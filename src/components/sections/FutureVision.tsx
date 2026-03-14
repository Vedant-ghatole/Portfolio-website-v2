"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { SectionCard } from "../ui/SectionCard";

export function FutureVision() {
  return (
    <section id="vision" className="relative min-h-screen py-20 px-4 z-10">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            The sky is the limit.
          </h2>
          <p className="text-xl md:text-2xl text-slate-400 max-w-4xl mx-auto italic font-serif">
            "With roots firmly planted and branches spreading wide, I look toward the horizon—to new challenges, smarter systems, and infinite growth."
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {portfolioData.futureVision.map((vision, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
            >
              <SectionCard className="h-full border-b-4 group" style={{ borderBottomColor: vision.color }}>
                <div className="text-4xl mb-6 group-hover:scale-125 transition-transform duration-500">
                  {vision.icon}
                </div>
                <h3 
                   className="text-2xl font-bold mb-3"
                   style={{ color: vision.color }}
                >
                  {vision.title}
                </h3>
                <p className="text-slate-400 leading-relaxed italic">
                  — {vision.description}
                </p>
              </SectionCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
