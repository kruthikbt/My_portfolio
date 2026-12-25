import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeroSection } from '../components/sections/HeroSection';
import { AboutSection } from '../components/sections/AboutSection';
import { SkillsSection } from '../components/sections/SkillsSection';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { JourneySection } from '../components/sections/JourneySection';
import { ContactSection } from '../components/sections/ContactSection';
import { ProjectModal } from '../components/ui/ProjectModal';

gsap.registerPlugin(ScrollTrigger);

/**
 * Connected 5-sector digital universe experience with GSAP scroll-triggered reveals.
 */
export function HomePage({
  activeSkillDomain,
  onSelectSkillDomain,
  activeProjectCategory,
  onSelectProjectCategory,
  reducedMotion,
}) {
  const containerRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return undefined;

    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray('[data-reveal]');
      elements.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <main id="main-content" ref={containerRef} className="relative z-10">
      <HeroSection />
      <AboutSection />
      <SkillsSection
        activeDomainId={activeSkillDomain}
        onSelectDomain={onSelectSkillDomain}
      />
      <ProjectsSection
        activeCategory={activeProjectCategory}
        onSelectCategory={onSelectProjectCategory}
        onInspectProject={setSelectedProject}
      />
      <JourneySection reducedMotion={reducedMotion} />
      <ContactSection />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </main>
  );
}
