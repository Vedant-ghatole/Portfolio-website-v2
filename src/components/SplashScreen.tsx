"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

export const SplashScreen = () => {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(false), 2800);
        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: 'easeInOut' }}
                    className="fixed inset-0 z-[100] bg-[#0a0f0c] flex flex-col items-center justify-center pointer-events-auto"
                >
                    {/* Radial glow behind the seed */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 0.5, scale: 1 }}
                        transition={{ duration: 1.5, ease: 'easeOut' }}
                        className="absolute w-[400px] h-[400px] bg-gradient-radial from-nature-500/15 to-transparent rounded-full blur-[80px]"
                    />

                    {/* Falling seed */}
                    <motion.div
                        initial={{ y: -120, opacity: 0, scale: 0.5, rotate: -30 }}
                        animate={{ y: 0, opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                        className="relative z-10"
                    >
                        <div className="w-16 h-16 bg-gradient-to-br from-[#8c6450] to-[#3f2a20] rounded-full shadow-[0_0_60px_rgba(151,197,178,0.4)]">
                            <div className="absolute top-2 right-3 w-5 h-5 bg-white/20 rounded-full blur-sm" />
                        </div>
                    </motion.div>

                    {/* Impact ripple */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: [0, 0.4, 0], scale: [0, 3, 5] }}
                        transition={{ duration: 1.5, delay: 1.0, ease: 'easeOut' }}
                        className="absolute w-16 h-16 border border-nature-400/30 rounded-full"
                    />

                    {/* Text */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.4 }}
                        className="mt-12 text-nature-300/70 text-lg font-light tracking-[0.3em] uppercase z-10"
                    >
                        A seed was planted...
                    </motion.p>

                    {/* Date - April 13, 2005 */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.5 }}
                        transition={{ duration: 0.6, delay: 2.0 }}
                        className="mt-3 text-wood-500/50 text-sm font-mono tracking-widest z-10"
                    >
                        13 · 04 · 2005
                    </motion.p>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
