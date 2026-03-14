"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Flowers({ progress }: { progress: number }) {
  const count = 6;
  const flowers = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => ({
      position: new THREE.Vector3(
        (Math.random() - 0.5) * 4,
        6 + Math.random() * 2,
        (Math.random() - 0.5) * 4
      ),
      delay: i * 0.05
    }));
  }, []);

  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (groupRef.current) {
      // Bloom starts at 70%, full by 85%
      const bloom = THREE.MathUtils.smoothstep(progress, 0.65, 0.8);
      groupRef.current.scale.setScalar(bloom);
    }
  });

  return (
    <group ref={groupRef} position={[0, -4.5, 0]}>
      {flowers.map((f, i) => (
        <group key={i} position={f.position}>
          {/* Petals */}
          {Array.from({ length: 5 }).map((_, j) => (
            <mesh key={j} rotation={[0, (j / 5) * Math.PI * 2, 0.5]}>
              <sphereGeometry args={[0.08, 8, 8]} scale={[1, 0.2, 0.5]} />
              <meshStandardMaterial color="#ffc0cb" roughness={0.4} />
            </mesh>
          ))}
          {/* Stamen */}
          <mesh>
             <sphereGeometry args={[0.03, 8, 8]} />
             <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={0.5} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
