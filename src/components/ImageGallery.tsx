import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { gallery as defaultItems, type GalleryItem } from '../data/school';
import { Icon } from './Icon';

const EASE = [0.16, 1, 0.3, 1] as const;

type ImageGalleryProps = {
  items?: GalleryItem[];
  /** Compact galleries hide the filter row. */
  filters?: boolean;
  className?: string;
};

/** Filterable image grid with a full-screen, keyboard-navigable lightbox. */
export function ImageGallery({ items = defaultItems, filters = true, className }: ImageGalleryProps) {
  const reduced = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState('All');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(items.map((item) => item.category)))],
    [items],
  );

  const visible = useMemo(
    () => (activeFilter === 'All' ? items : items.filter((item) => item.category === activeFilter)),
    [items, activeFilter],
  );

  const active = openIndex === null ? null : visible[openIndex];

  const step = useCallback(
    (direction: number) => {
      setOpenIndex((current) => {
        if (current === null) return current;
        const next = (current + direction + visible.length) % visible.length;
        return next;
      });
    },
    [visible.length],
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenIndex(null);
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.classList.add('is-locked');
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.classList.remove('is-locked');
    };
  }, [openIndex, step]);

  return (
    <div className={`gallery ${className ?? ''}`}>
      {filters ? (
        <div className="gallery__filters" role="group" aria-label="Filter images">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`gallery__filter ${activeFilter === category ? 'is-active' : ''}`}
              onClick={() => {
                setActiveFilter(category);
                setOpenIndex(null);
              }}
              aria-pressed={activeFilter === category}
            >
              {category}
              <span className="gallery__filter-count">
                {category === 'All'
                  ? items.length
                  : items.filter((item) => item.category === category).length}
              </span>
            </button>
          ))}
        </div>
      ) : null}

      <div className="gallery__grid">
        {visible.map((item, index) => (
          <motion.button
            type="button"
            key={item.id}
            className="gallery__item"
            onClick={() => setOpenIndex(index)}
            data-cursor-label="View"
            initial={reduced ? false : { opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-8% 0px' }}
            transition={{ duration: 0.85, delay: (index % 3) * 0.08, ease: EASE }}
            aria-label={`Open image: ${item.title}`}
          >
            <span className="gallery__frame">
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: item.position ?? 'center' }}
              />
              <span className="gallery__frame-veil" />
            </span>
            <span className="gallery__caption">
              <span className="gallery__caption-title">{item.title}</span>
              <span className="gallery__caption-cat">{item.category}</span>
            </span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active ? (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`Image viewer — ${active.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            onClick={() => setOpenIndex(null)}
          >
            <div className="lightbox__bar">
              <span className="lightbox__count">
                {String((openIndex ?? 0) + 1).padStart(2, '0')}
                <span> / {String(visible.length).padStart(2, '0')}</span>
              </span>
              <span className="lightbox__category">{active.category}</span>
              <button
                type="button"
                className="lightbox__close"
                onClick={() => setOpenIndex(null)}
                aria-label="Close image viewer"
              >
                <Icon name="close" size={22} />
              </button>
            </div>

            <motion.figure
              className="lightbox__figure"
              initial={reduced ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              onClick={(event) => event.stopPropagation()}
            >
              <img key={active.id} src={active.src} alt={active.alt} />
              <figcaption>
                <h3 className="lightbox__title">{active.title}</h3>
                <p>{active.caption}</p>
              </figcaption>
            </motion.figure>

            <div className="lightbox__nav" onClick={(event) => event.stopPropagation()}>
              <button type="button" onClick={() => step(-1)} aria-label="Previous image">
                <Icon name="chevronLeft" size={20} />
                <span>Previous</span>
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next image">
                <span>Next</span>
                <Icon name="chevronRight" size={20} />
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
