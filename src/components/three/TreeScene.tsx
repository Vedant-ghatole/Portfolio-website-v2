"use client";

import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { Suspense, useState, useEffect, useRef } from "react";
import { OrbitControls, ContactShadows } from "@react-three/drei";
import { Bloom, DepthOfField, EffectComposer, Vignette, ChromaticAberration } from "@react-three/postprocessing";
import TreeModel from "./TreeModel";
import SkyDome from "@/three/objects/SkyDome";
import Stars from "@/three/objects/Stars";
import Fireflies from "@/three/objects/Fireflies";
import RainSystem from "@/three/objects/RainSystem";
import CameraRig from "@/components/three/CameraRig";

interface TreeSceneProps {
  progress: number;
}

export default function TreeScene({ progress }: TreeSceneProps) {
  const [orbitMode, setOrbitMode] = useState(false);
  const mouse = useRef(new THREE.Vector2(0, 0));

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'o') setOrbitMode(prev => !prev);
    };
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0">
      <Canvas
        shadows
        camera={{ position: [0, 0, 5], fov: 75 }}
        dpr={[1, 2]} 
        gl={{ antialias: false, powerPreference: "high-performance" }}
        style={{ pointerEvents: orbitMode ? 'auto' : 'none' }}
      >
        <Suspense fallback={null}>
          {!orbitMode && <CameraRig progress={progress} />}
          {orbitMode && <OrbitControls enablePan={false} minDistance={2} maxDistance={25} />}
          
          <SkyDome progress={progress} />
          <Stars progress={progress} />
          <Fireflies progress={progress} />
          <RainSystem />

          <directionalLight
            position={[5, 10, 5]}
            intensity={progress > 0.2 && progress < 0.8 ? 1.5 : 0.2}
            castShadow
            shadow-mapSize={[1024, 1024]}
          />
          <ambientLight intensity={0.4} />

          <TreeModel progress={progress} />

          <ContactShadows
            position={[0, -4.51, 0]}
            opacity={0.4}
            scale={20}
            blur={2}
            far={4.5}
          />

          <EffectComposer>
            <Bloom 
              intensity={0.5} 
              luminanceThreshold={0.4} 
              luminanceSmoothing={0.9} 
            />
            <DepthOfField
              focusDistance={0}
              focalLength={0.02}
              bokehScale={2}
            />
            <Vignette eskil={false} offset={0.1} darkness={1.1} />
            <ChromaticAberration 
               offset={new THREE.Vector2(0.001, 0.001)} 
            />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
}
