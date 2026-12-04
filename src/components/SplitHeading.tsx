import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

const EASE = [0.16, 1, 0.3, 1] as const;

type SplitHeadingProps = {
  /** Text split into lines. Words wrap naturally inside each line. */
  lines: Array<string | ReactNode>;
  className?: string;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  animateOnMount?: boolean;
  accentWord?: string;
};

/**
 * Masked word-by-word heading reveal. Each word rises out of its own
 * clipping box, staggered a few frames apart.
 */
export function SplitHeading({
  lines,
  className = 'h2',
  delay = 0,
  as = 'h2',
  animateOnMount = false,
  accentWord,
}: SplitHeadingProps) {
  const reduced = useReducedMotion();
  const Tag = motion[as] as typeof motion.h2;
  let wordIndex = 0;

  const animation = animateOnMount
    ? { animate: 'visible' as const }
    : { whileInView: 'visible' as const, viewport: { once: true, margin: '-12% 0px' } };

  return (
    <Tag
      className={`split-heading ${className}`}
      initial={reduced ? false : 'hidden'}
      {...animation}
      transition={{ staggerChildren: 0.055, delayChildren: delay }}
    >
      {lines.map((line, lineIdx) => (
        <span className="split-heading__line" key={lineIdx}>
          {typeof line === 'string'
            ? line.split(' ').map((word) => {
                const isAccent = accentWord && word.replace(/[^\w]/g, '') === accentWord;
                const index = wordIndex++;
                return (
                  <span className="split-heading__word" key={`${word}-${index}`}>
                    <motion.span
                      className={isAccent ? 'split-heading__inner is-accent' : 'split-heading__inner'}
                      variants={{
                        hidden: { y: '110%', opacity: reduced ? 1 : 0.001 },
                        visible: {
                          y: '0%',
                          opacity: 1,
                          transition: { duration: 1.05, ease: EASE },
                        },
                      }}
                    >
                      {word}
                    </motion.span>
                    {'\u00A0'}
                  </span>
                );
              })
            : line}
        </span>
      ))}
    </Tag>
  );
}
