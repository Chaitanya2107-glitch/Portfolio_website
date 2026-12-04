import { useRef, type HTMLAttributes, type MouseEvent, type ReactNode, type RefObject } from 'react';

interface HudTiltProps extends HTMLAttributes<HTMLElement> {
  as?: 'article' | 'div';
  children: ReactNode;
}

export function HudTilt({ as = 'article', children, className = '', onMouseMove, onMouseLeave, ...rest }: HudTiltProps) {
  const ref = useRef<HTMLElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    onMouseMove?.(e);
    const el = ref.current;
    if (!el) return;

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-y * 3).toFixed(2)}deg) rotateY(${(x * 3).toFixed(2)}deg)`;
  };

  const handleMouseLeave = (e: MouseEvent<HTMLElement>) => {
    onMouseLeave?.(e);
    const el = ref.current;
    if (!el) return;
    el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
  };

  if (as === 'div') {
    return (
      <div
        ref={ref as RefObject<HTMLDivElement>}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`hud-tilt ${className}`}
        {...rest}
      >
        {children}
      </div>
    );
  }

  return (
    <article
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`hud-tilt ${className}`}
      {...rest}
    >
      {children}
    </article>
  );
}
