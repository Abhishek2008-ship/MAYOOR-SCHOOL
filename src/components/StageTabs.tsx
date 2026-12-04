import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { stages } from '../data/school';
import { Icon } from './Icon';

const EASE = [0.16, 1, 0.3, 1] as const;

/** The four academic stages, as a tabbed index with an animated panel. */
export function StageTabs({ withLink = true }: { withLink?: boolean }) {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const stage = stages[active];

  return (
    <div className="stages">
      <div className="stages__tabs" role="tablist" aria-label="Academic stages">
        {stages.map((item, index) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`stage-tab-${item.id}`}
            aria-selected={index === active}
            aria-controls={`stage-panel-${item.id}`}
            className={`stages__tab ${index === active ? 'is-active' : ''}`}
            onClick={() => setActive(index)}
          >
            <span className="stages__tab-index">{item.index}</span>
            <span className="stages__tab-name">{item.name}</span>
            <span className="stages__tab-range">{item.range}</span>
            <span className="stages__tab-bar" aria-hidden="true" />
          </button>
        ))}
      </div>

      <div className="stages__stage">
        <AnimatePresence mode="wait">
          <motion.div
            key={stage.id}
            role="tabpanel"
            id={`stage-panel-${stage.id}`}
            aria-labelledby={`stage-tab-${stage.id}`}
            className="stages__panel"
            initial={reduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -14 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <div className="stages__panel-head">
              <span className="stages__panel-index">{stage.index}</span>
              <div>
                <h3 className="h3">{stage.name}</h3>
                <p className="stages__panel-range">{stage.range}</p>
              </div>
            </div>
            <p className="stages__summary">{stage.summary}</p>
            <ul className="stages__points">
              {stage.points.map((point) => (
                <li key={point}>
                  <Icon name="check" size={15} />
                  {point}
                </li>
              ))}
            </ul>
            {withLink ? (
              <Link className="link-underline stages__link" to="/academics">
                The full academic programme
                <Icon name="arrow" size={15} className="btn__arrow" />
              </Link>
            ) : null}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
