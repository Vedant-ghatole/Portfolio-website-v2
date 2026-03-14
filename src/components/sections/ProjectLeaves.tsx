"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { ProjectCard } from "../ui/ProjectCard";
import { useState, useEffect } from "react";
import { getGitHubStats } from "@/lib/github";

import ProjectModal from "../ui/ProjectModal";

export function ProjectLeaves() {
  const [stats, setStats] = useState({ stars: 0, repos: 11, followers: 2 });
  const [selectedProject, setSelectedProject] = useState<any>(null);

  useEffect(() => {
    setStats({ stars: 0, repos: 11, followers: 2 });
  }, []);

  return (
    <section id="projects" className="relative min-h-screen py-20 px-4 z-10">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-4">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">
                The Living Branches.
              </h2>
              <p className="text-lg text-slate-400">
                "Active GitHub repositories growing as unique branches from the trunk. Each leaf holds a project."
              </p>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="bg-black/40 backdrop-blur-md border border-white/10 rounded-xl p-4 flex gap-6 text-sm"
            >
              <div className="flex flex-col">
                <span className="text-slate-500 text-xs uppercase tracking-widest">Repositories</span>
                <span className="text-xl font-bold text-white">📁 {stats.repos}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-slate-500 text-xs uppercase tracking-widest">Stars</span>
                <span className="text-xl font-bold text-white">⭐ {stats.stars}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-slate-500 text-xs uppercase tracking-widest">Followers</span>
                <span className="text-xl font-bold text-white">👥 {stats.followers}</span>
              </div>
            </motion.div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioData.repos.map((repo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              onClick={() => setSelectedProject(repo)}
              className="cursor-pointer"
            >
              <ProjectCard 
                name={repo.name} 
                description={repo.branch}
                tech={[repo.tech]}
                githubUrl={`https://github.com/Vedant-ghatole/${repo.name}`}
                accentColor={repo.color}
              />
            </motion.div>
          ))}
        </div>
      </div>

      <ProjectModal 
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
