import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import { SplitHeading } from './SplitHeading';
import { Arch } from './Ornaments';

type PageHeaderProps = {
  index: string;
  eyebrow: string;
  lines: string[];
  lede: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  meta?: ReactNode;
};

/** The opening band shared by every interior page. */
export function PageHeader({
  index,
  eyebrow,
  lines,
  lede,
  image,
  imageAlt,
  imagePosition = 'center',
  meta,
}: PageHeaderProps) {
  const reduced = useReducedMotion();

  return (
    <section className="page-head">
      <div className="page-head__media" aria-hidden="true">
        <motion.img
          src={image}
          alt=""
          style={{ objectPosition: imagePosition }}
          initial={reduced ? false : { scale: 1.14, opacity: 0 }}
          animate={{ scale: 1.02, opacity: 1 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        />
        <div className="page-head__veil" />
      </div>

      <Arch className="page-head__arch" />

      <div className="shell page-head__inner">
        <p className="eyebrow">
          <span className="eyebrow__index">{index}</span>
          {eyebrow}
        </p>
        <SplitHeading as="h1" className="h1 page-head__title" lines={lines} animateOnMount delay={0.15} />
        <motion.p
          className="page-head__lede"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          {lede}
        </motion.p>
        {meta ? <div className="page-head__meta">{meta}</div> : null}
      </div>

      <span className="sr-only">{imageAlt}</span>
    </section>
  );
}
