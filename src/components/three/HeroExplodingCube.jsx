import { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

class CubeStageErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="h-full w-full flex items-center justify-center text-xs font-mono-tech text-slate-400">
          Interactive 3D cube unavailable on this device
        </div>
      );
    }
    return this.props.children;
  }
}

function ExplodingHeroCluster({
  bursting,
  dragRotRef,
  isDraggingRef,
  reducedMotion,
  onBurstFinished,
}) {
  const meshRef = useRef(null);
  const matRef = useRef(null);
  const groupRef = useRef(null);
  const burstRef = useRef(0);
  const completedRef = useRef(false);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  // 5x5x5 = 125 small dark-blue metallic cubes
  const cubes = useMemo(() => {
    let seed = 8191;
    const nextRand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const items = [];
    for (let x = -2; x <= 2; x++) {
      for (let y = -2; y <= 2; y++) {
        for (let z = -2; z <= 2; z++) {
          const home = new THREE.Vector3(x, y, z).multiplyScalar(0.47);
          const dir = home
            .clone()
            .add(new THREE.Vector3(nextRand() - 0.5, nextRand() - 0.5, nextRand() - 0.5))
            .normalize();
          items.push({
            home,
            dir,
            dist: 2.2 + nextRand() * 3.4,
            spin: nextRand() * 6 - 3,
          });
        }
      }
    }
    return items;
  }, []);

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    cubes.forEach((cube, idx) => {
      dummy.position.copy(cube.home);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [cubes, dummy]);

  useEffect(() => {
    if (!bursting) {
      burstRef.current = 0;
      completedRef.current = false;
      if (matRef.current) matRef.current.opacity = 1;
    }
  }, [bursting]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);

    if (bursting) {
      const step = reducedMotion ? 1 : dt * 1.45;
      burstRef.current = Math.min(1, burstRef.current + step);
      const p = burstRef.current;
      const eased = 1 - Math.pow(1 - p, 3);

      if (matRef.current) {
        matRef.current.opacity = Math.max(0, 1 - eased * 1.15);
      }

      const mesh = meshRef.current;
      if (mesh && !reducedMotion) {
        const scale = Math.max(0.25, 1 - eased * 0.55);
        for (let i = 0; i < cubes.length; i++) {
          const u = cubes[i];
          dummy.position.copy(u.home).addScaledVector(u.dir, u.dist * eased);
          dummy.rotation.set(u.spin * eased, u.spin * eased * 0.7, 0);
          dummy.scale.setScalar(scale);
          dummy.updateMatrix();
          mesh.setMatrixAt(i, dummy.matrix);
        }
        mesh.instanceMatrix.needsUpdate = true;
      }

      if (p >= 0.72 && !completedRef.current) {
        completedRef.current = true;
        onBurstFinished();
      }
    } else if (!isDraggingRef.current && !reducedMotion) {
      // Calm slow rotation when idle
      dragRotRef.current.y += dt * 0.24;
    }

    if (groupRef.current) {
      groupRef.current.rotation.set(dragRotRef.current.x, dragRotRef.current.y, 0);
    }
  });

  return (
    <group ref={groupRef}>
      <instancedMesh ref={meshRef} args={[null, null, cubes.length]} frustumCulled={false}>
        <boxGeometry args={[0.42, 0.42, 0.42]} />
        <meshStandardMaterial
          ref={matRef}
          color="#6090e8"
          emissive="#0f285c"
          emissiveIntensity={0.45}
          metalness={0.68}
          roughness={0.22}
          transparent
          opacity={1}
        />
      </instancedMesh>
    </group>
  );
}

/**
 * Interactive 5x5x5 = 125-cube cluster matching the dark-blue theme.
 * Rotates slowly, supports smooth pointer dragging, and bursts outward + fades on click.
 */
export function HeroExplodingCube({ bursting, onTriggerBurst, onBurstFinished, reducedMotion }) {
  const [dragging, setDragging] = useState(false);
  const isDraggingRef = useRef(false);
  const dragStateRef = useRef(null);
  const dragRotRef = useRef({ x: 0.45, y: 0.62 });

  const handlePointerDown = (event) => {
    if (bursting) return;
    isDraggingRef.current = true;
    setDragging(true);
    dragStateRef.current = { x: event.clientX, y: event.clientY, moved: 0 };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event) => {
    if (!dragStateRef.current || bursting) return;
    const dx = event.clientX - dragStateRef.current.x;
    const dy = event.clientY - dragStateRef.current.y;
    dragRotRef.current.y += dx * 0.01;
    dragRotRef.current.x += dy * 0.01;
    dragStateRef.current.moved += Math.abs(dx) + Math.abs(dy);
    dragStateRef.current.x = event.clientX;
    dragStateRef.current.y = event.clientY;
  };

  const handlePointerEnd = () => {
    if (dragStateRef.current && dragStateRef.current.moved < 8 && !bursting) {
      onTriggerBurst();
    }
    dragStateRef.current = null;
    isDraggingRef.current = false;
    setDragging(false);
  };

  const handleKeyDown = (event) => {
    if ((event.key === 'Enter' || event.key === ' ') && !bursting) {
      event.preventDefault();
      onTriggerBurst();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Interactive 5 by 5 by 5 cube. Drag to rotate or click to burst open 10 certificate and workshop cards."
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      className={`relative h-[340px] sm:h-[420px] lg:h-[470px] w-full rounded-3xl overflow-hidden touch-none select-none focus-visible:outline-cyan-400 ${
        dragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    >
      <CubeStageErrorBoundary>
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 8.6], fov: 45, near: 0.1, far: 100 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={1.05} color="#283c66" />
          <directionalLight position={[4, 5, 6]} intensity={1.5} color="#4cc9ff" />
          <directionalLight position={[-6, -2, 3]} intensity={1.1} color="#8b6cff" />
          <pointLight position={[0, 0, 3]} intensity={2.2} color="#38bdf8" distance={12} decay={2} />

          <Suspense fallback={null}>
            <ExplodingHeroCluster
              bursting={bursting}
              dragRotRef={dragRotRef}
              isDraggingRef={isDraggingRef}
              reducedMotion={reducedMotion}
              onBurstFinished={onBurstFinished}
            />
          </Suspense>
        </Canvas>
      </CubeStageErrorBoundary>

      {!bursting && (
        <div className="pointer-events-none absolute bottom-3 inset-x-0 flex justify-center">
          <span className="rounded-full border border-cyan-400/25 bg-[#040a18]/75 backdrop-blur-md px-4 py-1.5 text-[11px] font-mono-tech uppercase tracking-[0.18em] text-cyan-200/90">
            Drag to rotate · Click cube to unbox
          </span>
        </div>
      )}
    </div>
  );
}
