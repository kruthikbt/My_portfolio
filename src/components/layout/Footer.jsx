import { BrandEmblem } from '../../assets/universeSvg';
import { LocationPinIcon } from '../../assets/icons';
import { PROFILE, UNIVERSE_SECTORS } from '../../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

/**
 * Cosmic horizon footer anchoring Kruthik BT's identity and sector shortcuts.
 */
export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#02050e]/85 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-3.5">
          <BrandEmblem className="w-10 h-10" />
          <div>
            <p className="font-display font-semibold text-slate-100">{PROFILE.name}</p>
            <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-0.5">
              <LocationPinIcon className="w-3.5 h-3.5 text-cyan-400" />
              <span>
                {PROFILE.location} ({PROFILE.coordinates})
              </span>
            </p>
          </div>
        </div>

        <nav aria-label="Footer sector links" className="flex flex-wrap gap-4 text-xs text-slate-400">
          {UNIVERSE_SECTORS.map((sector) => (
            <a
              key={sector.id}
              href={`#${sector.id}`}
              className="hover:text-cyan-300 transition-colors font-mono-tech uppercase tracking-wider"
            >
              {sector.code} {sector.label}
            </a>
          ))}
        </nav>

        <p className="text-xs text-slate-500 font-mono-tech">
          © {CURRENT_YEAR} Kruthik BT // Neural Cosmos
        </p>
      </div>
    </footer>
  );
}
