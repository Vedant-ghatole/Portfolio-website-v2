"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
    Float,
    PerspectiveCamera,
    Stars,
    MeshDistortMaterial,
    GradientTexture,
    MeshReflectorMaterial
} from "@react-three/drei";
import {
    EffectComposer,
    Bloom,
    Noise,
    Vignette,
    DepthOfField
} from "@react-three/postprocessing";
import { useRef, useState, useEffect, useMemo } from "react";
import * as THREE from "three";

const Seed = () => {
    const meshRef = useRef<THREE.Mesh>(null);
    const outerRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        if (meshRef.current) {
            meshRef.current.rotation.y = t * 0.2;
            meshRef.current.rotation.z = t * 0.1;
            // Pulsing scale
            const s = 1 + Math.sin(t * 2) * 0.05;
            meshRef.current.scale.set(s, s, s);
        }
        if (outerRef.current) {
            outerRef.current.rotation.y = -t * 0.1;
            outerRef.current.rotation.x = t * 0.05;
        }
    });

    return (
        <group>
            <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
                {/* Core Seed */}
                <mesh ref={meshRef} castShadow>
                    <icosahedronGeometry args={[0.8, 15]} />
                    <MeshDistortMaterial
                        color="#2E1F14"
                        speed={3}
                        distort={0.3}
                        radius={0.8}
                        metalness={0.6}
                        roughness={0.2}
                    >
                        <GradientTexture
                            stops={[0, 0.5, 1]}
                            colors={['#2E1F14', '#8c6450', '#c2ded0']}
                            size={1024}
                        />
                    </MeshDistortMaterial>
                </mesh>

                {/* Ethereal Glow Shell */}
                <mesh ref={outerRef}>
                    <icosahedronGeometry args={[1.2, 10]} />
                    <meshStandardMaterial
                        color="#97c5b2"
                        transparent
                        opacity={0.15}
                        wireframe
                        blending={THREE.AdditiveBlending}
                    />
                </mesh>

                {/* Internal Light Source */}
                <pointLight intensity={5} color="#c2ded0" distance={3} decay={2} />
            </Float>
        </group>
    );
};

const AtmosphericParticles = ({ count = 40 }) => {
    const points = useMemo(() => {
        const p = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            p[i * 3] = (Math.random() - 0.5) * 10;
            p[i * 3 + 1] = (Math.random() - 0.5) * 10;
            p[i * 3 + 2] = (Math.random() - 0.5) * 10;
        }
        return p;
    }, [count]);

    const ref = useRef<THREE.Points>(null);
    useFrame((state) => {
        if (ref.current) {
            ref.current.rotation.y += 0.001;
            ref.current.position.y = Math.sin(state.clock.getElapsedTime() * 0.3) * 0.2;
        }
    });

    return (
        <points ref={ref}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    args={[points, 3]}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.05}
                color="#97c5b2"
                transparent
                opacity={0.4}
                sizeAttenuation
                blending={THREE.AdditiveBlending}
            />
        </points>
    );
};

const Scene = () => {
    return (
        <>
            <PerspectiveCamera makeDefault position={[0, 1, 6]} fov={45} />
            <fog attach="fog" args={["#0f1712", 5, 15]} />

            {/* Dramatic Lighting */}
            <ambientLight intensity={0.2} />

            {/* Volumetric-style Main Light */}
            <spotLight
                position={[5, 10, 5]}
                angle={0.15}
                penumbra={1}
                intensity={150}
                castShadow
                color="#c2ded0"
                shadow-mapSize={[1024, 1024]}
            />

            <pointLight position={[-5, 5, -5]} intensity={50} color="#8c6450" />
            <pointLight position={[0, -2, 2]} intensity={20} color="#97c5b2" />

            <Seed />
            <AtmosphericParticles />

            <Stars radius={50} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />

            {/* Reflective Ground Plane */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.5, 0]} receiveShadow>
                <planeGeometry args={[50, 50]} />
                <MeshReflectorMaterial
                    blur={[300, 100]}
                    resolution={1024}
                    mixBlur={1}
                    mixStrength={60}
                    roughness={1}
                    depthScale={1.2}
                    minDepthThreshold={0.4}
                    maxDepthThreshold={1.4}
                    color="#050505"
                    metalness={0.5}
                    mirror={0}
                />
            </mesh>

            {/* Post Processing for Cinematic Feel */}
            {/* @ts-expect-error React 19 type mismatch with EffectComposer children */}
            <EffectComposer disableNormalPass>
                <Bloom luminanceThreshold={1} intensity={1.5} levels={9} mipmapBlur />
                <Noise opacity={0.05} />
                <Vignette eskil={false} offset={0.1} darkness={1.1} />
            </EffectComposer>
        </>
    );
};

export const HeroCanvas = () => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return (
        <div className="w-full h-full bg-[#0f1712] flex items-center justify-center">
            <div className="w-4 h-4 bg-nature-500 rounded-full animate-ping" />
        </div>
    );

    return (
        <div className="w-full h-full absolute inset-0 -z-10">
            <Canvas
                shadows
                className="bg-transparent"
                gl={{ antialias: true, toneMapping: THREE.ReinhardToneMapping }}
            >
                <Scene />
            </Canvas>
        </div>
    );
};
