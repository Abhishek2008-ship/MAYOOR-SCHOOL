import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef, type ReactNode } from 'react';

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Cinematic image reveal: the frame opens from a soft mask as it enters
 * the viewport, while the image itself drifts against the scroll.
 */
export function MaskImage({
  children,
  className,
  delay = 0,
  inset = 9,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Percentage of each edge hidden before the reveal. */
  inset?: number;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className ? `mask-media ${className}` : 'mask-media'}
      initial={reduced ? false : { clipPath: `inset(${inset}% ${inset + 2}% ${inset}% ${inset + 2}%)`, scale: 1.09 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 1.4, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Vertical drift for an image inside a fixed frame. */
export function Parallax({
  children,
  className,
  distance = 7,
}: {
  children: ReactNode;
  className?: string;
  /** Total travel, as a percentage of the image height. */
  distance?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${distance}%`, `${distance}%`]);

  return (
    <motion.div className={className ? `parallax ${className}` : 'parallax'} ref={ref} style={reduced ? undefined : { y }}>
      {children}
    </motion.div>
  );
}
