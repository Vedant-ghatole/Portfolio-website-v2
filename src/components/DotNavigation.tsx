"use client";

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const sections = [
    { id: 'seed', label: 'Seed', emoji: '🌱' },
    { id: 'roots', label: 'Roots', emoji: '🌿' },
    { id: 'sprout', label: 'Sprout', emoji: '🌱' },
    { id: 'plant', label: 'Skills', emoji: '🌿' },
    { id: 'projects', label: 'Projects', emoji: '🍃' },
    { id: 'achievements', label: 'Achievements', emoji: '🏆' },
    { id: 'experience', label: 'Experience', emoji: '💼' },
    { id: 'present', label: 'Present', emoji: '🌳' },
    { id: 'future', label: 'Future', emoji: '🌞' },
    { id: 'contact', label: 'Contact', emoji: '📬' },
];

export const DotNavigation = () => {
    const [activeSection, setActiveSection] = useState('seed');
    const [hoveredDot, setHoveredDot] = useState<string | null>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Delay visibility to avoid showing during splash screen
        const showTimer = setTimeout(() => setIsVisible(true), 3200);

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && entry.intersectionRatio >= 0.3) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            { threshold: 0.3 }
        );

        // Observe all sections
        sections.forEach(({ id }) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        return () => {
            clearTimeout(showTimer);
            observer.disconnect();
        };
    }, []);

    const scrollToSection = (id: string) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    if (!isVisible) return null;

    return (
        <motion.nav
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-50 flex flex-col items-end gap-3"
            aria-label="Section navigation"
        >
            {sections.map(({ id, label, emoji }) => {
                const isActive = activeSection === id;
                return (
                    <div
                        key={id}
                        className="relative flex items-center gap-3"
                        onMouseEnter={() => setHoveredDot(id)}
                        onMouseLeave={() => setHoveredDot(null)}
                    >
                        {/* Hover label */}
                        <AnimatePresence>
                            {hoveredDot === id && (
                                <motion.div
                                    initial={{ opacity: 0, x: 10, scale: 0.9 }}
                                    animate={{ opacity: 1, x: 0, scale: 1 }}
                                    exit={{ opacity: 0, x: 10, scale: 0.9 }}
                                    transition={{ duration: 0.15 }}
                                    className="absolute right-8 bg-[#1a2e24]/95 backdrop-blur-xl text-nature-100 text-xs font-medium px-3 py-1.5 rounded-lg border border-nature-700/40 whitespace-nowrap shadow-xl pointer-events-none font-sans"
                                >
                                    <span className="mr-1.5">{emoji}</span>{label}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Dot */}
                        <button
                            onClick={() => scrollToSection(id)}
                            aria-label={`Navigate to ${label}`}
                            className={`relative w-3 h-3 rounded-full transition-all duration-300 cursor-pointer
                                ${isActive
                                    ? 'bg-nature-400 shadow-[0_0_12px_rgba(104,166,143,0.6)] scale-125'
                                    : 'bg-white/20 hover:bg-white/40 hover:scale-110'
                                }`}
                        >
                            {isActive && (
                                <motion.div
                                    layoutId="activeDotRing"
                                    className="absolute -inset-1.5 border border-nature-400/40 rounded-full"
                                    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                                />
                            )}
                        </button>
                    </div>
                );
            })}
        </motion.nav>
    );
};
