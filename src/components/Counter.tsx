import { useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const NUMERIC = /[0-9]/;

/**
 * A published figure that counts up once when it is scrolled into view.
 * Non-numeric characters (commas, units, prefixes) are left exactly as given,
 * so the final number is always the school's own figure.
 */
export function Counter({
  value,
  duration = 1500,
  className,
}: {
  value: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-12% 0px' });
  const reduced = useReducedMotion();
  const numeric = Number(value.replace(/[^0-9]/g, ''));
  const canCount = NUMERIC.test(value) && !Number.isNaN(numeric);
  const [display, setDisplay] = useState(canCount ? value.replace(/[0-9]/g, '0') : value);

  useEffect(() => {
    if (!inView || !canCount) return;
    /* If the tab is not visible when the figure is reached, show the figure. */
    if (reduced || document.visibilityState === 'hidden') {
      setDisplay(value);
      return;
    }

    let frame = 0;
    const start = performance.now();
    const tail = value.replace(/[0-9,]/g, '');
    const format = (n: number) => `${n.toLocaleString('en-US')}${tail}`;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(format(Math.round(numeric * eased)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    /* Timer fallback: the final figure is shown even if frames are dropped. */
    const guard = window.setTimeout(() => setDisplay(value), duration + 600);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(guard);
    };
  }, [inView, reduced, canCount, numeric, value, duration]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
