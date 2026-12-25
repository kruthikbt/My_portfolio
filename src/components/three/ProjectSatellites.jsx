import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

const CATEGORY_COLORS = {
  All: '#22d3ee',
  'AI & ML': '#22d3ee',
  'Web & 3D': '#3b82f6',
  'App Dev': '#8b5cf6',
  Automation: '#38bdf8',
};

/**
 * Sector 4 (Projects) 3D holographic orbital satellites reflecting the active category filter.
 */
export function ProjectSatellites({
  activeCategory = 'All',
  reducedMotion = false,
}) {
  const satARef = useRef(null);
  const satBRef = useRef(null);
  const accent = CATEGORY_COLORS[activeCategory] || '#22d3ee';

  useFrame((_, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    if (satARef.current) {
      satARef.current.rotation.y += dt * 0.35;
      satARef.current.rotation.x += dt * 0.14;
    }
    if (satBRef.current) {
      satBRef.current.rotation.y -= dt * 0.28;
      satBRef.current.rotation.z += dt * 0.18;
    }
  });

  return (
    <group position={[0, 0, -21.5]}>
      <Float speed={reducedMotion ? 0 : 1.5} floatIntensity={reducedMotion ? 0 : 0.4}>
        <group ref={satARef} position={[-2.9, 0.8, 0]}>
          <mesh>
            <octahedronGeometry args={[0.58, 0]} />
            <meshStandardMaterial
              color="#0f172a"
              emissive={accent}
              emissiveIntensity={0.95}
              metalness={0.9}
              roughness={0.2}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0.3, 0]}>
            <torusGeometry args={[0.98, 0.016, 10, 64]} />
            <meshBasicMaterial color={accent} transparent opacity={0.65} />
          </mesh>
        </group>
      </Float>

      <Float speed={reducedMotion ? 0 : 1.3} floatIntensity={reducedMotion ? 0 : 0.35}>
        <group ref={satBRef} position={[2.8, -0.7, -0.8]}>
          <mesh>
            <torusKnotGeometry args={[0.38, 0.11, 72, 12]} />
            <meshStandardMaterial
              color="#1e1b4b"
              emissive="#8b5cf6"
              emissiveIntensity={0.8}
              metalness={0.85}
              roughness={0.24}
            />
          </mesh>
        </group>
      </Float>

      <pointLight position={[0, 1, 1]} color={accent} intensity={4} distance={11} decay={2} />
    </group>
  );
}
