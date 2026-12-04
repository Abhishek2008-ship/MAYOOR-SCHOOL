import { useEffect, useRef } from 'react';
import { useFinePointer, usePrefersReducedMotion } from '../hooks/useSmoothScroll';

/**
 * A two-part cursor: a small gold dot that tracks the pointer precisely and a
 * trailing ring that eases behind it. The ring expands over interactive
 * elements and shows a label when one is provided via `data-cursor-label`.
 */
export function CustomCursor() {
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!fine || reduced) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;

    document.documentElement.classList.add('has-custom-cursor');

    const position = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const eased = { ...position };
    let visible = false;
    let frame = 0;

    const show = () => {
      if (visible) return;
      visible = true;
      dot.style.opacity = '1';
      ring.style.opacity = '1';
    };

    const onMove = (event: PointerEvent) => {
      position.x = event.clientX;
      position.y = event.clientY;
      dot.style.transform = `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%)`;
      show();
    };

    const loop = () => {
      eased.x += (position.x - eased.x) * 0.16;
      eased.y += (position.y - eased.y) * 0.16;
      ring.style.transform = `translate3d(${eased.x}px, ${eased.y}px, 0) translate(-50%, -50%)`;
      frame = requestAnimationFrame(loop);
    };

    const setState = (state: 'idle' | 'link' | 'label', text = '') => {
      ring.dataset.state = state;
      label.textContent = text;
    };

    const onOver = (event: PointerEvent) => {
      const target = (event.target as Element | null)?.closest?.(
        'a, button, [data-cursor], input, textarea, select, [role="button"]',
      ) as HTMLElement | null;

      if (!target) {
        setState('idle');
        return;
      }

      const text = target.dataset.cursorLabel ?? '';
      setState(text ? 'label' : 'link', text);
    };

    const onLeave = () => {
      visible = false;
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerover', onOver, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    frame = requestAnimationFrame(loop);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(frame);
    };
  }, [fine, reduced]);

  if (!fine || reduced) return null;

  return (
    <div className="cursor" aria-hidden="true">
      <div className="cursor__dot" ref={dotRef} />
      <div className="cursor__ring" ref={ringRef} data-state="idle">
        <span className="cursor__label" ref={labelRef} />
      </div>
    </div>
  );
}
