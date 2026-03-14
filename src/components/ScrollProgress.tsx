"use client";

import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';

export const ScrollProgress = () => {
    const { scrollYProgress } = useScroll();
    const smoothProgress = useSpring(scrollYProgress, { damping: 30, stiffness: 100 });
    const width = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

    // Color transitions from seed-brown → nature-green → sky-blue
    const backgroundColor = useTransform(
        smoothProgress,
        [0, 0.3, 0.7, 1],
        ['#8c6450', '#468b73', '#68a68f', '#38bdf8']
    );

    const boxShadow = useTransform(
        smoothProgress,
        [0, 0.3, 0.7, 1],
        [
            '0 0 15px rgba(140, 100, 80, 0.5)',
            '0 0 15px rgba(70, 139, 115, 0.5)',
            '0 0 15px rgba(104, 166, 143, 0.5)',
            '0 0 15px rgba(56, 189, 248, 0.5)',
        ]
    );

    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(true), 3200);
        return () => clearTimeout(timer);
    }, []);

    if (!isVisible) return null;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="fixed top-0 left-0 right-0 z-[60] h-[3px]"
        >
            <motion.div
                className="h-full rounded-r-full"
                style={{ width, backgroundColor, boxShadow }}
            />
        </motion.div>
    );
};
