import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Classic executive 3D animation: Precision Meridian (Armillary Gyroscope).
 * Concentric brushed-platinum and titanium gimbal rings around a frosted glass core
 * with restrained, weighted inertia responding smoothly to mouse and scroll.
 */
export function PrecisionMeridian({
  position = [2.3, 0.05, 0],
  scale = 1,
  scrollProgressRef,
  reducedMotion = false,
  isMobile = false,
}) {
  const rootRef = useRef(null);
  const outerRingRef = useRef(null);
  const midRingRef = useRef(null);
  const innerRingRef = useRef(null);
  const coreRef = useRef(null);

  useFrame(({ pointer }, delta) => {
    const dt = Math.min(delta, 0.05);
    const scrollP = scrollProgressRef?.current ?? 0;

    if (rootRef.current) {
      const targetRotY = reducedMotion
        ? 0
        : (isMobile ? 0 : pointer.x * 0.28) + scrollP * Math.PI * 0.6;
      const targetRotX = reducedMotion
        ? 0
        : (isMobile ? 0 : -pointer.y * 0.18) - scrollP * 0.25;
      const targetPosX =
        position[0] + (reducedMotion || isMobile ? 0 : pointer.x * 0.16);
      const targetPosY =
        position[1] + (reducedMotion || isMobile ? 0 : pointer.y * 0.12) - scrollP * 0.35;

      const damp = reducedMotion ? 1 : 1 - Math.exp(-2.8 * dt);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        damp
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        damp
      );
      rootRef.current.position.x = THREE.MathUtils.lerp(
        rootRef.current.position.x,
        targetPosX,
        damp
      );
      rootRef.current.position.y = THREE.MathUtils.lerp(
        rootRef.current.position.y,
        targetPosY,
        damp
      );
    }

    if (reducedMotion) return;

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += dt * 0.12;
      outerRingRef.current.rotation.y += dt * 0.06;
    }
    if (midRingRef.current) {
      midRingRef.current.rotation.x -= dt * 0.14;
      midRingRef.current.rotation.z += dt * 0.08;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.y += dt * 0.18;
      innerRingRef.current.rotation.x += dt * 0.05;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y -= dt * 0.1;
    }
  });

  return (
    <group ref={rootRef} position={position} scale={scale}>
      <Float
        speed={reducedMotion ? 0 : 0.9}
        rotationIntensity={reducedMotion ? 0 : 0.06}
        floatIntensity={reducedMotion ? 0 : 0.24}
      >
        {/* Inner brushed platinum sphere */}
        <mesh ref={coreRef} castShadow receiveShadow>
          <sphereGeometry args={[0.72, 48, 48]} />
          <meshPhysicalMaterial
            color="#cbd5e1"
            metalness={0.95}
            roughness={0.16}
            clearcoat={1}
            clearcoatRoughness={0.08}
            envMapIntensity={1.7}
          />
        </mesh>

        {/* Frosted architectural glass shell */}
        <mesh castShadow>
          <sphereGeometry args={[1.05, 48, 48]} />
          <meshPhysicalMaterial
            color="#e0f2fe"
            transmission={0.82}
            thickness={0.75}
            ior={1.45}
            roughness={0.12}
            metalness={0.02}
            clearcoat={1}
            transparent
            opacity={0.55}
            envMapIntensity={1.4}
          />
        </mesh>

        {/* Subtle polar axis spindle */}
        <mesh rotation={[0.22, 0, -0.32]} castShadow>
          <cylinderGeometry args={[0.014, 0.014, 4.45, 16]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.92} roughness={0.2} />
        </mesh>

        {/* Inner Gimbal Ring: Ice-cyan metallic */}
        <group ref={innerRingRef} rotation={[Math.PI / 3.4, 0.4, 0]}>
          <mesh castShadow receiveShadow>
            <torusGeometry args={[1.42, 0.026, 18, 128]} />
            <meshPhysicalMaterial
              color="#7dd3fc"
              metalness={0.9}
              roughness={0.18}
              clearcoat={0.9}
              envMapIntensity={1.5}
            />
          </mesh>
        </group>

        {/* Middle Gimbal Ring: Precision Titanium */}
        <group ref={midRingRef} rotation={[-Math.PI / 2.6, 0.25, 0.5]}>
          <mesh castShadow receiveShadow>
            <torusGeometry args={[1.82, 0.032, 18, 128]} />
            <meshPhysicalMaterial
              color="#cbd5e1"
              metalness={0.96}
              roughness={0.14}
              clearcoat={1}
              envMapIntensity={1.65}
            />
          </mesh>
        </group>

        {/* Outer Meridian Ring: Deep Obsidian Chrome + fine cyan hairline */}
        <group ref={outerRingRef} rotation={[Math.PI / 5.2, -0.35, 0.15]}>
          <mesh castShadow receiveShadow>
            <torusGeometry args={[2.22, 0.038, 20, 144]} />
            <meshPhysicalMaterial
              color="#1e293b"
              metalness={0.95}
              roughness={0.18}
              clearcoat={1}
              envMapIntensity={1.6}
            />
          </mesh>
          <mesh>
            <torusGeometry args={[2.29, 0.008, 10, 144]} />
            <meshBasicMaterial color="#38bdf8" transparent opacity={0.55} />
          </mesh>
        </group>

        {/* Subtle floor depth ring */}
        <mesh position={[0, -2.55, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <ringGeometry args={[1.05, 2.45, 64]} />
          <meshStandardMaterial
            color="#0b1529"
            roughness={0.8}
            metalness={0.3}
            transparent
            opacity={0.26}
          />
        </mesh>

        <pointLight position={[2.4, 2.0, 2.2]} color="#bae6fd" intensity={5.5} distance={11} decay={2} />
        <pointLight position={[-2.2, -1.5, 1.5]} color="#818cf8" intensity={3.2} distance={9} decay={2} />
      </Float>
    </group>
  );
}
