import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

const EASE = [0.16, 1, 0.3, 1] as const;

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
  as?: 'div' | 'li' | 'span' | 'figure';
};

/** Scroll-triggered fade-and-rise, used across the site for section content. */
export function Reveal({ children, className, delay = 0, y = 30, once = true }: RevealProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-10% 0px -10% 0px' }}
      transition={{ duration: 0.95, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** A thin gold rule that draws itself in from the left when scrolled into view. */
export function RevealRule({ className }: { className?: string }) {
  return (
    <motion.div
      className={className ? `reveal-rule ${className}` : 'reveal-rule'}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: '-5% 0px' }}
      transition={{ duration: 1.3, ease: EASE }}
    />
  );
}
