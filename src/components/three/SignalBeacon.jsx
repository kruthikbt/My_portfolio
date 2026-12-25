import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

/**
 * Sector 5 (Contact / Signal Relay) 3D harmonic communication beacon.
 */
export function SignalBeacon({ position = [2.45, 0.05, -28.2], reducedMotion = false }) {
  const pulse1Ref = useRef(null);
  const pulse2Ref = useRef(null);
  const coreRef = useRef(null);

  useFrame(({ clock }, delta) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.rotation.y += Math.min(delta, 0.05) * 0.5;
    }

    [pulse1Ref.current, pulse2Ref.current].forEach((ring, idx) => {
      if (!ring) return;
      const cycle = ((t * 0.45 + idx * 0.5) % 1);
      const scale = 0.65 + cycle * 1.45;
      ring.scale.setScalar(scale);
      if (ring.material) {
        ring.material.opacity = (1 - cycle) * 0.65;
      }
    });
  });

  return (
    <Float speed={reducedMotion ? 0 : 1.4} floatIntensity={reducedMotion ? 0 : 0.35}>
      <group position={position}>
        <mesh ref={coreRef}>
          <octahedronGeometry args={[0.62, 1]} />
          <meshStandardMaterial
            color="#0284c7"
            emissive="#22d3ee"
            emissiveIntensity={1.35}
            metalness={0.88}
            roughness={0.18}
            wireframe
          />
        </mesh>

        <mesh rotation={[Math.PI / 2.6, 0.25, 0]} ref={pulse1Ref}>
          <torusGeometry args={[1.1, 0.016, 10, 72]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.6} />
        </mesh>

        <mesh rotation={[Math.PI / 2.6, 0.25, 0]} ref={pulse2Ref}>
          <torusGeometry args={[1.1, 0.014, 10, 72]} />
          <meshBasicMaterial color="#a78bfa" transparent opacity={0.45} />
        </mesh>

        <pointLight color="#22d3ee" intensity={4.8} distance={10} decay={2} />
      </group>
    </Float>
  );
}
