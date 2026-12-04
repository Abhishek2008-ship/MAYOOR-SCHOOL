import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { school } from '../data/school';
import { Brand } from './Brand';
import { Icon } from './Icon';

const EASE = [0.16, 1, 0.3, 1] as const;

const links = [
  { label: 'Home', to: '/' },
  {
    label: 'Campus Life',
    to: '/campus-life',
    children: [
      { label: 'Facilities', to: '/campus-life#facilities' },
      { label: 'Sport & Grounds', to: '/campus-life#sport' },
      { label: 'Houses', to: '/campus-life#houses' },
      { label: 'Gallery', to: '/campus-life#gallery' },
    ],
  },
  { label: 'Academics', to: '/academics' },
  { label: 'Faculty', to: '/faculty' },
  { label: 'Connect', to: '/connect' },
];

function setPageLock(locked: boolean) {
  document.body.classList.toggle('is-locked', locked);
  const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
  if (!lenis) return;
  if (locked) lenis.stop();
  else lenis.start();
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    setPageLock(open);
    return () => setPageLock(false);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
        <div className="nav__inner">
          <Brand />

          <nav className="nav__links" aria-label="Primary">
            {links.map((link) =>
              link.children ? (
                <div className="nav__item nav__item--drop" key={link.to}>
                  <NavLink
                    to={link.to}
                    className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}
                  >
                    {link.label}
                    <span className="nav__caret" aria-hidden="true" />
                  </NavLink>
                  <div className="nav__drop">
                    <ul>
                      {link.children.map((child) => (
                        <li key={child.to}>
                          <Link to={child.to}>{child.label}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}
                >
                  {link.label}
                </NavLink>
              ),
            )}
          </nav>

          <div className="nav__actions">
            <a
              className="nav__portal"
              href={school.admissionsPortal}
              target="_blank"
              rel="noreferrer noopener"
            >
              Admissions
              <Icon name="arrowUpRight" size={14} />
            </a>
            <button
              type="button"
              className="nav__toggle"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              <span className={`nav__toggle-bars ${open ? 'is-open' : ''}`}>
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="mobile-menu"
            id="mobile-menu"
            initial={reduced ? { opacity: 1 } : { clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={reduced ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="mobile-menu__inner">
              <nav aria-label="Mobile">
                <ul>
                  {links.map((link, index) => (
                    <motion.li
                      key={link.to}
                      initial={reduced ? false : { y: 26, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.7, delay: 0.12 + index * 0.06, ease: EASE }}
                    >
                      <Link to={link.to} className="mobile-menu__link">
                        <span className="mobile-menu__index">0{index + 1}</span>
                        {link.label}
                      </Link>
                      {link.children ? (
                        <ul className="mobile-menu__sub">
                          {link.children.map((child) => (
                            <li key={child.to}>
                              <Link to={child.to}>{child.label}</Link>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="mobile-menu__foot">
                <a className="btn btn--solid" href={school.admissionsPortal} target="_blank" rel="noreferrer noopener">
                  Begin Admissions
                  <Icon name="arrow" size={16} className="btn__arrow" />
                </a>
                <div className="mobile-menu__meta">
                  <a href={school.contact.emailHref}>{school.contact.email}</a>
                  <a href={school.contact.landlineHref}>{school.contact.landline}</a>
                  <p>{school.address.full}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
