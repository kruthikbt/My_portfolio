import { AnimatePresence, motion } from 'framer-motion';
import { GlassPanel } from '../ui/GlassPanel';
import { SectionHeader } from '../ui/SectionHeader';
import {
  AutomationPulseIcon,
  CodeMatrixIcon,
  CpuNeuralIcon,
  MobileNodeIcon,
} from '../../assets/icons';
import { SKILL_DOMAINS } from '../../data/portfolioData';

const DOMAIN_ICONS = {
  'ai-ml': CpuNeuralIcon,
  web: CodeMatrixIcon,
  app: MobileNodeIcon,
  automation: AutomationPulseIcon,
};

/**
 * Sector 03: Tech Nebula — Interactive capability matrix synced to the 3D SkillConstellation.
 */
export function SkillsSection({ activeDomainId, onSelectDomain }) {
  const activeDomain =
    SKILL_DOMAINS.find((domain) => domain.id === activeDomainId) || SKILL_DOMAINS[0];

  return (
    <section
      id="skills"
      aria-label="Technical capabilities"
      className="relative py-24 sm:py-32 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-6xl space-y-12">
        <div data-reveal>
          <SectionHeader
            sectorCode="03"
            sectorLabel="Tech Nebula"
            title="Interactive Skill Constellation"
            description="Select a capability node to inspect the tools, frameworks, and engineering workflows powering my builds. Each node illuminates its counterpart in the 3D constellation."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Domain Selector Nodes */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5" data-reveal>
            {SKILL_DOMAINS.map((domain) => {
              const Icon = DOMAIN_ICONS[domain.id] || CpuNeuralIcon;
              const isSelected = domain.id === activeDomain.id;

              return (
                <button
                  key={domain.id}
                  type="button"
                  onClick={() => onSelectDomain(domain.id)}
                  onMouseEnter={() => onSelectDomain(domain.id)}
                  aria-pressed={isSelected}
                  className={`text-left rounded-2xl p-4 sm:p-5 transition-all duration-200 cursor-pointer border ${
                    isSelected
                      ? 'glass-surface border-cyan-400/50 shadow-[0_0_28px_rgba(34,211,238,0.16)]'
                      : 'bg-slate-950/45 border-white/10 hover:border-cyan-400/30 hover:bg-slate-900/55'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5"
                        style={{ color: domain.color }}
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-base font-semibold text-slate-100">
                          {domain.name}
                        </h3>
                        <p className="text-xs font-mono-tech text-slate-400">
                          {domain.skills.length} Core Modules
                        </p>
                      </div>
                    </div>

                    <span
                      className={`h-2.5 w-2.5 rounded-full transition-transform ${
                        isSelected ? 'scale-125' : 'opacity-40'
                      }`}
                      style={{
                        backgroundColor: domain.color,
                        boxShadow: isSelected ? `0 0 12px ${domain.color}` : 'none',
                      }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Domain Telemetry Panel */}
          <div className="lg:col-span-7" data-reveal>
            <GlassPanel className="p-6 sm:p-8 min-h-[360px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDomain.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                    <div>
                      <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-cyan-300">
                        Active Constellation Node
                      </span>
                      <h3 className="mt-1 text-2xl font-bold text-slate-50">
                        {activeDomain.name}
                      </h3>
                    </div>
                    <span
                      className="rounded-full px-3 py-1 text-xs font-mono-tech border"
                      style={{
                        color: activeDomain.color,
                        borderColor: `${activeDomain.color}55`,
                        backgroundColor: `${activeDomain.color}14`,
                      }}
                    >
                      {activeDomain.shortName}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {activeDomain.summary}
                  </p>

                  <div className="space-y-4">
                    {activeDomain.skills.map((skill, idx) => (
                      <div key={skill.name} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs sm:text-sm">
                          <span className="font-medium text-slate-100">{skill.name}</span>
                          <span className="font-mono-tech text-cyan-300">{skill.level}%</span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-slate-900/90 overflow-hidden border border-white/5">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${skill.level}%` }}
                            transition={{ duration: 0.55, delay: idx * 0.05, ease: 'easeOut' }}
                            className="h-full rounded-full"
                            style={{
                              background: `linear-gradient(90deg, ${activeDomain.color}, #8b5cf6)`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </GlassPanel>
          </div>
        </div>
      </div>
    </section>
  );
}
