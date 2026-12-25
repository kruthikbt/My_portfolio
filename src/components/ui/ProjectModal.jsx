import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Badge } from './Badge';
import { GlowButton } from './GlowButton';
import { MenuIcon, SparkleOrbitIcon } from '../../assets/icons';

/**
 * Accessible Framer Motion modal displaying full project architecture and engineering highlights.
 */
export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-surface relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl border border-cyan-400/30 p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-cyan-300">
                  {project.orbitCode}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-2 text-2xl sm:text-3xl font-bold text-slate-50"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-slate-300">{project.tagline}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 hover:border-cyan-400/40 hover:text-white transition-colors cursor-pointer"
              >
                <MenuIcon open className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <Badge tone="cyan">{project.category}</Badge>
              <Badge tone="violet">{project.status}</Badge>
              <Badge tone="slate">{project.year}</Badge>
            </div>

            <div className="mt-6 space-y-5 text-sm sm:text-base text-slate-300 leading-relaxed">
              <div>
                <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-cyan-200 mb-1.5">
                  Mission Overview
                </h4>
                <p>{project.summary}</p>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-cyan-200 mb-1.5">
                  System Architecture
                </h4>
                <p>{project.architecture}</p>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-cyan-200 mb-2">
                  Key Engineering Highlights
                </h4>
                <ul className="space-y-2">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <SparkleOrbitIcon className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-cyan-200 mb-2">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <Badge key={tech} tone="blue">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-mono-tech text-slate-400">
                Engineered by Kruthik BT // Bengaluru Sector
              </span>
              <GlowButton
                variant="secondary"
                href="#contact"
                onClick={onClose}
              >
                Discuss Similar Build
              </GlowButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
