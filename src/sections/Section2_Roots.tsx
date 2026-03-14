"use client";

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { SectionContainer } from '@/components/SectionContainer';

const education = [
    { years: "2011 — 2022", school: "Regent High School", details: "Class 1 to 10 · Foundation years" },
    { years: "2022 — 2024", school: "Sanskar Junior College", details: "High School · JEE & CET Preparation" },
    { years: "2024 — 2028", school: "SVPCET, Nagpur", details: "B.Tech Computer Engineering" },
];

const milestones = [
    { label: "NSS Volunteer", detail: "Community service & social initiatives" },
    { label: "TechQuest Coordinator", detail: "Technex 2025 · ₹30,000 Prize Pool" },
    { label: "Swalambh Co-Coordinator", detail: "Hackathon · ₹1,00,000 Prize Pool" },
];

export const Section2Roots = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start'],
    });

    const opacity = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [0, 1, 1, 0]);
    const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

    // Roots draw as user scrolls
    const rootPath1 = useTransform(scrollYProgress, [0.2, 0.6], [0, 1]);
    const rootPath2 = useTransform(scrollYProgress, [0.3, 0.7], [0, 1]);
    const rootPath3 = useTransform(scrollYProgress, [0.4, 0.8], [0, 1]);

    return (
        <SectionContainer id="roots" phase="germination" className="relative pb-32">
            <div ref={containerRef} className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10 w-full pt-32">

                {/* Abstract Animated Roots */}
                <motion.div style={{ opacity, y }} className="relative flex items-center justify-center min-h-[400px] order-2 lg:order-1">
                    <svg viewBox="0 0 400 600" className="absolute inset-0 w-full h-full opacity-60 overflow-visible pointer-events-none drop-shadow-2xl">
                        <motion.path
                            d="M 200 0 Q 200 150 50 350 T 20 600"
                            fill="transparent"
                            stroke="url(#rootGrad1)"
                            strokeWidth="6"
                            strokeLinecap="round"
                            style={{ pathLength: rootPath1 }}
                        />
                        <motion.path
                            d="M 200 0 Q 200 200 350 400 T 380 600"
                            fill="transparent"
                            stroke="url(#rootGrad2)"
                            strokeWidth="8"
                            strokeLinecap="round"
                            style={{ pathLength: rootPath2 }}
                        />
                        <motion.path
                            d="M 200 0 Q 200 300 150 450 T 250 600"
                            fill="transparent"
                            stroke="url(#rootGrad1)"
                            strokeWidth="5"
                            strokeLinecap="round"
                            style={{ pathLength: rootPath3 }}
                        />
                        <defs>
                            <linearGradient id="rootGrad1" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#8c6450" />
                                <stop offset="100%" stopColor="#2a1d17" />
                            </linearGradient>
                            <linearGradient id="rootGrad2" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#a37b67" />
                                <stop offset="100%" stopColor="#4e382e" />
                            </linearGradient>
                        </defs>
                    </svg>

                    {/* Floating Root Milestones */}
                    <div className="absolute inset-0 pt-32 hidden md:block z-20">
                        {education.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ delay: 0.2 + i * 0.2 }}
                                className={`absolute group transition-all duration-500`}
                                style={{
                                    top: i === 0 ? '20%' : i === 1 ? '50%' : '80%',
                                    left: i === 0 ? '15%' : i === 1 ? 'auto' : '30%',
                                    right: i === 1 ? '10%' : 'auto'
                                }}
                            >
                                <div className={`w-${4 + i} h-${4 + i} bg-wood-${400 + i * 100} rounded-full cursor-pointer hover:scale-150 transition-transform shadow-[0_0_15px_rgba(163,123,103,0.5)]`} />
                                <div className={`absolute ${i === 1 ? 'right-0' : 'left-0'} ${i === 2 ? 'bottom-10' : 'top-8'} min-w-48 bg-wood-950/90 text-wood-100 p-6 rounded-2xl border border-wood-700/50 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-md pointer-events-none z-30 shadow-2xl`}>
                                    <div className="inline-block px-2 py-0.5 rounded bg-white/10 text-nature-400 text-[10px] font-bold tracking-[0.2em] uppercase mb-3 font-mono">
                                        {item.years}
                                    </div>
                                    <p className="font-medium text-base text-white mb-1 font-display tracking-wide">{item.school}</p>
                                    <p className="text-xs text-wood-400 font-sans leading-relaxed">{item.details}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Narrative Text Content */}
                <motion.div style={{ opacity, y: useTransform(scrollYProgress, [0, 1], [150, -150]) }} className="flex flex-col justify-center space-y-8 order-1 lg:order-2 pl-0 lg:pl-16">
                    <h2 className="text-6xl md:text-8xl font-light font-display text-[#e0cec5] tracking-tight leading-[0.9]">
                        Roots spreading<br /><span className="italic font-extralight text-wood-400">underground.</span>
                    </h2>
                    <p className="text-xl text-wood-500/80 font-light max-w-lg leading-relaxed pt-4 font-sans">
                        The unseen foundation built through years of disciplined education, preparing the tree to finally break the surface.
                    </p>

                    {/* Event Coordination Milestones */}
                    <div className="grid grid-cols-1 gap-3 pt-6">
                        {milestones.map((m, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 + i * 0.15 }}
                                className="flex items-center gap-4 bg-wood-950/40 backdrop-blur-md p-4 rounded-xl border border-wood-800/40 hover:border-wood-600/50 transition-colors"
                            >
                                <div className="w-2 h-2 bg-nature-400 rounded-full shrink-0 shadow-[0_0_8px_#468b73]" />
                                <div>
                                    <p className="text-white text-sm font-medium font-display">{m.label}</p>
                                    <p className="text-wood-500 text-xs font-sans">{m.detail}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Mobile-only visible timeline fallback */}
                    <div className="space-y-8 pt-8 md:hidden border-l border-wood-800 ml-4 pl-6">
                        {education.map((item, i) => (
                            <div key={i} className="relative">
                                <div className="absolute w-2 h-2 bg-wood-500 rounded-full -left-[29px] top-2" />
                                <p className="text-nature-500 text-xs font-mono mb-1">{item.years}</p>
                                <p className="font-medium text-white mb-1 font-display">{item.school}</p>
                                <p className="text-sm text-wood-500 font-sans">{item.details}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </SectionContainer>
    );
};
