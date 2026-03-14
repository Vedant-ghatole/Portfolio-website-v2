"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Fireflies({ progress }: { progress: number }) {
  const count = 12;
  
  const flies = useMemo(() => {
    return Array.from({ length: count }).map(() => ({
      curve: new THREE.CatmullRomCurve3([
        new THREE.Vector3((Math.random() - 0.5) * 10, 5 + Math.random() * 5, (Math.random() - 0.5) * 10),
        new THREE.Vector3((Math.random() - 0.5) * 10, 5 + Math.random() * 5, (Math.random() - 0.5) * 10),
        new THREE.Vector3((Math.random() - 0.5) * 10, 5 + Math.random() * 5, (Math.random() - 0.5) * 10),
      ], true),
      speed: 0.1 + Math.random() * 0.2,
      offset: Math.random() * Math.PI * 2
    }));
  }, []);

  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      // Active between 82% and 100%
      const visibility = THREE.MathUtils.smoothstep(progress, 0.82, 0.9);
      groupRef.current.visible = visibility > 0;
      
      const time = state.clock.getElapsedTime();
      
      groupRef.current.children.forEach((child, i) => {
        const fly = flies[i];
        if (!fly) return;
        
        const t = (time * fly.speed + fly.offset) % 1;
        const pos = fly.curve.getPoint(t);
        child.position.copy(pos);
        
        if (child instanceof THREE.PointLight) {
          child.intensity = (0.5 + Math.sin(time * 3 + fly.offset) * 0.5) * visibility;
        }
      });
    }
  });

  return (
    <group ref={groupRef}>
      {flies.map((_, i) => (
        <pointLight
          key={i}
          color="#aaff44" // Green-yellow
          distance={3}
          decay={2}
        />
      ))}
    </group>
  );
}
