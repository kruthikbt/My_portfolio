import { motion } from 'framer-motion';
import { GlowButton } from '../ui/GlowButton';
import {
  ArrowUpRightIcon,
  ChevronDownIcon,
  DownloadIcon,
} from '../../assets/icons';
import { PROFILE } from '../../data/portfolioData';

const HERO_CONTAINER = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.05,
    },
  },
};

const HERO_ITEM = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

/**
 * Sector 01: "ENTER MY DIGITAL WORLD" — Full-screen Hero with classic editorial stagger.
 */
export function HeroSection() {
  return (
    <section
      id="hero"
      aria-label="Enter My Digital World — Hero"
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-8 px-4 sm:px-6"
    >
      {/* Main Hero Grid: Left Content cleanly shielded from 3D overlap */}
      <div className="mx-auto max-w-6xl w-full my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <motion.div
          variants={HERO_CONTAINER}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 relative z-10 space-y-7 rounded-3xl bg-[radial-gradient(ellipse_at_left,rgba(2,5,14,0.82)_0%,rgba(2,5,14,0.45)_62%,transparent_100%)] p-3 sm:p-5 lg:p-6"
        >
          {/* Availability Indicator */}
          <motion.div
            variants={HERO_ITEM}
            className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-950/35 backdrop-blur-md px-3.5 py-1.5 text-xs font-medium text-emerald-200"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span>{PROFILE.availability}</span>
          </motion.div>

          {/* Identity Block */}
          <div className="space-y-3">
            <motion.div variants={HERO_ITEM} className="space-y-1">
              <p className="font-display text-sm sm:text-base font-bold tracking-[0.26em] uppercase text-cyan-300">
                KRUTHIK BT
              </p>
              <p className="font-mono-tech text-xs sm:text-sm tracking-wide text-slate-300">
                {PROFILE.identities.join(' | ')}
              </p>
            </motion.div>

            <motion.h1
              variants={HERO_ITEM}
              className="pt-2 text-4xl sm:text-5xl lg:text-[3.75rem] font-bold leading-[1.06] tracking-tight text-slate-50 drop-shadow-[0_4px_24px_rgba(2,5,14,0.9)]"
            >
              Building Ideas Into{' '}
              <span className="text-gradient-cosmic">Digital Experiences.</span>
            </motion.h1>

            <motion.p
              variants={HERO_ITEM}
              className="pt-1 text-base sm:text-lg text-slate-200/90 max-w-xl leading-relaxed"
            >
              {PROFILE.subheadline}
            </motion.p>
          </div>

          {/* Primary Actions */}
          <motion.div variants={HERO_ITEM} className="flex flex-wrap items-center gap-4 pt-1">
            <GlowButton href="#projects" variant="primary">
              <span>Explore My Work</span>
              <ArrowUpRightIcon className="w-4 h-4" />
            </GlowButton>

            <GlowButton
              href={PROFILE.resumeUrl}
              download="Kruthik_BT_Resume.pdf"
              variant="secondary"
            >
              <DownloadIcon className="w-4 h-4 text-cyan-300" />
              <span>Download Resume</span>
            </GlowButton>
          </motion.div>
        </motion.div>

        {/* Right visual breathing zone dedicated to the interactive 3D core */}
        <div className="hidden lg:block lg:col-span-5" aria-hidden="true" />
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.45 }}
        className="mx-auto flex justify-center pt-6"
      >
        <a
          href="#about"
          aria-label="Scroll down to About section"
          className="group inline-flex flex-col items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.22em] text-slate-400 hover:text-cyan-300 transition-colors"
        >
          <span>Scroll</span>
          <span className="flex h-8 w-5 items-start justify-center rounded-full border border-slate-500/50 group-hover:border-cyan-400/70 p-1 transition-colors">
            <motion.span
              animate={{ y: [0, 8, 0], opacity: [1, 0.35, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="h-1.5 w-1.5 rounded-full bg-cyan-400"
            />
          </span>
          <ChevronDownIcon className="w-3.5 h-3.5 text-cyan-400/80 group-hover:translate-y-0.5 transition-transform" />
        </a>
      </motion.div>
    </section>
  );
}
