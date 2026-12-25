import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const WAYPOINTS = [
  { p: 0.0, pos: [0.0, 0.12, 7.2], look: [0.65, 0.0, 0.0] },
  { p: 0.2, pos: [-0.8, 0.25, 0.2], look: [-1.4, 0.0, -7.2] },
  { p: 0.42, pos: [0.6, 0.3, -6.5], look: [1.2, 0.0, -14.2] },
  { p: 0.64, pos: [-0.3, 0.35, -13.6], look: [0.0, -0.1, -21.5] },
  { p: 0.84, pos: [0.3, 0.28, -19.8], look: [-0.9, 0.0, -26.5] },
  { p: 1.0, pos: [0.1, 0.2, -23.5], look: [1.0, 0.0, -31.2] },
];

function sampleWaypoints(progress, outPos, outLook) {
  const clamped = THREE.MathUtils.clamp(progress, 0, 1);
  let i = 0;
  while (i < WAYPOINTS.length - 2 && clamped > WAYPOINTS[i + 1].p) {
    i++;
  }
  const a = WAYPOINTS[i];
  const b = WAYPOINTS[i + 1];
  const span = Math.max(0.0001, b.p - a.p);
  const t = THREE.MathUtils.smoothstep((clamped - a.p) / span, 0, 1);

  outPos.set(
    THREE.MathUtils.lerp(a.pos[0], b.pos[0], t),
    THREE.MathUtils.lerp(a.pos[1], b.pos[1], t),
    THREE.MathUtils.lerp(a.pos[2], b.pos[2], t)
  );
  outLook.set(
    THREE.MathUtils.lerp(a.look[0], b.look[0], t),
    THREE.MathUtils.lerp(a.look[1], b.look[1], t),
    THREE.MathUtils.lerp(a.look[2], b.look[2], t)
  );
}

/**
 * Smoothly interpolates the 3D camera along cosmic waypoints driven by scroll progress
 * and subtle pointer parallax without triggering React re-renders.
 */
export function CameraRig({ scrollProgressRef, reducedMotion, isMobile }) {
  const { camera, pointer } = useThree();
  const targetPos = useRef(new THREE.Vector3(0, 0.12, 7.2));
  const targetLook = useRef(new THREE.Vector3(0.65, 0, 0));
  const currentLook = useRef(new THREE.Vector3(0.65, 0, 0));

  useFrame((_, delta) => {
    const progress = scrollProgressRef.current ?? 0;
    sampleWaypoints(progress, targetPos.current, targetLook.current);

    if (!reducedMotion && !isMobile) {
      targetPos.current.x += pointer.x * 0.42;
      targetPos.current.y += pointer.y * 0.26;
    }

    const damping = reducedMotion ? 1 : 1 - Math.exp(-4.0 * Math.min(delta, 0.05));
    camera.position.lerp(targetPos.current, damping);
    currentLook.current.lerp(targetLook.current, damping);
    camera.lookAt(currentLook.current);
  });

  return null;
}
