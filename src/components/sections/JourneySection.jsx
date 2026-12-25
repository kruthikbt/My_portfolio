import { GlassPanel } from '../ui/GlassPanel';
import { SectionHeader } from '../ui/SectionHeader';
import { Badge } from '../ui/Badge';
import { JOURNEY_MILESTONES } from '../../data/portfolioData';

/**
 * Sector 05: Journey — Engineering progression from CSE foundations to AI/ML & freelance delivery.
 */
export function JourneySection() {
  return (
    <section
      id="journey"
      aria-label="Engineering Journey"
      className="relative py-24 sm:py-32 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-6xl space-y-12">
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
      </div>
    </section>
  );
}
