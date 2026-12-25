import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { UniverseCanvas } from './components/three/UniverseCanvas';
import { Navbar } from './components/layout/Navbar';
import { SectorRail } from './components/layout/SectorRail';
import { SceneSwitcher } from './components/layout/SceneSwitcher';
import { Footer } from './components/layout/Footer';
import { ScrollProgressBar } from './components/ui/ScrollProgressBar';
import { HomePage } from './pages/HomePage';
import { useMediaQuery } from './hooks/useMediaQuery';
import { useUniverseScroll } from './hooks/useScrollProgress';

export function App() {
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const isMobile = useMediaQuery('(max-width: 767px)');

  const [manualReducedMotion, setManualReducedMotion] = useState(null);
  const reducedMotion =
    manualReducedMotion !== null ? manualReducedMotion : prefersReducedMotion;

  const [sceneMode, setSceneMode] = useState('meridian');
  const [activeSkillDomain, setActiveSkillDomain] = useState('ai-ml');
  const [activeProjectCategory, setActiveProjectCategory] = useState('All');

  const { scrollProgressRef, activeSector } = useUniverseScroll();

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      <div className="relative isolate min-h-screen text-slate-100">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <ScrollProgressBar />

        <UniverseCanvas
          sceneMode={sceneMode}
          scrollProgressRef={scrollProgressRef}
          activeSkillDomain={activeSkillDomain}
          activeProjectCategory={activeProjectCategory}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
        />

        {/* Subtle architectural HUD grid texture layered delicately over the 3D scene */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[1] hud-grid-overlay opacity-40"
        />

        <Navbar
          activeSector={activeSector}
          reducedMotion={reducedMotion}
          onToggleMotion={() => setManualReducedMotion((prev) => !(prev ?? reducedMotion))}
          sceneMode={sceneMode}
          onChangeSceneMode={setSceneMode}
        />

        <SceneSwitcher sceneMode={sceneMode} onChangeMode={setSceneMode} />

        <SectorRail activeSector={activeSector} reducedMotion={reducedMotion} />

        <HomePage
          activeSkillDomain={activeSkillDomain}
          onSelectSkillDomain={setActiveSkillDomain}
          activeProjectCategory={activeProjectCategory}
          onSelectProjectCategory={setActiveProjectCategory}
          reducedMotion={reducedMotion}
        />

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
