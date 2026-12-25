import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandEmblem } from '../../assets/universeSvg';
import { MenuIcon, SparkleOrbitIcon } from '../../assets/icons';
import { PROFILE, SCENE_MODES, UNIVERSE_SECTORS } from '../../data/portfolioData';

/**
 * Transparent floating pill-shaped navigation bar containing:
 * Home, About, Skills, Projects, Journey, Contact — plus accessible motion toggle & mobile drawer.
 */
export function Navbar({
  activeSector,
  reducedMotion,
  onToggleMotion,
  sceneMode,
  onChangeSceneMode,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-4 sm:px-6 pt-4 pointer-events-none">
      <nav
        aria-label="Primary universe navigation"
        className="mx-auto max-w-5xl rounded-full border border-white/12 bg-[#040a18]/45 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)] px-3.5 sm:px-5 py-2 flex items-center justify-between gap-3 pointer-events-auto"
      >
        {/* Identity Emblem */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('hero');
          }}
          className="flex items-center gap-2.5 group pl-1"
          aria-label="Kruthik BT Home"
        >
          <BrandEmblem className="w-8 h-8 transition-transform duration-300 group-hover:rotate-12" />
          <span className="font-display text-sm font-bold text-slate-50 tracking-wider hidden sm:inline">
            KBT
          </span>
        </a>

        {/* Desktop Pill Links: Home, About, Skills, Projects, Journey, Contact */}
        <ul className="hidden md:flex items-center gap-1">
          {UNIVERSE_SECTORS.map((sector) => {
            const isActive = activeSector === sector.id;
            return (
              <li key={sector.id}>
                <button
                  type="button"
                  onClick={() => handleNavClick(sector.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors cursor-pointer ${
                    isActive ? 'text-cyan-100' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-cyan-400/15 border border-cyan-400/35 shadow-[0_0_16px_rgba(34,211,238,0.18)]"
                    />
                  )}
                  <span className="relative z-10">{sector.label}</span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-2 pr-0.5">
          <button
            type="button"
            onClick={onToggleMotion}
            aria-pressed={reducedMotion}
            title={reducedMotion ? 'Enable full 3D motion' : 'Reduce 3D motion'}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-mono-tech text-slate-300 hover:border-cyan-400/40 hover:text-cyan-200 transition-colors cursor-pointer"
          >
            <SparkleOrbitIcon className="w-3.5 h-3.5 text-cyan-400" />
            <span>{reducedMotion ? 'Calm' : 'Live 3D'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-universe-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden rounded-full border border-white/10 bg-white/5 p-2 text-slate-200 hover:border-cyan-400/40 cursor-pointer"
          >
            <MenuIcon open={mobileOpen} className="w-5 h-5" />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-universe-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mx-auto max-w-5xl mt-2 rounded-3xl p-4 pointer-events-auto bg-[#050b1a]/95 backdrop-blur-2xl border border-cyan-400/25 shadow-[0_24px_60px_rgba(0,0,0,0.8)]"
          >
            <ul className="space-y-1">
              {UNIVERSE_SECTORS.map((sector) => {
                const isActive = activeSector === sector.id;
                return (
                  <li key={sector.id}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(sector.id)}
                      className={`w-full flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-cyan-400/15 text-cyan-200 border border-cyan-400/30'
                          : 'text-slate-200 hover:bg-white/5'
                      }`}
                    >
                      <span>{sector.label}</span>
                      <span className="font-mono-tech text-xs text-cyan-400">{sector.code}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-3 pt-3 border-t border-white/10 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono-tech text-slate-400">
                  {PROFILE.coordinates}
                </span>
                <button
                  type="button"
                  onClick={onToggleMotion}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-mono-tech text-cyan-200 cursor-pointer"
                >
                  {reducedMotion ? 'Motion: Calm' : 'Motion: Live 3D'}
                </button>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono-tech text-slate-400">
                  Scene Style
                </span>
                <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1">
                  {SCENE_MODES.map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => onChangeSceneMode(mode.id)}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-medium cursor-pointer transition-colors ${
                        sceneMode === mode.id
                          ? 'bg-cyan-400/20 text-cyan-200'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
