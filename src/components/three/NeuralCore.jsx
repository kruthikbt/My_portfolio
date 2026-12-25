import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Hero centerpiece ("Enter My Digital World"):
 * Sculpted metallic core inside a refractive glass shell, multi-axis orbital rings,
 * floating geometric satellites, volumetric glow halos, and smooth mouse/scroll response.
 */
export function NeuralCore({
  position = [2.1, 0.05, 0],
  scale = 1,
  scrollProgressRef,
  reducedMotion = false,
  isMobile = false,
}) {
  const interactiveGroupRef = useRef(null);
  const coreRef = useRef(null);
  const glassRef = useRef(null);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);
  const ring3Ref = useRef(null);
  const satellitesRef = useRef(null);

  const satellites = useMemo(() => {
    const items = [];
    for (let i = 0; i < 16; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 16);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 2.45 + (i % 4) * 0.28;
      items.push({
        pos: [
          radius * Math.sin(phi) * Math.cos(theta),
          radius * Math.sin(phi) * Math.sin(theta) * 0.85,
          radius * Math.cos(phi),
        ],
        size: i % 3 === 0 ? 0.085 : 0.055,
        kind: i % 3,
        color: i % 4 === 0 ? '#a78bfa' : i % 2 === 0 ? '#22d3ee' : '#60a5fa',
      });
    }
    return items;
  }, []);

  useFrame(({ clock, pointer }, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = clock.getElapsedTime();
    const scrollP = scrollProgressRef?.current ?? 0;

    // Smooth mouse-reactive orientation + scroll depth response
    if (interactiveGroupRef.current) {
      const targetRotY = reducedMotion
        ? 0
        : (isMobile ? 0 : pointer.x * 0.36) + scrollP * Math.PI * 0.85;
      const targetRotX = reducedMotion
        ? 0
        : (isMobile ? 0 : -pointer.y * 0.24) - scrollP * 0.35;
      const targetPosX =
        position[0] + (reducedMotion || isMobile ? 0 : pointer.x * 0.22);
      const targetPosY =
        position[1] + (reducedMotion || isMobile ? 0 : pointer.y * 0.16) - scrollP * 0.4;

      const damp = reducedMotion ? 1 : 1 - Math.exp(-3.4 * dt);
      interactiveGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        interactiveGroupRef.current.rotation.y,
        targetRotY,
        damp
      );
      interactiveGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        interactiveGroupRef.current.rotation.x,
        targetRotX,
        damp
      );
      interactiveGroupRef.current.position.x = THREE.MathUtils.lerp(
        interactiveGroupRef.current.position.x,
        targetPosX,
        damp
      );
      interactiveGroupRef.current.position.y = THREE.MathUtils.lerp(
        interactiveGroupRef.current.position.y,
        targetPosY,
        damp
      );
    }

    if (reducedMotion) return;

    // Calm, refined rotation speeds (never aggressive)
    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.16;
      coreRef.current.rotation.x = Math.sin(t * 0.3) * 0.12;
    }
    if (glassRef.current) {
      glassRef.current.rotation.y -= dt * 0.11;
      glassRef.current.rotation.z += dt * 0.07;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += dt * 0.22;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= dt * 0.17;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.z += dt * 0.12;
    }
    if (satellitesRef.current) {
      satellitesRef.current.rotation.y += dt * 0.1;
      satellitesRef.current.rotation.x = Math.cos(t * 0.22) * 0.08;
    }
  });

  return (
    <group ref={interactiveGroupRef} position={position} scale={scale}>
      <Float
        speed={reducedMotion ? 0 : 1.15}
        rotationIntensity={reducedMotion ? 0 : 0.12}
        floatIntensity={reducedMotion ? 0 : 0.35}
      >
        {/* Inner sculpted dark titanium metallic core */}
        <mesh ref={coreRef} castShadow receiveShadow>
          <icosahedronGeometry args={[0.92, 1]} />
          <meshPhysicalMaterial
            color="#0b152b"
            metalness={0.96}
            roughness={0.14}
            clearcoat={1}
            clearcoatRoughness={0.08}
            iridescence={0.45}
            iridescenceIOR={1.35}
            envMapIntensity={1.85}
            flatShading
          />
        </mesh>

        {/* Precision glowing neural lattice inside the glass shell */}
        <mesh scale={1.06}>
          <icosahedronGeometry args={[1.0, 1]} />
          <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.42} />
        </mesh>

        {/* Refractive glass geodesic shell */}
        <mesh ref={glassRef} castShadow>
          <icosahedronGeometry args={[1.34, 3]} />
          <meshPhysicalMaterial
            color="#d8f3ff"
            transmission={0.86}
            thickness={0.7}
            ior={1.42}
            roughness={0.04}
            metalness={0.02}
            clearcoat={1}
            transparent
            opacity={0.45}
            envMapIntensity={1.55}
          />
        </mesh>

        {/* Subtle volumetric-style layered atmospheric halos */}
        <mesh scale={1.78}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshBasicMaterial
            color="#0ea5e9"
            transparent
            opacity={0.055}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
        <mesh scale={2.45}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshBasicMaterial
            color="#7c3aed"
            transparent
            opacity={0.035}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        {/* Ring 1: Precision brushed metallic orbital ring */}
        <group rotation={[Math.PI / 2.7, 0.38, 0.1]}>
          <mesh ref={ring1Ref} castShadow receiveShadow>
            <torusGeometry args={[1.86, 0.032, 16, 120]} />
            <meshPhysicalMaterial
              color="#94a3b8"
              metalness={0.94}
              roughness={0.16}
              clearcoat={0.8}
              envMapIntensity={1.5}
            />
          </mesh>
        </group>

        {/* Ring 2: Glowing cyan telemetry filament */}
        <group rotation={[-Math.PI / 2.45, -0.52, 0.25]}>
          <mesh ref={ring2Ref}>
            <torusGeometry args={[2.16, 0.014, 12, 120]} />
            <meshBasicMaterial color="#22d3ee" transparent opacity={0.78} />
          </mesh>
        </group>

        {/* Ring 3: Subtle violet outer harmonic orbit */}
        <group rotation={[Math.PI / 4.8, -0.25, -0.45]}>
          <mesh ref={ring3Ref}>
            <torusGeometry args={[2.52, 0.011, 12, 128]} />
            <meshBasicMaterial color="#a78bfa" transparent opacity={0.48} />
          </mesh>
        </group>

        {/* Floating geometric satellites & emissive nodes */}
        <group ref={satellitesRef}>
          {satellites.map((sat, idx) => (
            <mesh key={idx} position={sat.pos} castShadow>
              {sat.kind === 0 ? (
                <octahedronGeometry args={[sat.size, 0]} />
              ) : sat.kind === 1 ? (
                <icosahedronGeometry args={[sat.size * 0.9, 0]} />
              ) : (
                <boxGeometry args={[sat.size * 1.2, sat.size * 1.2, sat.size * 1.2]} />
              )}
              <meshStandardMaterial
                color={sat.color}
                emissive={sat.color}
                emissiveIntensity={1.2}
                metalness={0.75}
                roughness={0.2}
              />
            </mesh>
          ))}
        </group>

        {/* Realistic depth pedestal shadow-catcher ring beneath the core */}
        <mesh position={[0, -2.55, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <ringGeometry args={[0.9, 2.6, 64]} />
          <meshStandardMaterial
            color="#071226"
            roughness={0.75}
            metalness={0.35}
            transparent
            opacity={0.22}
          />
        </mesh>

        {/* Sculpted lighting rig for volumetric rim highlights */}
        <pointLight position={[2.2, 1.8, 2.2]} color="#22d3ee" intensity={7} distance={11} decay={2} />
        <pointLight position={[-2.2, -1.6, 1.5]} color="#8b5cf6" intensity={4.2} distance={10} decay={2} />
      </Float>
    </group>
  );
}
