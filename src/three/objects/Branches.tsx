"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface BranchesProps {
  progress: number;
}

const DOMAIN_COLORS = ["#4ade80", "#60a5fa", "#f97316", "#c084fc", "#ec4899"];
const GROWTH_DELAYS = [0.0, 0.08, 0.15, 0.22, 0.28];

export default function Branches({ progress }: BranchesProps) {
  const groupRef = useRef<THREE.Group>(null);

  // Generate 5 main branches
  const branches = useMemo(() => {
    return DOMAIN_COLORS.map((color, i) => {
      const angle = (i / 5) * Math.PI * 2;
      const height = 1.5 + i * 1.2;
      
      const points = [];
      points.push(new THREE.Vector3(0, height, 0));
      points.push(new THREE.Vector3(Math.cos(angle) * 1, height + 0.5, Math.sin(angle) * 1));
      points.push(new THREE.Vector3(Math.cos(angle) * 2.5, height + 1.5, Math.sin(angle) * 2.5));
      
      const curve = new THREE.CatmullRomCurve3(points);
      return { curve, color, delay: GROWTH_DELAYS[i] };
    });
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.getElapsedTime();
      
      groupRef.current.children.forEach((branchGroup, i) => {
        const branchData = branches[i];
        if (!branchData) return;

        // Growth window: 40% to 70% scroll
        const globalStart = 0.4;
        const branchStart = globalStart + branchData.delay * 0.5;
        const branchGrowth = THREE.MathUtils.smoothstep(progress, branchStart, branchStart + 0.2);
        
        branchGroup.scale.setScalar(branchGrowth);
        branchGroup.visible = branchGrowth > 0;

        // Dynamic wind response
        const windX = Math.sin(time + i) * 0.05;
        const windZ = Math.cos(time * 0.8 + i) * 0.05;
        branchGroup.rotation.x = windX;
        branchGroup.rotation.z = windZ;
      });
    }
  });

  return (
    <group ref={groupRef} position={[0, -4.5, 0]}>
      {branches.map((b, i) => (
        <group key={i}>
          {/* Main Branch */}
          <mesh>
            <tubeGeometry args={[b.curve, 20, 0.08, 8, false]} />
            <meshStandardMaterial color="#3d1a08" />
          </mesh>
          
          {/* Sub-branches (represented simply as extra tubes for now) */}
          {[0, 1].map((sub) => {
            const angleOffset = (sub === 0 ? 0.5 : -0.5);
            const startPoint = b.curve.getPoint(0.5);
            const endPoint = b.curve.getPoint(1).clone().add(new THREE.Vector3(angleOffset, 0.5, 0));
            const subCurve = new THREE.CatmullRomCurve3([startPoint, endPoint]);
            
            return (
              <mesh key={sub}>
                <tubeGeometry args={[subCurve, 10, 0.04, 6, false]} />
                <meshStandardMaterial color="#3d1a08" />
              </mesh>
            );
          })}
        </group>
      ))}
    </group>
  );
}
