import * as THREE from 'three';

export interface CameraKeyFrame {
  t: number;
  pos: [number, number, number];
  target: [number, number, number];
  fov: number;
}

export const CAMERA_KEYFRAMES: CameraKeyFrame[] = [
  { t: 0.00, pos: [0, -4.5, 2],   target: [0, -2, 0],   fov: 75 }, // Underground
  { t: 0.08, pos: [1.5, -3, 3],   target: [0, -1, 0],   fov: 70 }, // Roots
  { t: 0.18, pos: [-1, -0.8, 4],  target: [0, 0, 0],    fov: 65 }, // Soil surface
  { t: 0.28, pos: [2, 1.2, 5],    target: [0, 0.8, 0],  fov: 60 }, // Sprout
  { t: 0.40, pos: [-2.5, 2, 6],   target: [0, 2, 0],    fov: 58 }, // Young plant
  { t: 0.52, pos: [4, 5, 8],      target: [0, 5, 0],    fov: 55 }, // Branches
  { t: 0.63, pos: [-1, 7, 3],     target: [0, 8, 0],    fov: 80 }, // Inside canopy!
  { t: 0.74, pos: [6, 8, 14],     target: [0, 6, 0],    fov: 52 }, // Full tree reveal
  { t: 0.85, pos: [-5, 12, 16],   target: [0, 7, 0],    fov: 48 }, // High angle
  { t: 0.95, pos: [2, 18, 10],    target: [0, 8, 0],    fov: 45 }, // Above canopy
  { t: 1.00, pos: [0, 14, 22],    target: [0, 6, 0],    fov: 42 }, // Establishing
];

export function getInterpolatedCamera(progress: number) {
  const p = Math.max(0, Math.min(1, progress));
  
  // Find keyframes to interpolate between
  let nextIdx = CAMERA_KEYFRAMES.findIndex(kf => kf.t >= p);
  if (nextIdx === -1) nextIdx = CAMERA_KEYFRAMES.length - 1;
  const prevIdx = Math.max(0, nextIdx - 1);
  
  const prev = CAMERA_KEYFRAMES[prevIdx];
  const next = CAMERA_KEYFRAMES[nextIdx];
  
  // Linear interpolation factor
  let alpha = 0;
  if (next.t !== prev.t) {
    alpha = (p - prev.t) / (next.t - prev.t);
  }
  
  // Smoothing alpha
  const smoothAlpha = THREE.MathUtils.smoothstep(alpha, 0, 1);
  
  return {
    pos: new THREE.Vector3().fromArray(prev.pos).lerp(new THREE.Vector3().fromArray(next.pos), smoothAlpha),
    target: new THREE.Vector3().fromArray(prev.target).lerp(new THREE.Vector3().fromArray(next.target), smoothAlpha),
    fov: THREE.MathUtils.lerp(prev.fov, next.fov, smoothAlpha)
  };
}
