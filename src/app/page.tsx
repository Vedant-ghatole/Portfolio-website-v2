"use client";

import { useScroll } from "framer-motion";
import TreeScene from "@/components/three/TreeScene";
import { HeroSeed } from "@/components/sections/HeroSeed";
import { RootsEducation } from "@/components/sections/RootsEducation";
import { EmergenceSprout } from "@/components/sections/EmergenceSprout";
import { VitalitySkills } from "@/components/sections/VitalitySkills";
import { ProjectLeaves } from "@/components/sections/ProjectLeaves";
import { AchievementsBloom } from "@/components/sections/AchievementsBloom";
import { ExperienceTrunk } from "@/components/sections/ExperienceTrunk";
import { CanopyStats } from "@/components/sections/CanopyStats";
import { FutureVision } from "@/components/sections/FutureVision";
import { ContactSection } from "@/components/sections/ContactSection";
import Navbar from "@/components/nav/Navbar";
import ScrubberBar from "@/components/ui/ScrubberBar";
import { useState, useEffect, useMemo } from "react";
import * as THREE from "three";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      setProgress(latest);
    });
  }, [scrollYProgress]);

  // Exact HEX colors from Master Prompt for background sync
  const backgroundColor = useMemo(() => {
    const stops = [
      { t: 0.00, c: "#020409" }, // Night
      { t: 0.10, c: "#2E1F14" }, // Pre-dawn
      { t: 0.20, c: "#ff8c42" }, // Dawn orange
      { t: 0.30, c: "#1565c0" }, // Soft morning
      { t: 0.55, c: "#1565c0" }, // Midday
      { t: 0.65, c: "#ff8c42" }, // Golden hour
      { t: 0.74, c: "#ff8c42" }, // Sunset
      { t: 0.82, c: "#3d1a4a" }, // Deep sunset
      { t: 0.90, c: "#020409" }, // Dusk
      { t: 1.00, c: "#020409" }, // Night
    ];

    let start = stops[0];
    let end = stops[stops.length - 1];

    for (let i = 0; i < stops.length - 1; i++) {
      if (progress >= stops[i].t && progress <= stops[i+1].t) {
        start = stops[i];
        end = stops[i+1];
        break;
      }
    }

    const alpha = (progress - start.t) / (end.t - start.t || 1);
    const startColor = new THREE.Color(start.c);
    const endColor = new THREE.Color(end.c);
    startColor.lerp(endColor, alpha);
    
    return `#${startColor.getHexString()}`;
  }, [progress]);

  return (
    <main 
      className="relative min-h-screen transition-colors duration-700 ease-out font-sans"
      style={{ backgroundColor }}
    >
      {/* 3D Background Engine */}
      <TreeScene progress={progress} />

      {/* Global UI Components */}
      <Navbar />
      <ScrubberBar progress={progress} />

      {/* Content Sections */}
      <div className="relative z-10 w-full overflow-hidden">
        <HeroSeed />
        <RootsEducation />
        <EmergenceSprout />
        <VitalitySkills />
        <ProjectLeaves />
        <AchievementsBloom />
        <ExperienceTrunk />
        <CanopyStats />
        <FutureVision />
        <ContactSection />
      </div>
    </main>
  );
}
