"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface TrunkProps {
  progress: number;
}

export default function Trunk({ progress }: TrunkProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Create a tapered cylinder for the trunk
  const geometry = useMemo(() => {
    const geo = new THREE.CylinderGeometry(0.03, 0.35, 8.5, 16, 32, true);
    geo.translate(0, 4.25, 0); // Origin at bottom
    return geo;
  }, []);

  // Generate a procedural bark texture simulating a GitHub heatmap
  const barkTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Background bark color
      ctx.fillStyle = '#3d1a08';
      ctx.fillRect(0, 0, 512, 512);
      
      // Draw "Heatmap" nodes
      const rows = 10;
      const cols = 40;
      const spacing = 12;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const intensity = Math.random();
          if (intensity > 0.4) {
            ctx.fillStyle = intensity > 0.8 ? '#4ade80' : intensity > 0.6 ? '#166534' : '#14532d';
            ctx.fillRect(c * spacing, r * spacing, 8, 8);
          }
        }
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(1, 4);
    return tex;
  }, []);

  useFrame((state) => {
    if (meshRef.current) {
      const trunkGrowth = THREE.MathUtils.smoothstep(progress, 0.2, 0.9);
      meshRef.current.scale.set(1, trunkGrowth, 1);
      meshRef.current.position.y = -4.5;
      
      const time = state.clock.getElapsedTime();
      const windSpeed = 0.5 + progress * 0.5;
      meshRef.current.rotation.x = Math.sin(time * windSpeed) * 0.02;
      meshRef.current.rotation.z = Math.cos(time * windSpeed * 0.8) * 0.02;
    }
  });

  return (
    <mesh ref={meshRef} geometry={geometry} castShadow receiveShadow>
      <meshStandardMaterial 
        map={barkTexture}
        roughness={0.9} 
        metalness={0.1}
      />
    </mesh>
  );
}
