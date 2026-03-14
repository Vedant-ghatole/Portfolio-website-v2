"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { getInterpolatedCamera } from "@/data/cameraKeyframes";
import * as THREE from "three";

interface CameraRigProps {
  progress: number;
}

export default function CameraRig({ progress }: CameraRigProps) {
  const { camera } = useThree();
  const lookAtTarget = new THREE.Vector3();

  useFrame(() => {
    const { pos, target, fov } = getInterpolatedCamera(progress);
    
    // Smooth camera transition using lerp
    camera.position.lerp(pos, 0.1);
    lookAtTarget.lerp(target, 0.1);
    camera.lookAt(lookAtTarget);
    
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = THREE.MathUtils.lerp(camera.fov, fov, 0.1);
      camera.updateProjectionMatrix();
    }
  });

  return null;
}
