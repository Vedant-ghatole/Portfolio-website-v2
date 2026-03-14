"use client";

import { motion } from "framer-motion";

interface SkillPillProps {
  children: React.ReactNode;
  color?: string;
}

export function SkillPill({ children, color }: SkillPillProps) {
  return (
    <motion.span
      whileHover={{ scale: 1.05 }}
      style={{ 
        backgroundColor: color ? `${color}15` : "rgba(74, 222, 128, 0.1)",
        borderColor: color ? `${color}40` : "rgba(74, 222, 128, 0.4)",
        color: color || "#4ade80"
      }}
      className="inline-block px-4 py-1 rounded-full border text-sm font-medium transition-all"
    >
      {children}
    </motion.span>
  );
}
