"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface SkyDomeProps {
  progress: number;
}

// Exact hex color stops from Master Prompt
const SKY_COLORS = [
  "#020409", // Night (0%)
  "#2E1F14", // Pre-dawn (10%)
  "#ff8c42", // Dawn orange (20%)
  "#1565c0", // Soft morning (30%)
  "#1565c0", // Bright blue (40%)
  "#1565c0", // Midday (55%)
  "#ff8c42", // Golden hour (65%)
  "#ff8c42", // Sunset (74%)
  "#3d1a4a", // Deep sunset (82%)
  "#020409", // Dusk (90%)
  "#020409", // Night (100%)
];

export default function SkyDome({ progress }: SkyDomeProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  const skyColor = useMemo(() => {
    const segments = SKY_COLORS.length - 1;
    const scaledProgress = progress * segments;
    const index = Math.floor(scaledProgress);
    const weight = scaledProgress - index;
    
    const color1 = new THREE.Color(SKY_COLORS[Math.min(index, segments)]);
    const color2 = new THREE.Color(SKY_COLORS[Math.min(index + 1, segments)]);
    
    return color1.lerp(color2, weight);
  }, [progress]);

  return (
    <mesh ref={meshRef} scale={[-1, 1, 1]}>
      <sphereGeometry args={[100, 32, 32]} />
      <meshBasicMaterial color={skyColor} side={THREE.BackSide} />
    </mesh>
  );
}
