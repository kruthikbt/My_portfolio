import { Component, Suspense, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { AdaptiveDpr, Environment, Lightformer } from '@react-three/drei';
import { CameraRig } from './CameraRig';
import { StarfieldNebula } from './StarfieldNebula';
import { NeuralCore } from './NeuralCore';
import { PrecisionMeridian } from './PrecisionMeridian';
import { KineticWaveField } from './KineticWaveField';
import { IdentityMonoliths } from './IdentityMonoliths';
import { SkillConstellation } from './SkillConstellation';
import { ProjectSatellites } from './ProjectSatellites';
import { SignalBeacon } from './SignalBeacon';

class WebGLErrorBoundary extends Component {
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
        <div
          aria-hidden="true"
          className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_70%_30%,rgba(34,211,238,0.12),transparent_45%),radial-gradient(circle_at_25%_75%,rgba(139,92,246,0.12),transparent_45%),#02050e]"
        />
      );
    }
    return this.props.children;
  }
}

function detectWebGL() {
  if (typeof window === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

/**
 * Persistent full-viewport 3D Digital Universe Canvas connecting every portfolio sector.
 * Note: eventSource={document.body} lets pointer tracking work smoothly across the Hero
 * even while HTML overlay buttons sit above the canvas.
 */
export function UniverseCanvas({
  sceneMode = 'meridian',
  scrollProgressRef,
  activeSkillDomain,
  activeProjectCategory,
  reducedMotion,
  isMobile,
}) {
  const webglSupported = useMemo(() => detectWebGL(), []);

  if (!webglSupported) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_75%_25%,rgba(34,211,238,0.15),transparent_42%),radial-gradient(circle_at_20%_70%,rgba(139,92,246,0.14),transparent_42%),#02050e]"
      />
    );
  }

  return (
    <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
      <WebGLErrorBoundary>
        <Canvas
          shadows
          eventSource={typeof document !== 'undefined' ? document.body : undefined}
          eventPrefix="client"
          dpr={isMobile ? [1, 1.35] : [1, 1.75]}
          camera={{ position: [0, 0.12, 7.2], fov: isMobile ? 54 : 44, near: 0.1, far: 85 }}
          gl={{ antialias: true, powerPreference: 'high-performance', alpha: true }}
        >
          <color attach="background" args={['#02050e']} />
          <fog attach="fog" args={['#02050e', 8.5, 16.5]} />

          {/* Procedural Studio Environment for crisp metallic & glass reflections (zero external assets) */}
          <Environment resolution={256} frames={1}>
            <Lightformer
              form="rect"
              intensity={2.4}
              color="#7dd3fc"
              scale={[8, 4, 1]}
              position={[4, 4, 4]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={1.6}
              color="#a78bfa"
              scale={[6, 6, 1]}
              position={[-5, -2, 2]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="ring"
              intensity={2}
              color="#e0f2fe"
              scale={5}
              position={[0, 6, -3]}
              rotation={[Math.PI / 2, 0, 0]}
            />
          </Environment>

          <ambientLight intensity={0.38} color="#93c5fd" />
          <spotLight
            position={[5, 8, 7]}
            angle={0.48}
            penumbra={0.85}
            intensity={42}
            color="#e0f2fe"
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <directionalLight position={[-6, -3, -8]} intensity={0.75} color="#8b5cf6" />

          <Suspense fallback={null}>
            <AdaptiveDpr pixelated />
            <CameraRig
              scrollProgressRef={scrollProgressRef}
              reducedMotion={reducedMotion}
              isMobile={isMobile}
            />
            <StarfieldNebula
              count={sceneMode === 'wave' ? (isMobile ? 90 : 160) : isMobile ? 220 : 440}
              reducedMotion={reducedMotion}
            />
            {sceneMode === 'cosmos' && (
              <NeuralCore
                position={isMobile ? [0.65, 1.7, -2.1] : [2.35, 0.05, 0]}
                scale={isMobile ? 0.6 : 0.96}
                scrollProgressRef={scrollProgressRef}
                reducedMotion={reducedMotion}
                isMobile={isMobile}
              />
            )}
            {sceneMode === 'meridian' && (
              <PrecisionMeridian
                position={isMobile ? [0.65, 1.7, -2.1] : [2.35, 0.05, 0]}
                scale={isMobile ? 0.6 : 0.96}
                scrollProgressRef={scrollProgressRef}
                reducedMotion={reducedMotion}
                isMobile={isMobile}
              />
            )}
            {sceneMode === 'wave' && (
              <KineticWaveField
                scrollProgressRef={scrollProgressRef}
                reducedMotion={reducedMotion}
                isMobile={isMobile}
              />
            )}
            <IdentityMonoliths
              position={isMobile ? [0, 0.6, -7.8] : [-2.65, 0.05, -7.2]}
              reducedMotion={reducedMotion}
            />
            <SkillConstellation
              position={isMobile ? [0, 0.4, -14.8] : [1.85, 0.1, -14.2]}
              activeDomainId={activeSkillDomain}
              reducedMotion={reducedMotion}
            />
            <ProjectSatellites
              activeCategory={activeProjectCategory}
              reducedMotion={reducedMotion}
            />
            <SignalBeacon
              position={isMobile ? [0, 0.5, -31.8] : [2.45, 0.05, -31.2]}
              reducedMotion={reducedMotion}
            />
          </Suspense>
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
