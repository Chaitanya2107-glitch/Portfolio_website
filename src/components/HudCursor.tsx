import { useEffect, useRef, useState } from 'react';

export function HudCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    if (!finePointer || reducedMotion) {
      return;
    }

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let rafId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.left = `${mx}px`;
        dotRef.current.style.top = `${my}px`;
      }
    };

    const renderRing = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.left = `${rx}px`;
        ringRef.current.style.top = `${ry}px`;
      }
      rafId = window.requestAnimationFrame(renderRing);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target || !ringRef.current) return;

      const interactiveEl = target.closest('[data-cursor="interactive"], a, button, input, textarea');
      const cardEl = target.closest('[data-cursor="card"]');

      if (interactiveEl) {
        ringRef.current.classList.remove('is-card');
        ringRef.current.classList.add('is-interactive');
      } else if (cardEl) {
        if (labelRef.current) {
          labelRef.current.textContent = cardEl.getAttribute('data-cursor-text') || 'OPEN';
        }
        ringRef.current.classList.remove('is-interactive');
        ringRef.current.classList.add('is-card');
      } else {
        ringRef.current.classList.remove('is-interactive', 'is-card');
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseover', handleMouseOver, { passive: true });
    rafId = window.requestAnimationFrame(renderRing);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) {
    return null;
  }

  return (
    <>
      <div id="hud-cursor-dot" ref={dotRef} aria-hidden="true" />
      <div id="hud-cursor-ring" ref={ringRef} aria-hidden="true">
        <span id="hud-cursor-label" ref={labelRef}>
          OPEN
        </span>
      </div>
    </>
  );
}
