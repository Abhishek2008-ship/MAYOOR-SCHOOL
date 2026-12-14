import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  useFinePointer,
  usePointerDrift,
  usePrefersReducedMotion,
} from '../hooks/useSmoothScroll';
import { scrollToSection } from '../utils/scrollTo';
import { Icon } from './Icon';
import { SplitHeading } from './SplitHeading';
import { ParticleField } from './ThreeElements/ParticleField';

const EASE = [0.16, 1, 0.3, 1] as const;

/** The school's own aerial photograph — kept exactly as supplied. */
const HERO_IMAGE = '/images/mayoor/hero/mayoor-campus-main.webp';

export function Hero() {
  const reduced = useReducedMotion();
  const prefersReduced = usePrefersReducedMotion();
  const fine = useFinePointer();
  const ref = usePointerDrift<HTMLElement>(fine && !prefersReduced);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.14]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.62], [1, 0]);
  const veilOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.55]);

  return (
    <section className="hero" ref={ref} aria-label="Mayoor School, Ajmer">
      <motion.div
        className="hero__media"
        style={reduced ? undefined : { y: mediaY, scale: mediaScale }}
      >
        <img
          src={HERO_IMAGE}
          alt="Mayoor School, Ajmer: the stone academic buildings and red-roofed hall beside the green field, with Madar Hill behind"
          decoding="async"
        />
      </motion.div>

      <motion.div className="hero__veil" style={reduced ? undefined : { opacity: veilOpacity }} />
      <div className="hero__vignette" />
      <div className="hero__corner" aria-hidden="true" />
      <ParticleField className="hero__particles" />
      <div className="hero__frame" aria-hidden="true" />

      <div className="hero__glow" aria-hidden="true" />

      <motion.div
        className="shell hero__inner"
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <motion.div
          className="hero__eyebrow"
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: EASE }}
        >
          <span className="hero__rule" />
          <span>Ajmer, Rajasthan</span>
          <span className="hero__dot" aria-hidden="true" />
          <span>Founded 1980</span>
        </motion.div>

        <SplitHeading
          as="h1"
          className="display hero__title"
          lines={['Where Excellence', 'Meets Legacy']}
          accentWord="Legacy"
          animateOnMount
          delay={0.34}
        />

        <motion.p
          className="hero__lede"
          initial={reduced ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.85, ease: EASE }}
        >
          A co-educational day school in Ajmer, from Nursery to Class XII, founded in 1980.
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.02, ease: EASE }}
        >
          <Link
            to="/campus-life"
            className="btn btn--solid"
          >
            Explore Our School
            <Icon name="arrow" size={16} className="btn__arrow" />
          </Link>
          <button
            type="button"
            className="btn hero__secondary"
            onClick={() => scrollToSection('#admissions')}
          >
            Admissions
            <Icon name="arrow" size={16} className="btn__arrow" />
          </button>
        </motion.div>
      </motion.div>

      <div className="shell hero__foot">
        <button
          type="button"
          className="hero__scroll"
          onClick={() => scrollToSection('#introduction')}
          aria-label="Scroll to the introduction"
        >
          <span className="hero__scroll-line">
            <motion.span
              className="hero__scroll-dot"
              animate={reduced ? undefined : { y: ['-100%', '260%'] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: [0.65, 0, 0.35, 1] }}
            />
          </span>
          <span className="label">Scroll to discover</span>
        </button>

        <div className="hero__credentials">
          <span>CBSE 1730037</span>
          <span aria-hidden="true">/</span>
          <span>Cambridge IN920</span>
          <span aria-hidden="true">/</span>
          <span>Nursery – XII</span>
        </div>
      </div>

      <span className="hero__rail" aria-hidden="true">
        Mayo College General Council
      </span>
    </section>
  );
}
