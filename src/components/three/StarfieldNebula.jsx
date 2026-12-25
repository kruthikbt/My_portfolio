import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Optimized instanced starfield + deep-space nebula glow clouds spanning all Z-sectors.
 */
export function StarfieldNebula({ count = 420, reducedMotion = false }) {
  const meshRef = useRef(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const stars = useMemo(() => {
    const items = [];
    // Deterministic pseudo-random layout for consistent hydration & clean framing
    let seed = 1337;
    const nextRand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < count; i++) {
      const radius = 3.5 + nextRand() * 16;
      const angle = nextRand() * Math.PI * 2;
      items.push({
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius * 0.65 + (nextRand() - 0.5) * 3,
        z: 9 - nextRand() * 44,
        scale: 0.02 + nextRand() * 0.055,
        speed: 0.15 + nextRand() * 0.45,
        phase: nextRand() * Math.PI * 2,
      });
    }
    return items;
  }, [count]);

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    stars.forEach((star, i) => {
      dummy.position.set(star.x, star.y, star.z);
      dummy.scale.setScalar(star.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [stars, dummy]);

  useFrame(({ clock }) => {
    if (reducedMotion || !meshRef.current) return;
    const t = clock.getElapsedTime();
    meshRef.current.rotation.z = t * 0.012;
  });

  return (
    <group>
      <instancedMesh ref={meshRef} args={[null, null, count]} frustumCulled={false}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color="#93c5fd" transparent opacity={0.72} />
      </instancedMesh>

      {/* Ambient luminous cosmic dust */}
      <Sparkles
        count={reducedMotion ? 30 : 95}
        scale={[18, 12, 38]}
        position={[0, 0, -14]}
        size={2.2}
        speed={reducedMotion ? 0 : 0.28}
        opacity={0.42}
        color="#22d3ee"
      />

      {/* Deep-space atmospheric nebula halos */}
      <mesh position={[-6, 3, -12]}>
        <sphereGeometry args={[5.5, 16, 16]} />
        <meshBasicMaterial color="#1d4ed8" transparent opacity={0.045} depthWrite={false} />
      </mesh>
      <mesh position={[7, -2.5, -22]}>
        <sphereGeometry args={[6.2, 16, 16]} />
        <meshBasicMaterial color="#7c3aed" transparent opacity={0.045} depthWrite={false} />
      </mesh>
      <mesh position={[0, 2, -31]}>
        <sphereGeometry args={[7, 16, 16]} />
        <meshBasicMaterial color="#0891b2" transparent opacity={0.05} depthWrite={false} />
      </mesh>
    </group>
  );
}
