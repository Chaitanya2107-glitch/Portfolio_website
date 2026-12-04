import { useEffect, useRef } from 'react';

interface CodeDrop {
  x: number;
  y: number;
  speed: number;
  length: number;
  charIndex: number;
  alpha: number;
}

interface SpeedRay {
  angle: number;
  innerR: number;
  outerR: number;
  width: number;
  color: string;
}

const CODE_GLYPHS = '01ABCDEF#$%&><=/+*{}[]';

export function InteractiveBackdropCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let mx = width * 0.65;
    let my = height * 0.35;
    let smoothMx = mx;
    let smoothMy = my;
    let speedIntensity = 0.35;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    // Initialize low-opacity lime code rain columns
    const columnSpacing = 34;
    const colCount = Math.max(18, Math.floor(width / columnSpacing));
    const drops: CodeDrop[] = Array.from({ length: colCount }, (_, idx) => ({
      x: idx * columnSpacing + (idx % 2) * 10,
      y: Math.random() * height,
      speed: 0.9 + Math.random() * 1.6,
      length: 5 + Math.floor(Math.random() * 7),
      charIndex: Math.floor(Math.random() * CODE_GLYPHS.length),
      alpha: 0.06 + Math.random() * 0.08,
    }));

    // Initialize radial manga ink speed lines centered around cursor
    const rayCount = 44;
    const rays: SpeedRay[] = Array.from({ length: rayCount }, (_, i) => {
      const angle = (i / rayCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.06;
      const useAccent = i % 7 === 0 ? 'rgba(198, 255, 61, 0.14)' : i % 11 === 0 ? 'rgba(255, 90, 31, 0.13)' : 'rgba(237, 235, 228, 0.08)';
      return {
        angle,
        innerR: 130 + Math.random() * 160,
        outerR: Math.max(width, height) * (0.75 + Math.random() * 0.45),
        width: 0.8 + Math.random() * 1.4,
        color: useAccent,
      };
    });

    if (reducedMotion) {
      // Render one subtle static frame for reduced-motion users
      ctx.clearRect(0, 0, width, height);
      ctx.font = '12px "Space Mono", monospace';
      drops.forEach((d) => {
        ctx.fillStyle = `rgba(198, 255, 61, ${d.alpha})`;
        for (let k = 0; k < d.length; k++) {
          const glyph = CODE_GLYPHS[(d.charIndex + k) % CODE_GLYPHS.length];
          ctx.fillText(glyph, d.x, (d.y + k * 16) % height);
        }
      });
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      speedIntensity = Math.min(1, speedIntensity + 0.25);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let frameTick = 0;
    let rafId = 0;

    const render = () => {
      frameTick += 1;
      smoothMx += (mx - smoothMx) * 0.1;
      smoothMy += (my - smoothMy) * 0.1;
      speedIntensity = Math.max(0.28, speedIntensity * 0.96);

      ctx.clearRect(0, 0, width, height);

      // 1. Manga ink speed lines radiating from cursor position
      ctx.save();
      for (let i = 0; i < rays.length; i++) {
        const ray = rays[i];
        const jitter = Math.sin(frameTick * 0.04 + i) * 0.008;
        const a = ray.angle + jitter;
        const cos = Math.cos(a);
        const sin = Math.sin(a);
        const startR = ray.innerR + Math.sin(frameTick * 0.06 + i * 2) * 18;
        ctx.strokeStyle = ray.color;
        ctx.globalAlpha = speedIntensity;
        ctx.lineWidth = ray.width;
        ctx.beginPath();
        ctx.moveTo(smoothMx + cos * startR, smoothMy + sin * startR);
        ctx.lineTo(smoothMx + cos * ray.outerR, smoothMy + sin * ray.outerR);
        ctx.stroke();
      }
      ctx.restore();

      // 2. Falling lime code rain that bends toward the cursor
      ctx.font = '11px "Space Mono", monospace';
      for (let i = 0; i < drops.length; i++) {
        const d = drops[i];
        d.y += d.speed;
        if (d.y - d.length * 16 > height) {
          d.y = -20;
          d.x = ((i * columnSpacing + Math.random() * 14) % width);
        }

        const dx = smoothMx - d.x;
        const dy = smoothMy - d.y;
        const dist = Math.hypot(dx, dy);
        // Subtle gravitational bend toward cursor within 360px radius
        const pullFactor = dist < 360 ? (1 - dist / 360) * 18 : 0;
        const bendX = dist > 1 ? (dx / dist) * pullFactor : 0;

        for (let k = 0; k < d.length; k++) {
          const gy = d.y - k * 15;
          if (gy < -16 || gy > height + 16) continue;
          const tailFade = 1 - k / d.length;
          const stepBend = bendX * (1 - k / (d.length + 1));
          const glyph = CODE_GLYPHS[(d.charIndex + k + Math.floor(frameTick / 14)) % CODE_GLYPHS.length];
          ctx.fillStyle = k === 0 ? `rgba(198, 255, 61, ${d.alpha * 1.45})` : `rgba(198, 255, 61, ${d.alpha * tailFade})`;
          ctx.fillText(glyph, d.x + stepBend, gy);
        }

        // Draw subtle bending streak tail toward cursor when near
        if (pullFactor > 5) {
          ctx.strokeStyle = 'rgba(198, 255, 61, 0.08)';
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(d.x + bendX, d.y);
          ctx.lineTo(d.x + bendX * 1.8, d.y + 18);
          ctx.stroke();
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
}
