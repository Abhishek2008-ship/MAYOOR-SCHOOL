import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';

/**
 * The Aravalli ridge line that frames Ajmer, drawn as three flat layers.
 * It sits at the foot of dark sections as a section transition.
 */
export function MountainRidge({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const back = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);
  const mid = useTransform(scrollYProgress, [0, 1], ['6%', '-6%']);

  return (
    <div className={`ridge ${className ?? ''}`} ref={ref} aria-hidden="true">
      <motion.svg
        viewBox="0 0 1440 260"
        preserveAspectRatio="none"
        className="ridge__layer ridge__layer--back"
        style={reduced ? undefined : { y: back }}
      >
        <path
          d="M0 196Q110 156 220 184T440 172T660 150T880 182T1100 160T1320 184T1440 170V260H0Z"
          fill="currentColor"
          opacity="0.34"
        />
      </motion.svg>
      <motion.svg
        viewBox="0 0 1440 260"
        preserveAspectRatio="none"
        className="ridge__layer ridge__layer--mid"
        style={reduced ? undefined : { y: mid }}
      >
        <path
          d="M0 220Q120 188 240 212T480 196T720 172T960 204T1200 184T1440 208V260H0Z"
          fill="currentColor"
          opacity="0.6"
        />
      </motion.svg>
      <svg viewBox="0 0 1440 260" preserveAspectRatio="none" className="ridge__layer ridge__layer--front">
        <path
          d="M0 240Q130 222 260 236T520 226T780 240T1040 222T1300 238T1440 232V260H0Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}

/** A hairline arch, the recurring architectural motif of the site. */
export function Arch({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 260" fill="none" className={className} aria-hidden="true">
      <path
        d="M10 260V96C10 48 50 10 100 10s90 38 90 86v164"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M26 260V98c0-38 33-68 74-68s74 30 74 68v162"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.55"
      />
      <path d="M42 260V100c0-28 26-50 58-50s58 22 58 50v160" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      <path d="M100 24v236M42 130h116" stroke="currentColor" strokeWidth="1" opacity="0.18" />
    </svg>
  );
}

/** The school's founding year, set in a ring with radiating ticks. */
export function YearSeal({ className, year = '1980' }: { className?: string; year?: string }) {
  return (
    <svg viewBox="0 0 160 160" className={className} fill="none" aria-hidden="true">
      <circle cx="80" cy="80" r="66" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      <circle cx="80" cy="80" r="56" stroke="currentColor" strokeWidth="1" strokeDasharray="1 5" opacity="0.7" />
      {Array.from({ length: 24 }).map((_, index) => {
        const angle = (index / 24) * Math.PI * 2;
        const inner = 59;
        const outer = index % 6 === 0 ? 66 : 62.5;
        return (
          <line
            key={index}
            x1={80 + Math.cos(angle) * inner}
            y1={80 + Math.sin(angle) * inner}
            x2={80 + Math.cos(angle) * outer}
            y2={80 + Math.sin(angle) * outer}
            stroke="currentColor"
            strokeWidth="1"
            opacity={index % 6 === 0 ? 0.8 : 0.35}
          />
        );
      })}
      <text
        x="80"
        y="80"
        textAnchor="middle"
        dominantBaseline="central"
        fill="currentColor"
        style={{ fontFamily: 'Fraunces, serif', fontSize: 30, letterSpacing: 1 }}
      >
        {year}
      </text>
      <text
        x="80"
        y="103"
        textAnchor="middle"
        fill="currentColor"
        style={{ fontFamily: 'Manrope, sans-serif', fontSize: 7, letterSpacing: 3.4 }}
        opacity="0.75"
      >
        FOUNDED
      </text>
    </svg>
  );
}

/** A repeating gold line-grid, used as a quiet background texture. */
export function GridLines({ className }: { className?: string }) {
  return (
    <svg className={className} aria-hidden="true" width="100%" height="100%">
      <defs>
        <pattern id="mayoor-grid" width="88" height="88" patternUnits="userSpaceOnUse">
          <path d="M88 0H0v88" fill="none" stroke="currentColor" strokeWidth="0.7" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#mayoor-grid)" />
    </svg>
  );
}
