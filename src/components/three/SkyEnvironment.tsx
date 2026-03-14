"use client";

import { useFrame } from "@react-three/fiber";
import { Sky, Stars, Environment } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

export function SkyEnvironment({ progress }: { progress: number }) {
  const sunRef = useRef<THREE.DirectionalLight>(null);

  // Exact color stops from Master Prompt
  const colors = {
    night: "#020409",
    dawn: "#0d1f3c",
    morning: "#1a4a8a",
    midday: "#1565c0",
    goldenHour: "#ff8c42",
    sunset: "#ff4500",
    dusk: "#3d1a4a",
  };

  const currentBg = useMemo(() => {
    const night = new THREE.Color(colors.night);
    const dawn = new THREE.Color(colors.dawn);
    const midday = new THREE.Color(colors.midday);
    const golden = new THREE.Color(colors.goldenHour);
    const sunset = new THREE.Color(colors.sunset);
    const dusk = new THREE.Color(colors.dusk);

    if (progress < 0.1) return night.clone().lerp(dawn, progress / 0.1);
    if (progress < 0.4) return dawn.clone().lerp(midday, (progress - 0.1) / 0.3);
    if (progress < 0.7) return midday.clone().lerp(golden, (progress - 0.4) / 0.3);
    if (progress < 0.85) return golden.clone().lerp(sunset, (progress - 0.7) / 0.15);
    if (progress < 0.95) return sunset.clone().lerp(dusk, (progress - 0.85) / 0.1);
    return dusk.clone().lerp(night, (progress - 0.95) / 0.05);
  }, [progress]);

  useFrame((state) => {
    // Sync scene background and fog
    state.scene.background = currentBg;
    if (state.scene.fog && state.scene.fog instanceof THREE.Fog) {
      state.scene.fog.color = currentBg;
    }

    // Move sun in arc
    if (sunRef.current) {
      const sunTheta = Math.PI * (progress - 0.2); // Start negative height
      sunRef.current.position.set(
        Math.cos(sunTheta) * 20,
        Math.sin(sunTheta) * 20,
        -10
      );
      // Brightness dips under soil
      sunRef.current.intensity = Math.max(0, Math.sin(sunTheta)) * 1.5;
    }
  });

  return (
    <>
      {progress > 0.78 && (
        <Stars 
          radius={100} 
          depth={50} 
          count={5000} 
          factor={4} 
          saturation={0} 
          fade 
          speed={1} 
        />
      )}
      
      <directionalLight
        ref={sunRef}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      
      <Environment preset="night" />
      
      {/* Soil glow light for hero */}
      {progress < 0.15 && (
        <pointLight
          position={[0, -4.5, 0]}
          intensity={0.8}
          color="#ff8c00" // Seed pulse amber
        />
      )}
    </>
  );
}
