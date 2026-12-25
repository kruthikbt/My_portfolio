import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Classic architectural 3D animation: Kinetic Wave Field.
 * An instanced matrix of precision metallic nodes undulating in a calm harmonic surface
 * with smooth pointer influence and scroll-driven horizon glide.
 */
export function KineticWaveField({
  scrollProgressRef,
  reducedMotion = false,
  isMobile = false,
}) {
  const cols = isMobile ? 20 : 32;
  const rows = isMobile ? 16 : 24;
  const count = cols * rows;

  const meshRef = useRef(null);
  const groupRef = useRef(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const color = useMemo(() => new THREE.Color(), []);

  const gridPoints = useMemo(() => {
    const pts = [];
    const spacingX = isMobile ? 0.56 : 0.48;
    const spacingZ = isMobile ? 0.56 : 0.52;
    for (let ix = 0; ix < cols; ix++) {
      for (let iz = 0; iz < rows; iz++) {
        const x = (ix - (cols - 1) / 2) * spacingX;
        const z = (iz - (rows - 1) / 2) * spacingZ;
        pts.push({ x, z, ix, iz });
      }
    }
    return pts;
  }, [cols, rows, isMobile]);

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    gridPoints.forEach((pt, idx) => {
      const dist = Math.min(1, Math.hypot(pt.x, pt.z) / 8.5);
      color.set('#38bdf8').lerp(new THREE.Color('#818cf8'), dist);
      mesh.setColorAt(idx, color);
    });
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [gridPoints, color]);

  useFrame(({ clock, pointer }, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const dt = Math.min(delta, 0.05);
    const t = reducedMotion ? 0 : clock.getElapsedTime() * 0.72;
    const scrollP = scrollProgressRef?.current ?? 0;

    if (groupRef.current) {
      const targetRotY = reducedMotion || isMobile ? 0 : pointer.x * 0.12;
      const targetRotX = 0.22 + (reducedMotion || isMobile ? 0 : -pointer.y * 0.08);
      const damp = reducedMotion ? 1 : 1 - Math.exp(-3 * dt);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        damp
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        damp
      );
      // Keep wave horizon centered near the active camera Z-corridor
      groupRef.current.position.z = -scrollP * 24 - 1.2;
    }

    const px = reducedMotion || isMobile ? 999 : pointer.x * 4.5;
    const pz = reducedMotion || isMobile ? 999 : -pointer.y * 3.5;

    for (let i = 0; i < count; i++) {
      const pt = gridPoints[i];
      const waveA = Math.sin(pt.x * 0.55 + t) * 0.42;
      const waveB = Math.cos(pt.z * 0.48 - t * 0.85) * 0.36;
      const d = Math.hypot(pt.x - px, pt.z - pz);
      const pointerRipple = d < 3.2 ? Math.cos((d / 3.2) * Math.PI * 0.5) * 0.35 : 0;

      const y = waveA + waveB + pointerRipple;
      const scale = 0.036 + Math.max(0, (y + 0.8) * 0.018);

      dummy.position.set(pt.x, y, pt.z);
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <group ref={groupRef} position={[1.1, -1.35, -1.2]} rotation={[0.22, 0, 0]}>
      <instancedMesh ref={meshRef} args={[null, null, count]} frustumCulled={false}>
        <sphereGeometry args={[1, 12, 12]} />
        <meshStandardMaterial
          metalness={0.75}
          roughness={0.22}
          emissive="#0ea5e9"
          emissiveIntensity={0.45}
        />
      </instancedMesh>
      <pointLight position={[2, 3, 2]} color="#38bdf8" intensity={5} distance={14} decay={2} />
    </group>
  );
}
