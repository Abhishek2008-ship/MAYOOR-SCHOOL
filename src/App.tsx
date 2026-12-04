import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';
import { scrollToTop, useSmoothScroll } from './hooks/useSmoothScroll';
import { scrollToSection } from './utils/scrollTo';
import Academics from './pages/Academics';
import CampusLife from './pages/CampusLife';
import Connect from './pages/Connect';
import Faculty from './pages/Faculty';
import Home from './pages/Home';

/** Scrolls to the top on navigation, or to an anchor when one is present. */
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      let inner = 0;
      const outer = requestAnimationFrame(() => {
        inner = requestAnimationFrame(() => scrollToSection(hash, -70));
      });
      return () => {
        cancelAnimationFrame(outer);
        cancelAnimationFrame(inner);
      };
    }
    scrollToTop();
    return undefined;
  }, [pathname, hash]);

  return null;
}

function NotFound() {
  return (
    <section className="not-found">
      <div className="not-found__inner">
        <span className="not-found__code">404</span>
        <h1 className="h1 not-found__title">This corridor doesn&rsquo;t lead anywhere</h1>
        <p>The page you were looking for may have moved. The school is still where it has always been.</p>
        <Link to="/" className="btn">
          Return to Mayoor
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}

export default function App() {
  useSmoothScroll();
  const location = useLocation();
  const reduced = useReducedMotion();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollProgress />
      <CustomCursor />
      <div className="grain" aria-hidden="true" />
      <Navbar />

      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          id="main"
          className="page"
          key={location.pathname}
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/campus-life" element={<CampusLife />} />
            <Route path="/academics" element={<Academics />} />
            <Route path="/faculty" element={<Faculty />} />
            <Route path="/connect" element={<Connect />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <ScrollManager />
        </motion.main>
      </AnimatePresence>

      <Footer />
    </>
  );
}
