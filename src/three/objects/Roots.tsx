"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface RootsProps {
  progress: number;
}

export default function Roots({ progress }: RootsProps) {
  const rootCount = 3;
  
  // Custom curves for roots
  const roots = useMemo(() => {
    return Array.from({ length: rootCount }).map((_, i) => {
      const points = [];
      const angle = (i / rootCount) * Math.PI * 2;
      const radius = 0.1;
      
      // Underground root pathing
      points.push(new THREE.Vector3(0, -4.5, 0));
      points.push(new THREE.Vector3(Math.cos(angle) * 0.5, -4.8, Math.sin(angle) * 0.5));
      points.push(new THREE.Vector3(Math.cos(angle) * 1.5, -5.2, Math.sin(angle) * 1.5));
      points.push(new THREE.Vector3(Math.cos(angle) * 2.5, -5.8, Math.sin(angle) * 2.5));
      
      return new THREE.CatmullRomCurve3(points);
    });
  }, []);

  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (groupRef.current) {
      // Root growth starts at 5% scroll, finishes by 20%
      const rootProgress = THREE.MathUtils.smoothstep(progress, 0.05, 0.2);
      groupRef.current.children.forEach((child, i) => {
        if (child instanceof THREE.Mesh) {
          // Update draw range to simulate growth
          // Note: Standard TubeGeometry doesn't easily support dynamic drawRange in R3F 
          // without manual buffer manipulation, so we'll scale it for now
          child.scale.setScalar(rootProgress);
          child.visible = rootProgress > 0;
        }
      });
    }
  });

  return (
    <group ref={groupRef}>
      {roots.map((curve, i) => (
        <mesh key={i}>
          <tubeGeometry args={[curve, 20, 0.02, 8, false]} />
          <meshStandardMaterial 
            color="#3d1a08" 
            emissive="#60a5fa" 
            emissiveIntensity={0.2} 
            transparent 
            opacity={0.8}
          />
        </mesh>
      ))}
    </group>
  );
}
