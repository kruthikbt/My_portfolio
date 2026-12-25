import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

/**
 * Sector 2 (About / Origin Matrix) 3D installation: sleek crystalline data monoliths
 * orbiting a Bengaluru coordinate ring.
 */
export function IdentityMonoliths({ position = [-2.7, 0.05, -7.2], reducedMotion = false }) {
  const clusterRef = useRef(null);
  const ringRef = useRef(null);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    if (clusterRef.current) {
      clusterRef.current.rotation.y += dt * 0.22;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= dt * 0.28;
    }
  });

  const pillars = [
    { pos: [0, 0.15, 0], size: [0.46, 2.2, 0.46], color: '#1e3a8a', emissive: '#3b82f6' },
    { pos: [-0.88, -0.35, 0.55], size: [0.32, 1.35, 0.32], color: '#0f172a', emissive: '#22d3ee' },
    { pos: [0.92, -0.2, -0.45], size: [0.34, 1.6, 0.34], color: '#1e1b4b', emissive: '#8b5cf6' },
  ];

  return (
    <Float
      speed={reducedMotion ? 0 : 1.25}
      rotationIntensity={reducedMotion ? 0 : 0.12}
      floatIntensity={reducedMotion ? 0 : 0.35}
    >
      <group position={position}>
        <group ref={clusterRef}>
          {pillars.map((pillar, idx) => (
            <mesh key={idx} position={pillar.pos} castShadow receiveShadow>
              <boxGeometry args={pillar.size} />
              <meshStandardMaterial
                color={pillar.color}
                emissive={pillar.emissive}
                emissiveIntensity={0.55}
                roughness={0.22}
                metalness={0.88}
              />
            </mesh>
          ))}
        </group>

        <group rotation={[Math.PI / 2.25, 0.2, 0]}>
          <mesh ref={ringRef}>
            <torusGeometry args={[1.65, 0.015, 10, 84]} />
            <meshBasicMaterial color="#22d3ee" transparent opacity={0.55} />
          </mesh>
        </group>

        <pointLight color="#3b82f6" intensity={4} distance={9} decay={2} />
      </group>
    </Float>
  );
}
