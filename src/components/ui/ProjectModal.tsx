"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Github, ExternalLink } from "lucide-react";

interface ProjectModalProps {
  project: any;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl z-[101] px-4"
          >
            <div className="bg-[#020409] border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex gap-2">
                    <span className="px-3 py-1 rounded-full bg-prog/10 border border-prog/20 text-prog text-[10px] uppercase font-bold tracking-widest">
                       {project.tech}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/40 text-[10px] uppercase font-bold tracking-widest">
                       {project.branch}
                    </span>
                  </div>
                  <button 
                    onClick={onClose}
                    className="p-2 rounded-full hover:bg-white/5 text-white/40 hover:text-white transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>

                <h2 className="text-4xl font-bold text-white mb-4 uppercase tracking-tighter">
                  {project.name.replace(/-/g, ' ')}
                </h2>
                
                <p className="text-slate-400 text-lg leading-relaxed mb-8">
                  A comprehensive project focusing on {project.tech} within the {project.branch} domain. This branch represents a significant part of the tree's growth in this technical area.
                </p>

                <div className="flex gap-4">
                  <a
                    href={`https://github.com/Vedant-ghatole/${project.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-4 bg-white text-black rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-prog transition-colors"
                  >
                    <Github size={20} />
                    View on GitHub
                  </a>
                  <button
                    onClick={onClose}
                    className="px-8 py-4 bg-white/5 text-white rounded-xl font-bold hover:bg-white/10 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
