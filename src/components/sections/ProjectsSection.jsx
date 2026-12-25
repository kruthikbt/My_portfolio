import { AnimatePresence, motion } from 'framer-motion';
import { GlassPanel } from '../ui/GlassPanel';
import { SectionHeader } from '../ui/SectionHeader';
import { Badge } from '../ui/Badge';
import { ArrowUpRightIcon } from '../../assets/icons';
import { PROJECT_CATEGORIES, PROJECTS } from '../../data/portfolioData';

/**
 * Sector 04: Orbital Satellites — Filterable showcase builds with deep-dive inspection modal.
 */
export function ProjectsSection({
  activeCategory,
  onSelectCategory,
  onInspectProject,
}) {
  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section
      id="projects"
      aria-label="Featured projects"
      className="relative py-24 sm:py-32 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-6xl space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6" data-reveal>
          <SectionHeader
            sectorCode="04"
            sectorLabel="Orbital Satellites"
            title="Engineered Missions & Systems"
            description="Selected AI/ML, interactive 3D web, mobile application, and automation builds designed for performance, clarity, and real utility."
          />

          {/* Accessible Category Filter */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCategory(category)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-mono-tech uppercase tracking-wider transition-all cursor-pointer border ${
                    active
                      ? 'bg-cyan-400/15 border-cyan-400/50 text-cyan-200 shadow-[0_0_20px_rgba(34,211,238,0.18)]'
                      : 'bg-slate-950/55 border-white/10 text-slate-300 hover:border-cyan-400/30 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
              >
                <GlassPanel
                  interactive
                  className="h-full p-6 sm:p-7 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-cyan-300">
                        {project.orbitCode}
                      </span>
                      <Badge tone="slate">{project.year}</Badge>
                    </div>

                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-50">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm text-cyan-200/90 font-medium">
                        {project.tagline}
                      </p>
                    </div>

                    <p className="text-sm text-slate-300/90 leading-relaxed">
                      {project.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.stack.map((tech) => (
                        <Badge key={tech} tone="blue">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                    <span className="text-xs font-mono-tech text-slate-400">
                      {project.status}
                    </span>
                    <button
                      type="button"
                      onClick={() => onInspectProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-4 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-400/20 hover:border-cyan-300/60 transition-colors cursor-pointer"
                    >
                      <span>Inspect Architecture</span>
                      <ArrowUpRightIcon className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </GlassPanel>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
