import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { UNIVERSE_SECTORS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

/**
 * Tracks continuous scroll progress in a mutable ref (zero React re-renders per frame)
 * for smooth Three.js camera flight, plus activeSector state for HUD navigation.
 */
export function useUniverseScroll() {
  const scrollProgressRef = useRef(0);
  const [activeSector, setActiveSector] = useState(UNIVERSE_SECTORS[0].id);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      start: 0,
      end: () => Math.max(1, document.documentElement.scrollHeight - window.innerHeight),
      onUpdate: (self) => {
        scrollProgressRef.current = self.progress;
      },
    });

    const sectorTriggers = UNIVERSE_SECTORS.map((sector) => {
      const element = document.getElementById(sector.id);
      if (!element) return null;

      return ScrollTrigger.create({
        trigger: element,
        start: 'top 52%',
        end: 'bottom 48%',
        onEnter: () => setActiveSector(sector.id),
        onEnterBack: () => setActiveSector(sector.id),
      });
    }).filter(Boolean);

    return () => {
      trigger.kill();
      sectorTriggers.forEach((st) => st.kill());
    };
  }, []);

  return { scrollProgressRef, activeSector };
}
