"use client";

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { SectionContainer } from '@/components/SectionContainer';
import { Code2, Globe, BrainCircuit, Palette, Users, Sparkles } from 'lucide-react';

const skills = [
    {
        category: "Programming",
        items: ["C", "C++", "Python"],
        align: "left",
        icon: <Code2 className="w-6 h-6" />,
        gradient: "from-blue-500/20 to-indigo-600/20",
        accent: "border-blue-500/30 hover:border-blue-400/60",
        badgeColor: "bg-blue-500/10 text-blue-300 border-blue-500/20",
    },
    {
        category: "Web Development",
        items: ["Next.js", "React", "TailwindCSS", "TypeScript", "JavaScript"],
        align: "right",
        icon: <Globe className="w-6 h-6" />,
        gradient: "from-emerald-500/20 to-teal-600/20",
        accent: "border-emerald-500/30 hover:border-emerald-400/60",
        badgeColor: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
        featured: true,
    },
    {
        category: "Robotics & Hardware",
        items: ["e-Yantra (IITB)", "Arduino", "Sensors", "Control Systems"],
        align: "left",
        icon: <BrainCircuit className="w-6 h-6" />,
        gradient: "from-orange-500/20 to-red-600/20",
        accent: "border-orange-500/30 hover:border-orange-400/60",
        badgeColor: "bg-orange-500/10 text-orange-300 border-orange-500/20",
    },
    {
        category: "UI/UX & Design",
        items: ["Figma", "Canva", "Modern UI", "Brand Identity"],
        align: "right",
        icon: <Palette className="w-6 h-6" />,
        gradient: "from-pink-500/20 to-rose-600/20",
        accent: "border-pink-500/30 hover:border-pink-400/60",
        badgeColor: "bg-pink-500/10 text-pink-300 border-pink-500/20",
    },
    {
        category: "Soft Skills",
        items: ["Leadership", "Project Management", "Public Speaking", "Teamwork"],
        align: "left",
        icon: <Users className="w-6 h-6" />,
        gradient: "from-amber-500/20 to-orange-600/20",
        accent: "border-amber-500/30 hover:border-amber-400/60",
        badgeColor: "bg-amber-500/10 text-amber-300 border-amber-500/20",
    },
];

export const Section4Skills = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start'],
    });

    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

    return (
        <SectionContainer id="skills" phase="emergence" className="relative min-h-[150vh] pb-32">
            <div ref={containerRef} className="relative z-10 w-full pt-32">

                <motion.div style={{ opacity }} className="text-center mb-32 relative">
                    <h2 className="text-6xl md:text-8xl font-light font-display text-wood-100 tracking-tight leading-[0.9]">
                        Branches of <span className="italic font-extralight text-nature-400">Knowledge</span>.
                    </h2>
                    <p className="text-xl text-wood-300/80 font-light max-w-2xl mx-auto mt-6 font-sans">
                        Extending dedicated branches across diverse tech domains. Each leaf representing a tool, each branch a core strength.
                    </p>
                </motion.div>

                <div className="relative w-full max-w-5xl mx-auto flex flex-col gap-16 lg:gap-20 pb-48">
                    {skills.map((skillGroup, index) => {
                        const isLeft = skillGroup.align === 'left';
                        return (
                            <motion.div
                                key={skillGroup.category}
                                initial={{ opacity: 0, x: isLeft ? 50 : -50, filter: 'blur(10px)' }}
                                whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
                                className={`relative flex items-center w-full ${isLeft ? 'justify-start md:pr-[50%]' : 'justify-end md:pl-[50%]'}`}
                            >
                                {/* Branch connector */}
                                <div className={`absolute top-1/2 w-[50%] h-[1px] bg-gradient-to-r ${isLeft ? 'from-transparent to-wood-500/40 right-0' : 'from-wood-500/40 to-transparent left-0'} -z-10 hidden md:block pointer-events-none`} />

                                <div className={`bg-[#0f1712]/60 backdrop-blur-2xl p-8 rounded-3xl border ${skillGroup.accent} w-full transition-all duration-500 shadow-2xl group relative overflow-hidden`}>

                                    {/* Gradient bg on hover */}
                                    <div className={`absolute inset-0 bg-gradient-to-br ${skillGroup.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                                    {/* Featured badge */}
                                    {skillGroup.featured && (
                                        <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 bg-violet-500/10 rounded-full border border-violet-500/20 z-10">
                                            <Sparkles className="w-3 h-3 text-violet-400" />
                                            <span className="text-[10px] font-mono text-violet-300 uppercase tracking-widest">Focus Area</span>
                                        </div>
                                    )}

                                    <div className="relative z-10">
                                        <div className="flex items-center gap-4 mb-6">
                                            <div className="p-3 rounded-xl bg-[#0f1712] border border-white/5 text-nature-400 group-hover:text-white transition-colors shadow-lg">
                                                {skillGroup.icon}
                                            </div>
                                            <h3 className="text-2xl font-light text-nature-100 group-hover:text-white transition-colors tracking-wide font-display">
                                                {skillGroup.category}
                                            </h3>
                                        </div>

                                        <div className="flex flex-wrap gap-2.5">
                                            {skillGroup.items.map((item, i) => (
                                                <motion.span
                                                    key={item}
                                                    initial={{ opacity: 0, scale: 0.8 }}
                                                    whileInView={{ opacity: 1, scale: 1 }}
                                                    viewport={{ once: true }}
                                                    transition={{ delay: 0.3 + i * 0.08 }}
                                                    className={`px-4 py-2 ${skillGroup.badgeColor} text-sm rounded-xl border backdrop-blur-sm transition-all hover:scale-105 cursor-default font-medium font-sans`}
                                                >
                                                    {item}
                                                </motion.span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </SectionContainer>
    );
};
