import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Badge } from './Badge';
import { MilestoneImage } from './MilestoneImage';
import { MenuIcon } from '../../assets/icons';

/**
 * Full-size card preview modal for certificates & workshop photos with accessible Close button.
 */
export function ShowcaseCardModal({ card, onClose, reducedMotion = false }) {
  useEffect(() => {
    if (!card) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [card, onClose]);

  return (
    <AnimatePresence>
      {card && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="showcase-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.05 : 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/85 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 16 }}
            animate={reducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: reducedMotion ? 0.05 : 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-surface relative w-full max-w-3xl rounded-3xl border border-cyan-400/35 p-5 sm:p-7 shadow-[0_24px_80px_rgba(2,6,23,0.9)]"
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <Badge tone={card.type === 'Certificate' ? 'cyan' : 'violet'}>
                    {card.type}
                  </Badge>
                  {card.year && <Badge tone="slate">{card.year}</Badge>}
                </div>
                <h3 id="showcase-modal-title" className="text-xl sm:text-2xl font-bold text-slate-50">
                  {card.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close full-size card"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-slate-200 hover:border-cyan-400/50 hover:text-white transition-colors cursor-pointer"
              >
                <MenuIcon open className="w-4 h-4" />
                <span>Close</span>
              </button>
            </div>

            <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-cyan-400/20 bg-[#040a18]">
              <MilestoneImage card={card} fit="contain" />
            </div>

            {(card.subtitle || card.issuer) && (
              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm text-slate-300">
                {card.subtitle && <p>{card.subtitle}</p>}
                {card.issuer && (
                  <span className="font-mono-tech text-xs text-cyan-300 shrink-0">
                    {card.issuer}
                  </span>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
