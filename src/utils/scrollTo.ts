type LenisLike = {
  scrollTo: (target: string | HTMLElement | number, options?: Record<string, unknown>) => void;
};

/** Scroll to an element id, using Lenis when it is running. */
export function scrollToSection(hash: string, offset = -64) {
  const selector = hash.startsWith('#') ? hash : `#${hash}`;
  const element = document.querySelector<HTMLElement>(selector);
  if (!element) return;

  const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
  if (lenis) {
    lenis.scrollTo(element, { offset, duration: 1.4 });
  } else {
    const top = element.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}
