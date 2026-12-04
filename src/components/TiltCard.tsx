import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { useRef, type ReactNode } from 'react';

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  /** Maximum rotation in degrees. Keep it small — this is architecture, not a toy. */
  max?: number;
};

/**
 * Subtle perspective tilt with a moving light sheen. Pointer is sampled on the
 * element only, and the effect is skipped entirely for touch and reduced motion.
 */
export function TiltCard({ children, className, max = 6 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const springConfig = { stiffness: 150, damping: 20, mass: 0.5 };
  const rotateX = useSpring(useTransform(y, [0, 1], [max, -max]), springConfig);
  const rotateY = useSpring(useTransform(x, [0, 1], [-max, max]), springConfig);

  const sheenX = useTransform(x, [0, 1], [18, 82]);
  const sheenY = useTransform(y, [0, 1], [12, 88]);
  const sheen = useTransform(
    [sheenX, sheenY],
    ([sx, sy]: number[]) =>
      `radial-gradient(circle at ${sx}% ${sy}%, rgba(245,241,232,0.16), transparent 55%)`,
  );

  const onMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType !== 'mouse') return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((event.clientX - rect.left) / rect.width);
    y.set((event.clientY - rect.top) / rect.height);
  };

  const reset = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
    >
      {children}
      <motion.span className="tilt-sheen" aria-hidden="true" style={{ background: sheen }} />
    </motion.div>
  );
}
