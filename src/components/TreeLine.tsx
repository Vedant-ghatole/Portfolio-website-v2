"use client";

import { motion, MotionValue, useTransform } from 'framer-motion';

interface TreeLineProps {
    scrollYProgress: MotionValue<number>;
}

export const TreeLine = ({ scrollYProgress }: TreeLineProps) => {
    const height = useTransform(scrollYProgress, [0, 0.95], ['0%', '100%']);
    const width = useTransform(scrollYProgress, [0, 0.3, 0.6, 1], [4, 12, 22, 32]);
    const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.2, 0.5, 0.3]);
    const glowSpread = useTransform(scrollYProgress, [0, 1], [10, 40]);

    return (
        <div className="fixed left-1/2 top-0 bottom-0 -translate-x-1/2 w-16 -z-10 pointer-events-none flex justify-center">
            {/* Outer glow (soft ambient light around the trunk) */}
            <motion.div
                className="absolute rounded-full blur-xl"
                style={{
                    height,
                    width: useTransform(width, (w) => w * 3),
                    opacity: glowOpacity,
                    background: 'linear-gradient(to bottom, rgba(151,197,178,0.3), rgba(140,100,80,0.2), rgba(63,42,32,0.15))',
                    transformOrigin: 'top',
                }}
            />

            {/* Main trunk */}
            <motion.div
                className="relative overflow-hidden rounded-full"
                style={{
                    height,
                    width,
                    transformOrigin: 'top',
                }}
            >
                {/* Base gradient */}
                <motion.div
                    className="absolute inset-0"
                    style={{
                        background: useTransform(
                            scrollYProgress,
                            [0, 0.15, 0.4, 0.7, 1],
                            [
                                'linear-gradient(to bottom, #97c5b2, #68a68f)',
                                'linear-gradient(to bottom, #68a68f, #a37b67)',
                                'linear-gradient(to bottom, #a37b67, #714e3d)',
                                'linear-gradient(to bottom, #714e3d, #5e4236)',
                                'linear-gradient(to bottom, #5e4236, #3f2a20)',
                            ]
                        ),
                    }}
                />

                {/* Bark texture lines */}
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute left-[20%] top-0 w-[1px] h-full bg-gradient-to-b from-transparent via-white/30 to-transparent" />
                    <div className="absolute left-[50%] top-[10%] w-[1px] h-[80%] bg-gradient-to-b from-transparent via-black/30 to-transparent" />
                    <div className="absolute left-[75%] top-[5%] w-[1px] h-[90%] bg-gradient-to-b from-transparent via-white/20 to-transparent" />
                    <div className="absolute left-[35%] top-[20%] w-[1px] h-[60%] bg-gradient-to-b from-transparent via-black/20 to-transparent" />
                </div>
            </motion.div>

            {/* Narrative Mile-markers */}
            <div className="absolute inset-0 pointer-events-none">
                {[
                    { label: "Germination", progress: 0.05 },
                    { label: "Emergence", progress: 0.25 },
                    { label: "Vitality", progress: 0.55 },
                    { label: "Maturity", progress: 0.85 },
                    { label: "Legacy", progress: 0.98 },
                ].map((phase, idx) => (
                    <PhaseMarker
                        key={phase.label}
                        label={phase.label}
                        progress={phase.progress}
                        scrollYProgress={scrollYProgress}
                        isLeft={idx % 2 === 0}
                    />
                ))}
            </div>

            {/* Inner shadow for depth */}
            <motion.div
                className="absolute rounded-full"
                style={{
                    height,
                    width,
                    transformOrigin: 'top',
                    boxShadow: useTransform(
                        glowSpread,
                        (s) => `inset 2px 0 ${s / 3}px rgba(0,0,0,0.3), inset -2px 0 ${s / 3}px rgba(0,0,0,0.2), 0 0 ${s}px rgba(63,42,32,0.3)`
                    ),
                }}
            />
        </div>
    );
};

const PhaseMarker = ({ label, progress, scrollYProgress, isLeft }: { label: string, progress: number, scrollYProgress: MotionValue<number>, isLeft: boolean }) => {
    const opacity = useTransform(scrollYProgress, [Math.max(0, progress - 0.05), progress, Math.min(1, progress + 0.05)], [0, 1, 0]);
    const scale = useTransform(scrollYProgress, [Math.max(0, progress - 0.05), progress, Math.min(1, progress + 0.05)], [0.8, 1.1, 0.8]);
    const xOffset = isLeft ? -80 : 80;

    return (
        <motion.div
            style={{
                top: `${progress * 100}%`,
                opacity,
                scale,
                x: useTransform(scrollYProgress, [Math.max(0, progress - 0.05), progress], [isLeft ? -40 : 40, xOffset])
            }}
            className={`absolute flex items-center gap-3 whitespace-nowrap`}
        >
            {isLeft && <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-nature-400/80">{label}</span>}
            <div className="w-2 h-2 rounded-full bg-nature-400 shadow-[0_0_10px_rgba(104,166,143,0.8)]" />
            {!isLeft && <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-nature-400/80">{label}</span>}
        </motion.div>
    );
};
