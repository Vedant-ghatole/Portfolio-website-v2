"use client";

import { motion, MotionValue, useTransform } from 'framer-motion';

interface AnimatedTreeSVGProps {
    scrollYProgress: MotionValue<number>;
}

export const AnimatedTreeSVG = ({ scrollYProgress }: AnimatedTreeSVGProps) => {
    // Progressive reveal of tree parts
    const trunkPath = useTransform(scrollYProgress, [0, 0.25], [0, 1]);
    const branch1 = useTransform(scrollYProgress, [0.2, 0.4], [0, 1]);
    const branch2 = useTransform(scrollYProgress, [0.25, 0.45], [0, 1]);
    const branch3 = useTransform(scrollYProgress, [0.3, 0.5], [0, 1]);
    const branch4 = useTransform(scrollYProgress, [0.35, 0.55], [0, 1]);
    const branch5 = useTransform(scrollYProgress, [0.4, 0.6], [0, 1]);
    const branch6 = useTransform(scrollYProgress, [0.45, 0.65], [0, 1]);

    // Canopy opacity
    const canopyOpacity = useTransform(scrollYProgress, [0.5, 0.75], [0, 1]);
    const canopyScale = useTransform(scrollYProgress, [0.5, 0.8], [0.5, 1]);

    // Roots
    const rootPath1 = useTransform(scrollYProgress, [0.05, 0.2], [0, 1]);
    const rootPath2 = useTransform(scrollYProgress, [0.08, 0.22], [0, 1]);
    const rootPath3 = useTransform(scrollYProgress, [0.1, 0.25], [0, 1]);

    // Overall opacity
    const opacity = useTransform(scrollYProgress, [0, 0.05], [0, 0.35]);

    return (
        <motion.div
            style={{ opacity }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[90vh] max-w-[1200px] max-h-[900px] pointer-events-none -z-[5]"
        >
            <svg
                viewBox="0 0 800 700"
                className="w-full h-full"
                fill="none"
                preserveAspectRatio="xMidYMid meet"
            >
                <defs>
                    {/* Trunk gradient */}
                    <linearGradient id="trunkGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#68a68f" stopOpacity="0.6" />
                        <stop offset="40%" stopColor="#8c6450" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="#5e4236" stopOpacity="0.4" />
                    </linearGradient>

                    {/* Branch gradient */}
                    <linearGradient id="branchGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#714e3d" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="#97c5b2" stopOpacity="0.3" />
                    </linearGradient>

                    {/* Root gradient */}
                    <linearGradient id="rootGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#5e4236" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#2a1d17" stopOpacity="0.2" />
                    </linearGradient>

                    {/* Canopy gradient */}
                    <radialGradient id="canopyGrad" cx="50%" cy="30%" r="50%">
                        <stop offset="0%" stopColor="#97c5b2" stopOpacity="0.15" />
                        <stop offset="50%" stopColor="#468b73" stopOpacity="0.1" />
                        <stop offset="100%" stopColor="#1e3b33" stopOpacity="0.05" />
                    </radialGradient>

                    {/* Glow filter */}
                    <filter id="treeGlow">
                        <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* Roots */}
                <motion.path
                    d="M 400 520 Q 380 560 320 620 Q 290 650 250 670"
                    stroke="url(#rootGrad)" strokeWidth="5" strokeLinecap="round"
                    style={{ pathLength: rootPath1 }}
                />
                <motion.path
                    d="M 400 520 Q 420 570 480 630 Q 510 650 550 670"
                    stroke="url(#rootGrad)" strokeWidth="4" strokeLinecap="round"
                    style={{ pathLength: rootPath2 }}
                />
                <motion.path
                    d="M 400 520 Q 400 580 400 640 Q 400 660 390 680"
                    stroke="url(#rootGrad)" strokeWidth="3" strokeLinecap="round"
                    style={{ pathLength: rootPath3 }}
                />

                {/* Main trunk */}
                <motion.path
                    d="M 400 520 Q 398 450 400 350 Q 402 280 400 200"
                    stroke="url(#trunkGrad)" strokeWidth="14" strokeLinecap="round"
                    filter="url(#treeGlow)"
                    style={{ pathLength: trunkPath }}
                />

                {/* Inner trunk texture */}
                <motion.path
                    d="M 398 500 Q 397 420 399 340 Q 401 270 399 210"
                    stroke="#5e4236" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.2"
                    style={{ pathLength: trunkPath }}
                />

                {/* Branches - Left */}
                <motion.path
                    d="M 400 350 Q 350 330 280 300 Q 240 280 200 250"
                    stroke="url(#branchGrad)" strokeWidth="6" strokeLinecap="round"
                    style={{ pathLength: branch1 }}
                />
                <motion.path
                    d="M 400 300 Q 340 270 270 220 Q 240 200 210 170"
                    stroke="url(#branchGrad)" strokeWidth="5" strokeLinecap="round"
                    style={{ pathLength: branch3 }}
                />
                <motion.path
                    d="M 400 260 Q 370 230 330 180 Q 310 150 280 120"
                    stroke="url(#branchGrad)" strokeWidth="4" strokeLinecap="round"
                    style={{ pathLength: branch5 }}
                />

                {/* Branches - Right */}
                <motion.path
                    d="M 400 370 Q 450 350 530 320 Q 570 300 610 270"
                    stroke="url(#branchGrad)" strokeWidth="6" strokeLinecap="round"
                    style={{ pathLength: branch2 }}
                />
                <motion.path
                    d="M 400 310 Q 460 280 540 240 Q 580 220 610 190"
                    stroke="url(#branchGrad)" strokeWidth="5" strokeLinecap="round"
                    style={{ pathLength: branch4 }}
                />
                <motion.path
                    d="M 400 250 Q 430 220 480 170 Q 510 140 540 110"
                    stroke="url(#branchGrad)" strokeWidth="4" strokeLinecap="round"
                    style={{ pathLength: branch6 }}
                />

                {/* Canopy / leaf cloud */}
                <motion.ellipse
                    cx="400" cy="200" rx="250" ry="170"
                    fill="url(#canopyGrad)"
                    style={{ opacity: canopyOpacity, scale: canopyScale }}
                />

                {/* Small leaf clusters */}
                <motion.g style={{ opacity: canopyOpacity }}>
                    {[
                        { cx: 280, cy: 180, r: 25 },
                        { cx: 340, cy: 130, r: 30 },
                        { cx: 420, cy: 110, r: 35 },
                        { cx: 500, cy: 140, r: 28 },
                        { cx: 530, cy: 200, r: 22 },
                        { cx: 260, cy: 240, r: 20 },
                        { cx: 460, cy: 100, r: 25 },
                        { cx: 350, cy: 90, r: 20 },
                        { cx: 380, cy: 160, r: 30 },
                        { cx: 440, cy: 180, r: 28 },
                    ].map((leaf, i) => (
                        <circle
                            key={i}
                            cx={leaf.cx}
                            cy={leaf.cy}
                            r={leaf.r}
                            fill="#468b73"
                            fillOpacity={0.08 + (i % 3) * 0.03}
                        />
                    ))}
                </motion.g>

                {/* Seed at the base (always visible) */}
                <motion.circle
                    cx="400" cy="530" r="8"
                    fill="#8c6450"
                    fillOpacity={useTransform(scrollYProgress, [0, 0.05], [0.4, 0.15])}
                />
            </svg>
        </motion.div>
    );
};
