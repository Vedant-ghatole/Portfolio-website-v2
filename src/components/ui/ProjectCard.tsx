"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

interface ProjectCardProps {
  name: string;
  description: string;
  tech: string[];
  githubUrl: string;
  demoUrl?: string;
  accentColor?: string;
  delay?: number;
}

export function ProjectCard({ 
  name, 
  description, 
  tech, 
  githubUrl, 
  demoUrl, 
  accentColor = "#4ade80", 
  delay = 0 
}: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl transition-all flex flex-col h-full group hover:border-white/20"
      style={{ borderTop: `4px solid ${accentColor}` }}
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold group-hover:text-green-400 transition-colors uppercase tracking-tight">
          {name.replace(/-/g, ' ')}
        </h3>
      </div>
      
      <p className="text-slate-400 text-sm mb-6 flex-grow leading-relaxed">
        {description}
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        {tech.map((t, i) => (
          <span key={i} className="text-[10px] uppercase font-bold tracking-widest text-slate-500">
            {t}
          </span>
        ))}
      </div>
      
      <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
        <div className="flex gap-4">
          <a 
            href={githubUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-slate-500 hover:text-white transition-colors"
          >
            <Github size={20} />
          </a>
          {demoUrl && (
            <a 
              href={demoUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-white transition-colors"
            >
              <ExternalLink size={20} />
            </a>
          )}
        </div>
        
        <div 
          className="w-2 h-2 rounded-full animate-pulse"
          style={{ backgroundColor: accentColor }}
        />
      </div>
    </motion.div>
  );
}
