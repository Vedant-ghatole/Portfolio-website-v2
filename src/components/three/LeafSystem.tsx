"use client";

import { useFrame } from "@react-three/fiber";
import { useRef, useMemo, useState } from "react";
import * as THREE from "three";
import { Html } from "@react-three/drei";
import { portfolioData } from "@/data/portfolio";

export function LeafSystem({ progress }: { progress: number }) {
  const ambientLeavesRef = useRef<THREE.InstancedMesh>(null);
  
  const count = 800; // Dense canopy
  const tempObject = new THREE.Object3D();

  // Positions for 800 ambient leaves distributed around branches
  const leafData = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => {
      // Spiral/Clustered distribution
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      const r = 1.5 + Math.random() * 2.5;
      
      return {
        pos: [
          r * Math.sin(phi) * Math.cos(theta),
          5 + (Math.random() * 4), // Canopy height range
          r * Math.sin(phi) * Math.sin(theta),
        ],
        rot: [Math.random() * Math.PI, Math.random() * Math.PI, 0],
        scale: 0.08 + Math.random() * 0.12,
        phase: Math.random() * Math.PI * 2,
      };
    });
  }, []);

  useFrame((state) => {
    const leafOpacity = THREE.MathUtils.smoothstep(progress, 0.5, 0.75);
    
    if (ambientLeavesRef.current) {
      leafData.forEach((l, i) => {
        const time = state.clock.elapsedTime;
        const sway = Math.sin(time * 0.5 + l.phase) * 0.1;
        
        tempObject.position.set(l.pos[0] + sway, l.pos[1], l.pos[2]);
        tempObject.rotation.set(l.rot[0] + sway, l.rot[1], sway);
        
        const s = l.scale * leafOpacity;
        tempObject.scale.set(s, s, s);
        tempObject.updateMatrix();
        ambientLeavesRef.current!.setMatrixAt(i, tempObject.matrix);
      });
      ambientLeavesRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* 800 Ambient Leaves */}
      <instancedMesh ref={ambientLeavesRef} args={[undefined, undefined, count]} castShadow>
        <planeGeometry args={[0.3, 0.3]} />
        <meshStandardMaterial color="#2d6a1f" side={THREE.DoubleSide} transparent opacity={0.6} />
      </instancedMesh>

      {/* 11 Special Repo Leaves */}
      <RepoLeaves progress={progress} />
    </group>
  );
}

function RepoLeaves({ progress }: { progress: number }) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  
  const repos = portfolioData.repos;
  const leafOpacity = THREE.MathUtils.smoothstep(progress, 0.62, 0.75);

  return (
    <group>
      {repos.map((repo, i) => {
        // Distribute repo leaves at specific canopy points
        const angle = (i / repos.length) * Math.PI * 2;
        const radius = 2.5;
        const pos: [number, number, number] = [
          Math.cos(angle) * radius,
          7 + Math.sin(i * 0.5),
          Math.sin(angle) * radius
        ];

        return (
          <RepoLeaf 
            key={i} 
            repo={repo} 
            position={pos} 
            opacity={leafOpacity}
            isHovered={hoveredIdx === i}
            onHover={() => setHoveredIdx(i)}
            onUnhover={() => setHoveredIdx(null)}
          />
        );
      })}
    </group>
  );
}

function RepoLeaf({ repo, position, opacity, isHovered, onHover, onUnhover }: any) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.elapsedTime;
      const bob = Math.sin(time * 1.2 + position[0]) * 0.05;
      meshRef.current.position.y = position[1] + bob;
      meshRef.current.rotation.z = Math.sin(time * 0.8) * 0.1;
      
      const targetScale = isHovered ? 1.4 : 1.0;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
  });

  if (opacity <= 0) return null;

  return (
    <mesh 
      ref={meshRef} 
      position={position}
      onPointerOver={onHover}
      onPointerOut={onUnhover}
      onClick={() => window.open(repo.url, '_blank')}
    >
      <planeGeometry args={[0.5, 0.5]} />
      <meshStandardMaterial 
        color={repo.color} 
        side={THREE.DoubleSide} 
        transparent 
        opacity={opacity} 
        emissive={repo.color}
        emissiveIntensity={isHovered ? 1.5 : 0.5}
      />
      {isHovered && (
        <Html position={[0, 0.6, 0]} center>
          <div className="bg-black/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 whitespace-nowrap text-xs text-white">
            {repo.name}
          </div>
        </Html>
      )}
    </mesh>
  );
}
