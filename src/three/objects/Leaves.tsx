"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { portfolioData } from "@/data/portfolio";

interface LeavesProps {
  progress: number;
}

export default function Leaves({ progress }: LeavesProps) {
  const ambientCount = 800;
  const repoCount = portfolioData.repos.length; // 11
  
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const repoGroupRef = useRef<THREE.Group>(null);

  // Generate ambient leaf positions
  const ambientLeaves = useMemo(() => {
    const dummy = new THREE.Object3D();
    const leafData = [];
    
    for (let i = 0; i < ambientCount; i++) {
      // Spiral/Cloud distribution around canopy heights (5-8 units)
      const r = 1 + Math.random() * 3;
      const theta = Math.random() * Math.PI * 2;
      const y = 4 + Math.random() * 4;
      
      dummy.position.set(
        Math.cos(theta) * r,
        y,
        Math.sin(theta) * r
      );
      dummy.rotation.set(Math.random(), Math.random(), Math.random());
      dummy.scale.setScalar(0.05 + Math.random() * 0.05);
      dummy.updateMatrix();
      leafData.push(dummy.matrix.clone());
    }
    return leafData;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Ambient leaves animation
    if (meshRef.current) {
      // Reveal leaves between 55% and 100%
      const reveal = THREE.MathUtils.smoothstep(progress, 0.45, 0.65);
      meshRef.current.scale.setScalar(reveal);
      meshRef.current.visible = reveal > 0;
    }

    // Repo leaves bobbing & glow
    if (repoGroupRef.current) {
      const repoReveal = THREE.MathUtils.smoothstep(progress, 0.6, 0.7);
      repoGroupRef.current.scale.setScalar(repoReveal);
      repoGroupRef.current.children.forEach((child, i) => {
        child.position.y += Math.sin(time * 1.2 + i) * 0.002;
        if (child instanceof THREE.Mesh) {
          const mat = child.material as THREE.MeshStandardMaterial;
          mat.emissiveIntensity = 0.5 + Math.sin(time * 2 + i) * 0.3;
        }
      });
    }
  });

  return (
    <group position={[0, -4.5, 0]}>
      {/* Ambient Canopy */}
      <instancedMesh ref={meshRef} args={[undefined, undefined, ambientCount]}>
        <sphereGeometry args={[1, 4, 4]} />
        <meshStandardMaterial color="#2d6a1f" roughness={0.6} />
        {ambientLeaves.map((matrix, i) => (
          <primitive key={i} object={matrix} attach={`instanceMatrix`} />
        ))}
      </instancedMesh>

      {/* Interactive Repo Leaves */}
      <group ref={repoGroupRef}>
        {portfolioData.repos.map((repo, i) => {
          const angle = (i / repoCount) * Math.PI * 2;
          return (
            <mesh 
              key={i} 
              position={[Math.cos(angle) * 3, 6 + (i % 3), Math.sin(angle) * 3]}
              scale={0.15}
            >
              <sphereGeometry args={[1, 16, 16]} />
              <meshStandardMaterial 
                color={repo.color} 
                emissive={repo.color} 
                emissiveIntensity={0.5} 
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}
