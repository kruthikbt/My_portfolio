import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Line } from '@react-three/drei';
import { SKILL_DOMAINS } from '../../data/portfolioData';

/**
 * Sector 3 (Tech Nebula) 3D skill constellation synced with the active skill domain in UI.
 */
export function SkillConstellation({
  position = [1.85, 0.1, -14.2],
  activeDomainId = 'ai-ml',
  reducedMotion = false,
}) {
  const groupRef = useRef(null);

  const connections = useMemo(() => {
    const lines = [];
    for (let i = 0; i < SKILL_DOMAINS.length; i++) {
      lines.push([[0, 0, 0], SKILL_DOMAINS[i].position]);
      const next = SKILL_DOMAINS[(i + 1) % SKILL_DOMAINS.length];
      lines.push([SKILL_DOMAINS[i].position, next.position]);
    }
    return lines;
  }, []);

  useFrame((_, delta) => {
    if (reducedMotion || !groupRef.current) return;
    groupRef.current.rotation.y += Math.min(delta, 0.05) * 0.18;
  });

  return (
    <Float
      speed={reducedMotion ? 0 : 1.4}
      rotationIntensity={reducedMotion ? 0 : 0.15}
      floatIntensity={reducedMotion ? 0 : 0.3}
    >
      <group position={position} scale={0.78}>
        <group ref={groupRef}>
          {/* Central neural hub */}
          <mesh>
            <dodecahedronGeometry args={[0.52, 0]} />
            <meshStandardMaterial
              color="#0284c7"
              emissive="#22d3ee"
              emissiveIntensity={1.25}
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>

          {/* Neural filament connections */}
          {connections.map((pts, idx) => (
            <Line
              key={idx}
              points={pts}
              color="#38bdf8"
              lineWidth={1}
              transparent
              opacity={0.35}
            />
          ))}

          {/* Domain orbital nodes */}
          {SKILL_DOMAINS.map((domain) => {
            const isActive = domain.id === activeDomainId;
            return (
              <group key={domain.id} position={domain.position}>
                <mesh scale={isActive ? 1.38 : 0.92}>
                  <icosahedronGeometry args={[0.32, 1]} />
                  <meshStandardMaterial
                    color={domain.color}
                    emissive={domain.color}
                    emissiveIntensity={isActive ? 1.85 : 0.6}
                    roughness={0.2}
                    metalness={0.85}
                  />
                </mesh>
                {isActive && (
                  <mesh rotation={[Math.PI / 2.2, 0, 0]}>
                    <torusGeometry args={[0.56, 0.015, 8, 48]} />
                    <meshBasicMaterial color={domain.color} transparent opacity={0.8} />
                  </mesh>
                )}
              </group>
            );
          })}
        </group>
        <pointLight color="#22d3ee" intensity={4.5} distance={10} decay={2} />
      </group>
    </Float>
  );
}
