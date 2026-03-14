"use client";

import { useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export function useScrollProgress() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    return smoothProgress.on("change", (latest) => {
      setProgress(latest);
    });
  }, [smoothProgress]);

  return progress;
}
