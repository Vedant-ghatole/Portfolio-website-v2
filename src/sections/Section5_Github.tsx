"use client";

import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { SectionContainer } from '@/components/SectionContainer';
import { Github, FolderGit2, X, AlertCircle, GitBranch, Star, GitFork, ExternalLink } from 'lucide-react';

interface Repo {
    id: number;
    name: string;
    description: string;
    language: string;
    html_url: string;
    stargazers_count?: number;
    forks_count?: number;
}

interface GitHubStats {
    public_repos: number;
    followers: number;
    following: number;
    total_stars: number;
}

const langColors: Record<string, string> = {
    JavaScript: '#f7df1e',
    TypeScript: '#3178c6',
    Python: '#3572A5',
    HTML: '#e34c26',
    CSS: '#563d7c',
    'Jupyter Notebook': '#DA5B0B',
    'Next.js': '#000000',
    React: '#61dafb',
};

export const Section5Github = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start'],
    });

    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

    const [repos, setRepos] = useState<Repo[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [heatmapIntensities, setHeatmapIntensities] = useState<number[]>([]);

    useEffect(() => {
        // Generate stable intensities only on the client
        setHeatmapIntensities([...Array(26 * 7)].map(() => Math.random()));
    }, []);
    const [selectedLeaf, setSelectedLeaf] = useState<Repo | null>(null);
    const [stats, setStats] = useState<GitHubStats>({
        public_repos: 10,
        followers: 0,
        following: 0,
        total_stars: 0,
    });

    useEffect(() => {
        // Fetch user profile stats
        fetch('https://api.github.com/users/Vedant-ghatole')
            .then(res => res.ok ? res.json() : Promise.reject('Profile fetch failed'))
            .then((data) => {
                setStats(prev => ({
                    ...prev,
                    public_repos: data.public_repos || prev.public_repos,
                    followers: data.followers || 0,
                    following: data.following || 0,
                }));
            })
            .catch(() => { /* Use defaults */ });

        // Fetch repos
        fetch('https://api.github.com/users/Vedant-ghatole/repos?sort=updated&per_page=15')
            .then(res => {
                if (!res.ok) throw new Error('API Rate Limited');
                return res.json();
            })
            .then((data: Repo[]) => {
                const requestedNames = [
                    'BreathEase', 'TasksPro-student_tasks_manager', 'fixverse-builder',
                    'fixverse-v2', 'fixverse-admin-hub', 'AI-ML-WORKSHOP',
                    'Student-tasks-manager-v1', 'college_SVPCET', 'CodeCraft-tgp', 'CodeCraft-kdk',
                    'Portfolio-website'
                ];
                const filtered = data.filter(r => requestedNames.includes(r.name) || r.name.toLowerCase().includes('portfolio'));
                const result = filtered.length > 0 ? filtered : data.slice(0, 10);
                setRepos(result);

                // Calculate total stars
                const totalStars = data.reduce((acc, r) => acc + (r.stargazers_count || 0), 0);
                setStats(prev => ({ ...prev, total_stars: totalStars }));
                setLoading(false);
            })
            .catch(() => {
                setRepos([
                    { id: 1, name: 'Portfolio-website', description: 'Personal portfolio featuring the "Seed to Tree" growth narrative.', language: 'TypeScript', html_url: 'https://github.com/Vedant-ghatole/Portfolio-website', stargazers_count: 5 },
                    { id: 2, name: 'BreathEase', description: 'Universal health and wellness platform focused on mental clarity.', language: 'JavaScript', html_url: 'https://github.com/Vedant-ghatole/BreathEase', stargazers_count: 2 },
                    { id: 3, name: 'TasksPro-student_tasks_manager', description: 'Advanced student task management system with real-time tracking.', language: 'JavaScript', html_url: '#', stargazers_count: 1 },
                    { id: 4, name: 'college_SVPCET', description: 'Centralized academic platform for SVPCET students and faculty.', language: 'HTML', html_url: '#', stargazers_count: 0 },
                    { id: 5, name: 'AI-ML-WORKSHOP', description: 'Exploratory data analysis and machine learning study resources.', language: 'Jupyter Notebook', html_url: '#', stargazers_count: 3 },
                    { id: 6, name: 'fixverse-builder', description: 'Visual drag-and-drop website builder for Fixverse ecosystem.', language: 'TypeScript', html_url: '#', stargazers_count: 1 },
                    { id: 7, name: 'fixverse-v2', description: 'High-performance corporate landing page for Fixverse India.', language: 'TypeScript', html_url: '#', stargazers_count: 0 },
                    { id: 8, name: 'CodeCraft-kdk', description: 'Core utility library and reusable web development modules.', language: 'TypeScript', html_url: '#', stargazers_count: 0 },
                ]);
                setError(true);
                setLoading(false);
            });
    }, []);

    return (
        <SectionContainer id="github" phase="vitality" className="relative min-h-[200vh] pb-32">
            <div ref={containerRef} className="relative z-10 w-full pt-32">

                <motion.div style={{ opacity }} className="text-center mb-20 relative">
                    <h2 className="text-6xl md:text-8xl font-light font-display text-nature-100 tracking-tight leading-[0.9] flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
                        <Github className="w-16 h-16 text-nature-400 opacity-50 mb-4 md:mb-0" />
                        The <span className="italic font-extralight text-nature-400">Living</span> Branches.
                    </h2>
                    <p className="text-xl text-nature-300/80 font-light max-w-2xl mx-auto mt-6 font-sans">
                        Active GitHub repositories growing as unique branches from the trunk. Each leaf holds a project.
                    </p>
                </motion.div>

                {/* GitHub Stats Cards */}
                <motion.div
                    style={{ opacity }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-20 px-4"
                >
                    {[
                        { value: stats.public_repos, label: 'Repositories', icon: <FolderGit2 className="w-5 h-5" /> },
                        { value: stats.total_stars, label: 'Total Stars', icon: <Star className="w-5 h-5" /> },
                        { value: stats.followers, label: 'Followers', icon: <GitBranch className="w-5 h-5" /> },
                        { value: stats.following, label: 'Following', icon: <GitFork className="w-5 h-5" /> },
                    ].map((stat, idx) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1, duration: 0.5 }}
                            className="group relative bg-[#0f1712]/80 backdrop-blur-xl p-6 rounded-2xl border border-nature-800/50 hover:border-nature-500/50 transition-all duration-500 text-center overflow-hidden"
                        >
                            {/* Hover glow */}
                            <div className="absolute inset-0 bg-gradient-to-br from-nature-500/0 to-nature-400/0 group-hover:from-nature-500/5 group-hover:to-nature-400/5 transition-all duration-500 rounded-2xl" />

                            <div className="text-nature-500/60 mb-3 flex justify-center group-hover:text-nature-400 transition-colors">
                                {stat.icon}
                            </div>
                            <div className="text-3xl md:text-4xl font-extralight text-white mb-1 tracking-tight group-hover:scale-105 transition-transform font-display">
                                {stat.value}
                            </div>
                            <div className="text-xs uppercase tracking-widest text-nature-500/70 font-medium font-sans">
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* GitHub Contribution Streak Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-3xl mx-auto mb-24 px-4"
                >
                    <div className="bg-[#0f1712]/80 backdrop-blur-xl rounded-3xl border border-nature-800/50 p-8 overflow-hidden relative group hover:border-nature-600/50 transition-colors">
                        <div className="absolute inset-0 bg-gradient-to-br from-nature-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                        <h3 className="text-lg text-nature-300 font-light mb-6 flex items-center gap-3 relative z-10">
                            <Github className="w-5 h-5 text-nature-500" />
                            Contribution Activity
                        </h3>

                        {/* Simulated heatmap */}
                        <div className="relative z-10 grid grid-cols-[repeat(26,1fr)] gap-1">
                            {(heatmapIntensities.length > 0 ? heatmapIntensities : [...Array(26 * 7)].map(() => 0)).map((intensity, i) => {
                                let color = 'bg-nature-950/50';
                                if (intensity > 0.8) color = 'bg-nature-400';
                                else if (intensity > 0.6) color = 'bg-nature-500';
                                else if (intensity > 0.4) color = 'bg-nature-700';
                                else if (intensity > 0.2) color = 'bg-nature-800';

                                return (
                                    <div
                                        key={i}
                                        className={`aspect-square rounded-sm ${color} transition-colors hover:ring-1 hover:ring-nature-400/50`}
                                    />
                                );
                            })}
                        </div>

                        <div className="flex items-center justify-between mt-4 relative z-10">
                            <span className="text-xs text-nature-600">6 months ago</span>
                            <div className="flex items-center gap-1.5">
                                <span className="text-xs text-nature-600 mr-2">Less</span>
                                {['bg-nature-950/50', 'bg-nature-800', 'bg-nature-700', 'bg-nature-500', 'bg-nature-400'].map((c, i) => (
                                    <div key={i} className={`w-3 h-3 rounded-sm ${c}`} />
                                ))}
                                <span className="text-xs text-nature-600 ml-2">More</span>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {loading ? (
                    <div className="flex justify-center items-center h-[400px]">
                        <div className="w-12 h-12 border-4 border-nature-600 border-t-nature-400 rounded-full animate-spin" />
                    </div>
                ) : (
                    <div className="relative w-full max-w-6xl mx-auto min-h-[600px] flex items-center justify-center">
                        {error && <div className="absolute top-0 text-amber-500/50 text-sm flex items-center gap-2"><AlertCircle className="w-4 h-4" /> Displaying fallback data</div>}

                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8 relative z-20 w-full px-4">
                            {repos.map((repo, idx) => (
                                <motion.div
                                    key={repo.id}
                                    initial={{ scale: 0, opacity: 0 }}
                                    whileInView={{ scale: 1, opacity: 1 }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    transition={{ delay: idx * 0.08, type: "spring", stiffness: 120 }}
                                    onClick={() => setSelectedLeaf(repo)}
                                    className="group cursor-pointer"
                                >
                                    <div className="relative bg-gradient-to-br from-[#1a2e24] to-[#0f1712] rounded-tr-[40px] rounded-bl-[40px] rounded-tl-xl rounded-br-xl shadow-[0_10px_30px_rgba(70,139,115,0.1)] border border-nature-800/50 group-hover:border-nature-500/50 overflow-hidden p-5 transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_rgba(70,139,115,0.2)]">

                                        {/* Hover overlay */}
                                        <div className="absolute inset-0 bg-nature-500/0 group-hover:bg-nature-500/5 transition-colors duration-500" />

                                        {/* Language color accent bar */}
                                        <div
                                            className="absolute top-0 left-0 right-0 h-[2px] opacity-60 group-hover:opacity-100 transition-opacity"
                                            style={{ backgroundColor: langColors[repo.language] || '#468b73' }}
                                        />

                                        <div className="relative z-10">
                                            <FolderGit2 className="w-7 h-7 text-nature-500/50 mb-3 group-hover:text-nature-400 transition-colors" />

                                            <h4 className="text-white font-medium text-sm leading-snug mb-2 truncate group-hover:text-nature-100 font-display">
                                                {repo.name}
                                            </h4>

                                            <p className="text-nature-400/60 text-xs leading-relaxed mb-4 line-clamp-2 min-h-[32px] font-sans">
                                                {repo.description || 'A codebase repository'}
                                            </p>

                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-1.5">
                                                    <span
                                                        className="w-2.5 h-2.5 rounded-full"
                                                        style={{ backgroundColor: langColors[repo.language] || '#468b73' }}
                                                    />
                                                    <span className="text-nature-400/80 text-[11px] font-mono">{repo.language || 'Code'}</span>
                                                </div>

                                                {(repo.stargazers_count ?? 0) > 0 && (
                                                    <div className="flex items-center gap-1 text-nature-500/60">
                                                        <Star className="w-3 h-3" />
                                                        <span className="text-[11px]">{repo.stargazers_count}</span>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Interactive Project Detail Modal */}
                <AnimatePresence>
                    {selectedLeaf && (
                        <motion.div
                            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
                            animate={{ opacity: 1, backdropFilter: 'blur(12px)' }}
                            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
                            className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 bg-[#0f1712]/80"
                            onClick={() => setSelectedLeaf(null)}
                        >
                            <motion.div
                                initial={{ scale: 0.95, y: 20, opacity: 0 }}
                                animate={{ scale: 1, y: 0, opacity: 1 }}
                                exit={{ scale: 0.95, y: 20, opacity: 0 }}
                                onClick={(e) => e.stopPropagation()}
                                className="bg-[#1a2e24] border border-nature-600/30 p-10 rounded-[2rem] max-w-xl w-full shadow-2xl relative overflow-hidden"
                            >
                                <button onClick={() => setSelectedLeaf(null)} className="absolute top-6 right-6 text-nature-500 hover:text-white transition-colors bg-black/20 p-2 rounded-full">
                                    <X className="w-5 h-5" />
                                </button>

                                {/* Language accent */}
                                <div
                                    className="absolute top-0 left-0 right-0 h-1 rounded-t-[2rem]"
                                    style={{ backgroundColor: langColors[selectedLeaf.language] || '#468b73' }}
                                />

                                <FolderGit2 className="w-12 h-12 text-nature-400 mb-6" />
                                <h3 className="text-4xl font-light text-white mb-2 leading-tight font-display tracking-tight">{selectedLeaf.name}</h3>

                                <div className="flex items-center gap-4 mb-6 font-sans">
                                    <div className="flex items-center gap-2">
                                        <span
                                            className="w-3 h-3 rounded-full shadow-[0_0_10px_currentColor]"
                                            style={{ backgroundColor: langColors[selectedLeaf.language] || '#468b73' }}
                                        />
                                        <span className="text-nature-300 font-mono text-sm uppercase tracking-wide">{selectedLeaf.language || 'Multiple'}</span>
                                    </div>
                                    {(selectedLeaf.stargazers_count ?? 0) > 0 && (
                                        <div className="flex items-center gap-1.5 text-nature-400/70">
                                            <Star className="w-4 h-4" />
                                            <span className="text-sm">{selectedLeaf.stargazers_count}</span>
                                        </div>
                                    )}
                                </div>

                                <div className="bg-[#0f1712] p-5 rounded-2xl border border-nature-800/50 mb-8 min-h-[80px]">
                                    <p className="text-lg text-nature-200/90 font-light leading-relaxed font-sans">
                                        {selectedLeaf.description || 'A codebase repository exploring software architecture and specific problem domains.'}
                                    </p>
                                </div>

                                <a
                                    href={selectedLeaf.html_url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-2 px-6 py-3 bg-nature-700/50 hover:bg-nature-600 text-white rounded-xl border border-nature-500/30 transition-all font-medium"
                                >
                                    <ExternalLink className="w-4 h-4" />
                                    View Repository
                                </a>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

            </div>
        </SectionContainer>
    );
};
