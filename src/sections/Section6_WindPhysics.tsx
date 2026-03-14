"use client";

import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { SectionContainer } from '@/components/SectionContainer';
import { Wind } from 'lucide-react';

const Leaf = ({ index, scrollYProgress }: { index: number, scrollYProgress: any }) => {
    // Random initial positions and properties
    const [config] = useState(() => ({
        x: Math.random() * 100,
        delay: Math.random() * 5,
        duration: 3 + Math.random() * 4,
        rotate: Math.random() * 360,
        scale: 0.5 + Math.random() * 1
    }));

    // Scroll based fall
    const y = useTransform(scrollYProgress, [0, 1], [-100, 1200]);
    const xOffset = useTransform(scrollYProgress, [0, 1], [0, (index % 2 === 0 ? 100 : -100) * Math.random()]);
    const rotate = useTransform(scrollYProgress, [0, 1], [config.rotate, config.rotate + 720]);

    return (
        <motion.div
            style={{
                top: `${config.x}%`,
                left: `${config.x}%`,
                y,
                x: xOffset,
                rotate,
                scale: config.scale
            }}
            className="absolute w-4 h-6 bg-nature-500/30 rounded-full blur-[1px] pointer-events-none z-0"
        >
            <div className="w-full h-full bg-gradient-to-br from-nature-400/40 to-transparent rounded-full" />
        </motion.div>
    );
};

export const Section6WindPhysics = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start'],
    });

    const [mounted, setMounted] = useState(false);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    useEffect(() => {
        setMounted(true);
        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const smoothProgress = useSpring(scrollYProgress, { damping: 20, stiffness: 100 });
    const sway = useTransform(smoothProgress, [0, 1], [0, 15]);
    const opacity = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

    return (
        <SectionContainer id="wind-physics" phase="vitality" className="relative min-h-[150vh] overflow-hidden">
            <div ref={containerRef} className="relative z-10 w-full pt-48 flex flex-col items-center">

                {/* Wind Particles (Leaves) */}
                {mounted && [...Array(20)].map((_, i) => (
                    <Leaf key={i} index={i} scrollYProgress={scrollYProgress} />
                ))}

                <motion.div
                    style={{ opacity, rotateZ: sway }}
                    className="text-center relative z-20"
                >
                    <div className="inline-flex items-center gap-3 px-4 py-2 bg-nature-900/40 border border-nature-500/20 rounded-full mb-8 backdrop-blur-md font-mono">
                        <Wind className="w-4 h-4 text-nature-400" />
                        <span className="text-xs text-nature-300 uppercase tracking-widest">Interactive Dynamics</span>
                    </div>

                    <h2 className="text-6xl md:text-9xl font-light font-display text-white tracking-tighter mb-8 leading-[0.9]">
                        Strength in the <span className="italic font-extralight text-nature-400">Wind.</span>
                    </h2>

                    <p className="text-2xl text-nature-100/70 font-light max-w-2xl mx-auto leading-relaxed font-sans">
                        As the tree grows taller, it learns to sway. Developing resilience through interactive challenges and technical problem solving.
                    </p>
                </motion.div>

                {/* Interactive Trunk Overlay that sways */}
                <motion.div
                    style={{ rotateZ: sway, opacity: useTransform(smoothProgress, [0, 0.5], [0, 0.15]) }}
                    className="absolute top-0 w-8 md:w-16 h-[200vh] bg-gradient-to-b from-transparent via-nature-800/20 to-transparent blur-3xl -z-10"
                />
            </div>
        </SectionContainer>
    );
};
