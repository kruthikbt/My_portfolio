import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { GlassPanel } from '../ui/GlassPanel';
import { SectionHeader } from '../ui/SectionHeader';
import { Badge } from '../ui/Badge';
import { GlowButton } from '../ui/GlowButton';
import { MilestoneImage } from '../ui/MilestoneImage';
import { ShowcaseCardModal } from '../ui/ShowcaseCardModal';
import { SparkleOrbitIcon } from '../../assets/icons';
import { HeroExplodingCube } from '../three/HeroExplodingCube';
import { JOURNEY_MILESTONES } from '../../data/portfolioData';
import { MILESTONE_CARDS } from '../../data/milestonesData';

/**
 * Sector 05: Journey — Engineering progression plus "Unbox my Journey"
 * where a 125-cube (5x5x5) cluster bursts into certificate & workshop cards.
 */
export function JourneySection({ reducedMotion = false }) {
  const [phase, setPhase] = useState('cube'); // 'cube' | 'bursting' | 'grid'
  const [activeCard, setActiveCard] = useState(null);

  return (
    <section
      id="journey"
      aria-label="Engineering Journey"
      className="relative py-24 sm:py-32 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-6xl space-y-14">
        <div data-reveal>
          <SectionHeader
            sectorCode="05"
            sectorLabel="Journey"
            title="Evolution Through Code & Intelligence"
            description="A continuous trajectory from core Computer Science fundamentals to AI/ML research and shipping real-world digital products."
          />
        </div>

        <div className="relative pl-6 sm:pl-8 border-l border-cyan-400/25 space-y-6">
          {JOURNEY_MILESTONES.map((milestone, idx) => (
            <div key={milestone.phase} className="relative" data-reveal>
              <span
                aria-hidden="true"
                className="absolute -left-[31px] sm:-left-[39px] top-7 h-3.5 w-3.5 rounded-full border-2 border-cyan-300 bg-[#02050e] shadow-[0_0_12px_rgba(34,211,238,0.65)]"
              />
              <GlassPanel interactive className="p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-cyan-300">
                    {milestone.phase}
                  </span>
                  <Badge tone={idx === 1 ? 'violet' : 'cyan'}>{milestone.period}</Badge>
                </div>

                <h3 className="mt-3 text-xl sm:text-2xl font-bold text-slate-50">
                  {milestone.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-slate-300/90 leading-relaxed">
                  {milestone.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {milestone.tags.map((tag) => (
                    <Badge key={tag} tone="blue">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </GlassPanel>
            </div>
          ))}
        </div>

        {/* Subsection: Unbox my Journey */}
        <div id="unbox-journey" className="pt-4" data-reveal>
          <GlassPanel className="p-6 sm:p-8 lg:p-10">
            <AnimatePresence mode="wait">
              {phase !== 'grid' ? (
                <motion.div
                  key="journey-cube-stage"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reducedMotion ? 0.05 : 0.25 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                >
                  <div className="lg:col-span-5 space-y-4">
                    <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-950/35 px-3 py-1 text-[11px] font-mono-tech uppercase tracking-[0.2em] text-cyan-300">
                      <SparkleOrbitIcon className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Interactive Artifact</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-slate-50">
                      Unbox my Journey
                    </h3>
                    <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed">
                      Every skill and milestone connects like modular blocks inside a single
                      system. Drag the 125-cube cluster to rotate, and click it to unbox my
                      certificates and workshop milestones.
                    </p>
                  </div>

                  <div className="lg:col-span-7">
                    <HeroExplodingCube
                      bursting={phase === 'bursting'}
                      onTriggerBurst={() => setPhase('bursting')}
                      onBurstFinished={() => setPhase('grid')}
                      reducedMotion={reducedMotion}
                    />
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="journey-cards-grid"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reducedMotion ? 0.05 : 0.25 }}
                  className="space-y-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
                    <div>
                      <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-cyan-300">
                        Unbox my Journey // {MILESTONE_CARDS.length} Milestones
                      </p>
                      <h3 className="mt-1 text-xl sm:text-2xl font-bold text-slate-50">
                        Certificates &amp; Workshop Highlights
                      </h3>
                    </div>

                    <GlowButton
                      variant="secondary"
                      onClick={() => setPhase('cube')}
                      className="px-4 py-2 text-xs self-start sm:self-auto"
                    >
                      <SparkleOrbitIcon className="w-3.5 h-3.5 text-cyan-300" />
                      <span>Reassemble Cube</span>
                    </GlowButton>
                  </div>

                  {/* 2-column scrollable grid on phones, neat responsive grid on desktop */}
                  <div
                    aria-label="Certificates and workshop photos"
                    className="grid grid-cols-2 max-h-[58vh] overflow-y-auto pr-1 sm:max-h-none sm:overflow-visible sm:pr-0 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4"
                  >
                    {MILESTONE_CARDS.map((card, idx) => (
                      <motion.button
                        key={card.id}
                        type="button"
                        onClick={() => setActiveCard(card)}
                        initial={
                          reducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, scale: 0.72, y: 24 }
                        }
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{
                          duration: reducedMotion ? 0.05 : 0.42,
                          delay: reducedMotion ? 0 : idx * 0.055,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        whileHover={reducedMotion ? undefined : { y: -4 }}
                        className="glass-surface glass-surface-interactive text-left rounded-2xl p-2.5 sm:p-3 flex flex-col gap-2.5 cursor-pointer focus-visible:outline-cyan-400"
                      >
                        <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#040a18]">
                          <MilestoneImage card={card} fit="cover" />
                        </div>

                        <div className="space-y-1 px-0.5">
                          <Badge
                            tone={card.type === 'Certificate' ? 'cyan' : 'violet'}
                            className="px-2 py-0.5 text-[10px]"
                          >
                            {card.type}
                          </Badge>
                          <h4 className="font-display text-xs sm:text-sm font-semibold text-slate-100 leading-snug">
                            {card.title}
                          </h4>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </GlassPanel>
        </div>
      </div>

      <ShowcaseCardModal
        card={activeCard}
        onClose={() => setActiveCard(null)}
        reducedMotion={reducedMotion}
      />
    </section>
  );
}
