"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { SectionCard } from "@/components/ui/SectionCard";

export function FutureCanopy() {
  const futureCards = portfolioData.futureVision;

  return (
    <section id="future" className="min-h-screen py-24 px-8 md:px-24 flex flex-col justify-center items-center text-center bg-[#0a0a1a]">
      <div className="max-w-6xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <motion.div
            animate={{ 
              textShadow: ["0 0 10px rgba(74, 222, 128, 0.1)", "0 0 20px rgba(74, 222, 128, 0.3)", "0 0 10px rgba(74, 222, 128, 0.1)"] 
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-4xl md:text-7xl font-bold mb-6 text-white"
          >
            "This tree is still growing."
          </motion.div>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto mt-8">
            The canopy expansion reflects visions for a future where technology and innovation meet.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {futureCards.map((item, i) => (
            <SectionCard key={i} delay={i * 0.1} className="text-left group cursor-default">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{item.icon}</div>
              <h3 className="text-2xl font-bold mb-2 group-hover:text-nature-400 transition-colors">
                {item.title}
              </h3>
              <p className="text-slate-500">{item.description}</p>
            </SectionCard>
          ))}
        </div>
      </div>
    </section>
  );
}
