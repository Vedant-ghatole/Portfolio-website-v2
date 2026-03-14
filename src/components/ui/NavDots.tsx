"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const SECTIONS = [
  "Hero", "Education", "Emergence", "Skills", 
  "Projects", "Achievements", "Experience", "Stats", "Vision", "Contact"
];

export function NavDots() {
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight / 2;
      const sections = SECTIONS.map(id => document.getElementById(id.toLowerCase()));
      
      sections.forEach((section, i) => {
        if (section && scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
          setActiveSection(i);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col gap-4">
      {SECTIONS.map((name, i) => (
        <div key={i} className="group relative flex items-center justify-end">
          <span className="absolute right-8 px-2 py-1 rounded bg-white/10 text-[10px] text-white/60 font-medium uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none backdrop-blur-md border border-white/5">
            {name}
          </span>
          <button
            onClick={() => scrollToSection(name)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              activeSection === i 
                ? "bg-green-400 scale-150 shadow-[0_0_10px_rgba(74,222,128,0.5)]" 
                : "bg-white/20 hover:bg-white/40"
            }`}
          />
        </div>
      ))}
    </div>
  );
}
