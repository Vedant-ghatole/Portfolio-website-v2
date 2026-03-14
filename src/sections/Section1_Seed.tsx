"use client";

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { SectionContainer } from '@/components/SectionContainer';
import { ChevronDown } from 'lucide-react';
import { HeroCanvas } from '@/components/3d/HeroCanvas';

export const Section1Seed = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end start'],
    });

    const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1, 0]);
    const scale = useTransform(scrollYProgress, [0, 1], [1, 1.5]);
    const y = useTransform(scrollYProgress, [0, 1], [0, -100]);

    const titleWords = "Every journey begins with a seed.".split(" ");

    return (
        <SectionContainer id="seed" phase="germination" className="min-h-screen relative overflow-hidden">
            <div ref={containerRef} className="flex flex-col items-center justify-center min-h-screen text-center relative z-10 w-full max-w-3xl mx-auto pt-20">
                <motion.div style={{ opacity, scale, y }} className="space-y-16">

                    {/* Seed Visual with 3D Canvas */}
                    <div className="relative h-[400px] w-full max-w-lg mx-auto">
                        <HeroCanvas />

                        {/* Interactive Soil Bed / Base Reflection */}
                        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-3/4 h-4 bg-gradient-to-r from-transparent via-[#2E1F14]/40 to-transparent blur-xl rounded-full -z-20" />
                    </div>

                    {/* Staggered Typography */}
                    <div className="space-y-6">
                        <h1 className="text-6xl md:text-8xl lg:text-9xl font-extralight text-white tracking-tighter leading-[0.9] font-display max-w-4xl mx-auto text-balance">
                            Every journey begins<br />
                            with a <span className="font-normal text-nature-300 drop-shadow-[0_0_15px_rgba(107,191,89,0.3)] italic">seed.</span>
                        </h1>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 2.5 }}
                            className="pt-12 space-y-3"
                        >
                            <motion.div className="h-px w-24 bg-gradient-to-r from-transparent via-nature-500/50 to-transparent mx-auto mb-8" />
                            <motion.p
                                className="text-3xl md:text-5xl text-white/90 font-display font-light tracking-tight"
                            >
                                Vedant Ghatole
                            </motion.p>
                            <motion.p
                                className="text-nature-400 font-mono tracking-[0.4em] text-[10px] md:text-xs uppercase opacity-70"
                            >
                                Born April 13, 2005 • Computer Engineering
                            </motion.p>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Scroll indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 5.0, duration: 1 }}
                    className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                >
                    <span className="text-nature-500/60 text-xs font-mono tracking-[0.3em] uppercase">Scroll to explore</span>
                    <motion.div
                        animate={{ y: [0, 6, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    >
                        <ChevronDown className="w-5 h-5 text-nature-500/50" />
                    </motion.div>
                </motion.div>

                {/* Floating particles (spores/dust) - Wrapped in client-side check to prevent hydration mismatch */}
                <Particles />
            </div>
        </SectionContainer>
    );
};

const Particles = () => {
    const [isClient, setIsClient] = useState(false);
    useEffect(() => {
        setIsClient(true);
    }, []);

    if (!isClient) return null;

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-0 opacity-50">
            {[...Array(25)].map((_, i) => (
                <motion.div
                    key={i}
                    initial={{ y: "100vh", x: `${Math.random() * 100}vw`, opacity: 0 }}
                    animate={{ y: "-10vh", opacity: [0, 0.8, 0] }}
                    transition={{
                        duration: Math.random() * 12 + 8,
                        repeat: Infinity,
                        ease: "linear",
                        delay: Math.random() * 5,
                    }}
                    className="absolute rounded-full blur-[1px]"
                    style={{
                        width: `${Math.random() * 3 + 1}px`,
                        height: `${Math.random() * 3 + 1}px`,
                        backgroundColor: i % 3 === 0 ? '#c2ded0' : i % 3 === 1 ? '#97c5b2' : '#e0efe6',
                    }}
                />
            ))}
        </div>
    );
};
