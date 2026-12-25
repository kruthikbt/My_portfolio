import { UNIVERSE_SECTORS } from '../../data/portfolioData';

/**
 * Fixed vertical cosmic depth indicator on large screens.
 */
export function SectorRail({ activeSector, reducedMotion }) {
  const jumpTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <aside
      aria-label="Universe depth indicator"
      className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3"
    >
      {UNIVERSE_SECTORS.map((sector) => {
        const isActive = sector.id === activeSector;
        return (
          <button
            key={sector.id}
            type="button"
            onClick={() => jumpTo(sector.id)}
            aria-label={`Jump to ${sector.label}`}
            aria-current={isActive ? 'location' : undefined}
            className="group flex items-center gap-3 py-1 cursor-pointer"
          >
            <span
              className={`font-mono-tech text-[11px] uppercase tracking-widest transition-all duration-200 ${
                isActive
                  ? 'opacity-100 text-cyan-300 translate-x-0'
                  : 'opacity-0 group-hover:opacity-80 text-slate-400 translate-x-2 group-hover:translate-x-0'
              }`}
            >
              {sector.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                isActive
                  ? 'w-3 h-3 bg-cyan-400 shadow-[0_0_12px_#22d3ee]'
                  : 'w-2 h-2 bg-slate-600 group-hover:bg-cyan-300'
              }`}
            />
          </button>
        );
      })}
    </aside>
  );
}
