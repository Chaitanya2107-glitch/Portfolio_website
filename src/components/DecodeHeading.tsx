import { useEffect, useRef, useState } from 'react';

interface DecodeHeadingProps {
  as?: 'h1' | 'h2';
  text: string;
  isVisible: boolean;
  prefix?: string;
  statusTag?: string;
  className?: string;
}

const GLYPHS = '@#$%&01ABCDEFGHIJKLMNOPQRSTUVWXYZ/_';

export function DecodeHeading({
  as = 'h2',
  text,
  isVisible,
  prefix,
  statusTag = '[ OK ]',
  className = '',
}: DecodeHeadingProps) {
  const [displayText, setDisplayText] = useState(text);
  const [isGlitching, setIsGlitching] = useState(false);
  const hasDecodedRef = useRef(false);

  // Decrypt letter-by-letter on section entry
  useEffect(() => {
    if (!isVisible || hasDecodedRef.current) return;
    hasDecodedRef.current = true;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setDisplayText(text);
      return;
    }

    let frame = 0;
    const timer = window.setInterval(() => {
      setDisplayText(
        text
          .split('')
          .map((ch, idx) => (ch === ' ' || idx < frame ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join('')
      );
      frame += 1;
      if (frame > text.length) {
        setDisplayText(text);
        window.clearInterval(timer);
        // Brief celebratory split-glitch snap once decrypted
        setIsGlitching(true);
        window.setTimeout(() => setIsGlitching(false), 260);
      }
    }, 26);

    return () => window.clearInterval(timer);
  }, [isVisible, text]);

  // Short, intermittent micro-glitch pulse so text stays crisp & readable
  useEffect(() => {
    if (!isVisible) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const interval = window.setInterval(() => {
      setIsGlitching(true);
      window.setTimeout(() => setIsGlitching(false), 240);
    }, 6800 + Math.floor(Math.random() * 2400));

    return () => window.clearInterval(interval);
  }, [isVisible]);

  const Tag = as;

  return (
    <div className="glitch-trigger flex flex-col gap-1">
      {prefix && (
        <div className="flex flex-wrap items-center gap-gutter-sm font-label text-label-sm md:text-label-md">
          <span className="text-on-surface-variant">{prefix}</span>
          <span className="text-primary">{statusTag}</span>
        </div>
      )}
      <Tag className={`font-label uppercase tracking-tight ${className}`}>
        <span className={`glitch-headline ${isGlitching ? 'is-glitching' : ''}`}>
          <span className="relative z-10">{displayText}</span>
          <span className="glitch-layer-lime" aria-hidden="true">
            {displayText}
          </span>
          <span className="glitch-layer-ember" aria-hidden="true">
            {displayText}
          </span>
        </span>
        <span className="cursor-blink" aria-hidden="true" />
      </Tag>
    </div>
  );
}
