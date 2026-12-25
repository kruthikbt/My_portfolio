import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Classic 2px top hairline indicator tracking scroll depth with spring damping.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 inset-x-0 z-50 h-[2px] origin-left bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-400 pointer-events-none"
    />
  );
}
