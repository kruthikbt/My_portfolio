import { GlassPanel } from '../ui/GlassPanel';
import { SectionHeader } from '../ui/SectionHeader';
import { Badge } from '../ui/Badge';
import { ABOUT_PILLARS, PROFILE } from '../../data/portfolioData';

/**
 * Sector 02: Origin Matrix — Narrative & core engineering pillars.
 */
export function AboutSection() {
  return (
    <section
      id="about"
      aria-label="About Kruthik BT"
      className="relative py-24 sm:py-32 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left spacer + orbital coordinates readout framing the 3D IdentityMonoliths */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5" data-reveal>
          <SectionHeader
            sectorCode="02"
            sectorLabel="Origin Matrix"
            title="Bridging AI Intelligence with Production Craft"
            description="Based in Bengaluru — India's tech nerve center — I study Computer Science Engineering with an AI & Machine Learning specialization while shipping real-world software."
          />

          <GlassPanel className="p-5 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono-tech">
              <span className="text-slate-400">COORDINATES</span>
              <span className="text-cyan-300">{PROFILE.coordinates}</span>
            </div>
            <div className="flex items-center justify-between text-xs font-mono-tech">
              <span className="text-slate-400">ACADEMIC TRACK</span>
              <span className="text-slate-100">B.E. / B.Tech CSE (AI &amp; ML)</span>
            </div>
            <div className="flex items-center justify-between text-xs font-mono-tech">
              <span className="text-slate-400">MODE</span>
              <span className="text-violet-300">Student // Freelancer</span>
            </div>
          </GlassPanel>
        </div>

        {/* Right pillar cards */}
        <div className="lg:col-span-7 grid grid-cols-1 gap-5">
          {ABOUT_PILLARS.map((pillar, index) => (
            <GlassPanel
              key={pillar.id}
              interactive
              data-reveal
              className="p-6 sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-cyan-300">
                  0{index + 1} // {pillar.tag}
                </span>
                <Badge tone={index === 1 ? 'blue' : index === 2 ? 'violet' : 'cyan'}>
                  {pillar.metric}
                </Badge>
              </div>
              <h3 className="mt-3 text-xl sm:text-2xl font-bold text-slate-50">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-slate-300/90 leading-relaxed">
                {pillar.description}
              </p>
            </GlassPanel>
          ))}
        </div>
      </div>
    </section>
  );
}
