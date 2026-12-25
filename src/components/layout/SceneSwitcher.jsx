import { motion } from 'framer-motion';
import { SCENE_MODES } from '../../data/portfolioData';

/**
 * Minimal glass pill switcher letting visitors choose between classic & cosmic 3D backdrops.
 */
export function SceneSwitcher({ sceneMode, onChangeMode }) {
  return (
    <div
      role="group"
      aria-label="Background animation style"
      className="hidden md:flex fixed bottom-6 left-6 z-30 items-center gap-1 rounded-full border border-white/12 bg-[#040a18]/65 backdrop-blur-xl px-2 py-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
    >
      <span className="px-2 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-slate-400">
        Motion
      </span>
      {SCENE_MODES.map((mode) => {
        const active = sceneMode === mode.id;
        return (
          <button
            key={mode.id}
            type="button"
            onClick={() => onChangeMode(mode.id)}
            aria-pressed={active}
            className={`relative rounded-full px-3 py-1 text-[11px] font-medium tracking-wide transition-colors cursor-pointer ${
              active ? 'text-cyan-100' : 'text-slate-400 hover:text-slate-100'
            }`}
          >
            {active && (
              <motion.span
                layoutId="scene-mode-pill"
                transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                className="absolute inset-0 rounded-full bg-cyan-400/15 border border-cyan-400/35"
              />
            )}
            <span className="relative z-10">{mode.label}</span>
          </button>
        );
      })}
    </div>
  );
}
