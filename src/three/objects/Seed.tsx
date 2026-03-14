"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface SeedProps {
  progress: number;
}

export default function Seed({ progress }: SeedProps) {
  const seedRef = useRef<THREE.Mesh>(null);
  const lightRef = useRef<THREE.PointLight>(null);

  // Pulse effect based on time
  useFrame((state) => {
    if (lightRef.current) {
      const time = state.clock.getElapsedTime();
      const pulse = 0.55 + Math.sin(time * 2) * 0.25; // 0.3 to 0.8
      lightRef.current.intensity = pulse * (progress < 0.2 ? 1 : 0);
    }

    if (seedRef.current) {
      const time = state.clock.getElapsedTime();
      const scalePulse = 0.97 + Math.sin(time * 2) * 0.03; // 0.97 to 1.03
      
      // Hide seed after sprout grows significantly
      const visibility = progress < 0.2 ? 1 : Math.max(0, 1 - (progress - 0.2) * 10);
      seedRef.current.scale.setScalar(scalePulse * visibility);
      
      // Crack animation at t=0.14
      if (progress > 0.14) {
        // We could swap the geometry or add crack lines here
        // For now, we'll simulate the "opening" by slight rotation
        seedRef.current.rotation.y = (progress - 0.14) * 2;
      }
    }
  });

  return (
    <group position={[0, -4.5, 0]}>
      <mesh ref={seedRef} castShadow>
        <sphereGeometry args={[0.12, 32, 32]} />
        <meshStandardMaterial color="#2E1F14" roughness={0.8} />
      </mesh>
      
      <pointLight
        ref={lightRef}
        color="#ff8c42" // Amber pulse
        distance={2}
        decay={2}
      />
    </group>
  );
}
