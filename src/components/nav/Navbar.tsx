"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";

const LINKS = [
  { name: "Home", href: "#hero" },
  { name: "Roots", href: "#education" },
  { name: "Growth", href: "#skills" },
  { name: "Leaves", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  return (
    <motion.nav
      variants={{
        visible: { y: 0 },
        hidden: { y: -100 },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="fixed top-8 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-full glass border border-white/5 flex items-center gap-8"
    >
      {LINKS.map((link) => (
        <a
          key={link.name}
          href={link.href}
          className="text-sm font-medium text-white/60 hover:text-white transition-colors relative group"
        >
          {link.name}
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-prog group-hover:w-full transition-all duration-300" />
        </a>
      ))}
    </motion.nav>
  );
}
