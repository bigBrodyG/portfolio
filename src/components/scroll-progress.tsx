'use client';

import { motion, useScroll } from 'framer-motion';

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-gradient-to-r from-primary via-secondary to-accent"
      style={{ scaleX: scrollYProgress, transformOrigin: '0% 50%' }}
    />
  );
}
