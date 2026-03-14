"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Pollen({ progress }: { progress: number }) {
  const count = 500;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
       pos[i * 3] = (Math.random() - 0.5) * 10;
       pos[i * 3 + 1] = 4 + Math.random() * 10;
       pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return pos;
  }, []);

  const meshRef = useRef<THREE.InstancedMesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.getElapsedTime();
      // Only active when tree is large
      const visibility = THREE.MathUtils.smoothstep(progress, 0.7, 0.9);
      meshRef.current.scale.setScalar(visibility);

      // Spiral float upward logic
      for (let i = 0; i < count; i++) {
        const dummy = new THREE.Object3D();
        const initialY = positions[i * 3 + 1];
        const y = initialY + ((time * 0.5 + i) % 10);
        const radius = 2 + Math.sin(time + i);
        const theta = time * 0.5 + i;
        
        dummy.position.set(
          Math.cos(theta) * radius,
          y,
          Math.sin(theta) * radius
        );
        dummy.scale.setScalar(0.01);
        dummy.updateMatrix();
        meshRef.current.setMatrixAt(i, dummy.matrix);
      }
      meshRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]} position={[0, -4.5, 0]}>
      <sphereGeometry args={[1, 4, 4]} />
      <meshStandardMaterial color="#fbbf24" transparent opacity={0.6} />
    </instancedMesh>
  );
}
