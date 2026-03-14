"use client";

import Seed from "@/three/objects/Seed";
import Roots from "@/three/objects/Roots";
import Trunk from "@/three/objects/Trunk";
import Branches from "@/three/objects/Branches";
import Leaves from "@/three/objects/Leaves";
import Flowers from "@/three/objects/Flowers";
import Pollen from "@/three/objects/Pollen";

interface TreeModelProps {
  progress: number;
}

export default function TreeModel({ progress }: TreeModelProps) {
  return (
    <group>
      {/* 3000 Underground depth is -4.5, ground is at 0 */}
      <Seed progress={progress} />
      <Roots progress={progress} />
      <Trunk progress={progress} />
      <Branches progress={progress} />
      <Leaves progress={progress} />
      <Flowers progress={progress} />
      <Pollen progress={progress} />
    </group>
  );
}
