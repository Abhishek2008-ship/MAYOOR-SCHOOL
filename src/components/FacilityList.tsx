import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { facilities } from '../data/school';
import { Icon } from './Icon';

const EASE = [0.16, 1, 0.3, 1] as const;

type Facility = (typeof facilities)[number];

/** An expanding index of campus facilities — one row open at a time. */
export function FacilityList({ items = facilities }: { items?: readonly Facility[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const reduced = useReducedMotion();

  return (
    <ul className="facility-list">
      {items.map((facility, index) => {
        const isOpen = open === index;
        return (
          <li key={facility.name} className={`facility ${isOpen ? 'is-open' : ''}`}>
            <button
              type="button"
              className="facility__row"
              onClick={() => setOpen(isOpen ? null : index)}
              aria-expanded={isOpen}
              aria-controls={`facility-panel-${index}`}
            >
              <span className="facility__index">{facility.index}</span>
              <Icon name={facility.icon as 'flask'} size={22} className="facility__icon" />
              <span className="facility__name">{facility.name}</span>
              <span className="facility__toggle">
                <Icon name="plus" size={16} />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={`facility-panel-${index}`}
                  className="facility__panel"
                  initial={reduced ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.55, ease: EASE }}
                >
                  <div className="facility__panel-inner">
                    <p>{facility.body}</p>
                    <span className="facility__meta">{facility.meta}</span>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
