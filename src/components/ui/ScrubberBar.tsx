"use client";

import { motion } from "framer-motion";

const STAGES = [
  { name: "Seed", pos: 0 },
  { name: "Roots", pos: 0.15 },
  { name: "Sprout", pos: 0.3 },
  { name: "Skills", pos: 0.55 },
  { name: "Repos", pos: 0.65 },
  { name: "Bloom", pos: 0.8 },
  { name: "Future", pos: 0.95 },
];

interface ScrubberBarProps {
  progress: number;
}

export default function ScrubberBar({ progress }: ScrubberBarProps) {
  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-full max-w-2xl px-8 md:px-0">
      <div className="relative h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
        <motion.div 
          className="absolute inset-0 bg-gradient-to-r from-prog via-web to-ai origin-left"
          style={{ scaleX: progress }}
        />
      </div>
      
      <div className="flex justify-between mt-4">
        {STAGES.map((stage) => (
          <div 
            key={stage.name}
            className={`flex flex-col items-center gap-1 transition-opacity duration-300 ${
              progress >= stage.pos ? "opacity-100" : "opacity-30"
            }`}
          >
            <div className={`w-1.5 h-1.5 rounded-full ${progress >= stage.pos ? "bg-prog" : "bg-white/40"}`} />
            <span className="text-[10px] uppercase tracking-widest font-bold text-white/50">{stage.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
