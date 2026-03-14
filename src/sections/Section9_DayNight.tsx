"use client";

import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { SectionContainer } from '@/components/SectionContainer';
import { Sunset, Moon, Sun } from 'lucide-react';

export const Section9DayNight = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [mounted, setMounted] = useState(false);
    useEffect(() => { setMounted(true); }, []);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start'],
    });

    const smoothProgress = useSpring(scrollYProgress, { damping: 20, stiffness: 100 });
    const bgOpacity = useTransform(smoothProgress, [0, 0.5, 1], [0, 0.5, 1]);
    const skyColor = useTransform(smoothProgress,
        [0, 0.5, 1],
        ["rgba(31, 77, 58, 0.1)", "rgba(255, 126, 95, 0.3)", "rgba(10, 20, 35, 0.8)"]
    );

    // Star particles for the night phase
    const [stars] = useState(() => [...Array(40)].map(() => ({
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        size: Math.random() * 2 + 1,
        delay: Math.random() * 3
    })));

    return (
        <SectionContainer id="day-night" phase="maturity" className="relative min-h-[140vh] overflow-hidden">
            {/* Dynamic Background Overlay */}
            <motion.div
                style={{ backgroundColor: skyColor, opacity: bgOpacity }}
                className="absolute inset-0 -z-10 transition-colors duration-1000"
            />

            {/* Starfield - only visible when dark */}
            <motion.div
                style={{ opacity: useTransform(smoothProgress, [0.7, 1], [0, 1]) }}
                className="absolute inset-0 -z-10"
            >
                {mounted && stars.map((star: any, i: number) => (
                    <motion.div
                        key={i}
                        animate={{ opacity: [0.2, 1, 0.2] }}
                        transition={{ duration: 2 + Math.random() * 2, repeat: Infinity, delay: star.delay }}
                        className="absolute bg-white rounded-full blur-[1px]"
                        style={{ top: star.top, left: star.left, width: star.size, height: star.size }}
                    />
                ))}
            </motion.div>

            <div ref={containerRef} className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center px-4 pt-48">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="space-y-12 max-w-4xl"
                >
                    <div className="flex items-center justify-center gap-12 mb-12">
                        <motion.div style={{
                            opacity: useTransform(smoothProgress, [0, 0.2], [1, 0]),
                            scale: useTransform(smoothProgress, [0, 0.2], [1, 0.5])
                        }}>
                            <Sun className="w-16 h-16 text-yellow-500/50 blur-[1px]" />
                        </motion.div>
                        <motion.div style={{
                            opacity: useTransform(smoothProgress, [0.3, 0.7], [0, 1]),
                            scale: useTransform(smoothProgress, [0.4, 0.6], [0.8, 1.2])
                        }}>
                            <Sunset className="w-24 h-24 text-orange-500/50 blur-[2px]" />
                        </motion.div>
                        <motion.div style={{
                            opacity: useTransform(smoothProgress, [0.8, 1], [0, 1]),
                            scale: useTransform(smoothProgress, [0.8, 1], [0.5, 1])
                        }}>
                            <Moon className="w-16 h-16 text-blue-200/50 blur-[1px]" />
                        </motion.div>
                    </div>

                    <h2 className="text-6xl md:text-9xl font-light font-display text-white tracking-tighter leading-[0.9]">
                        From Growth to<br />
                        <span className="italic font-extralight text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-nature-400 to-blue-400">Reflection.</span>
                    </h2>

                    <p className="text-2xl text-nature-100/70 font-light max-w-2xl mx-auto leading-relaxed font-sans">
                        The colors of the journey deepen as we reach the canopy. From the bright ambition of the morning to the deep, starlit reflection of the night.
                    </p>
                </motion.div>
            </div>
        </SectionContainer>
    );
};
