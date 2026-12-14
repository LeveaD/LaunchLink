import { useEffect, useRef, useState } from 'react';
import { Caustics } from './caustics';
import './caustics.css';

export interface WebGLHeroHeadingProps {
  lines: string[];
  className?: string;
  lineClassName?: string;
  style?: React.CSSProperties;
  replayTrigger?: number;
  autoPlay?: boolean;
}

function getPrefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function canSupportWebGL2(): boolean {
  if (typeof window === 'undefined') return false;
  if (typeof WebGL2RenderingContext === 'undefined') return false;
  if (typeof ResizeObserver === 'undefined') return false;
  if (typeof IntersectionObserver === 'undefined') return false;
  return true;
}

export function WebGLHeroHeading({
  lines,
  className = '',
  lineClassName = '',
  style,
  replayTrigger = 0,
  autoPlay = true,
}: WebGLHeroHeadingProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const effectRef = useRef<Caustics | null>(null);
  const [webglPending, setWebglPending] = useState<boolean>(
    () => canSupportWebGL2() && !getPrefersReducedMotion(),
  );

  const linesKey = lines.join('\n');
  const fullText = lines.join(' ');

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const reducedMotion = getPrefersReducedMotion();
    if (reducedMotion || !canSupportWebGL2()) {
      setWebglPending(false);
      return;
    }

    setWebglPending(true);

    let cancelled = false;
    let resizeObserver: ResizeObserver | null = null;
    let intersectionObserver: IntersectionObserver | null = null;
    let effect: Caustics | null = null;
    let lastWidth = -1;
    let lastHeight = -1;

    const fontsReady = document.fonts?.ready ?? Promise.resolve();

    fontsReady.then(() => {
      if (cancelled) return;

      effect = new Caustics(el, {
        onFallback: () => {
          if (!cancelled) setWebglPending(false);
        },
      });
      effectRef.current = effect;
      setWebglPending(false);

      const initialRect = el.getBoundingClientRect();
      lastWidth = initialRect.width;
      lastHeight = initialRect.height;

      resizeObserver = new ResizeObserver((entries) => {
        if (cancelled || !effect) return;
        const entry = entries[0];
        const nextWidth = entry ? entry.contentRect.width : el.getBoundingClientRect().width;
        const nextHeight = entry ? entry.contentRect.height : el.getBoundingClientRect().height;
        if (Math.abs(nextWidth - lastWidth) < 0.5 && Math.abs(nextHeight - lastHeight) < 0.5) {
          return;
        }
        lastWidth = nextWidth;
        lastHeight = nextHeight;
        effect.refresh();
      });
      resizeObserver.observe(el);

      intersectionObserver = new IntersectionObserver(
        (entries) => {
          if (cancelled || !effect) return;
          const isVisible = entries.some((entry) => entry.isIntersecting);
          effect.setOffscreen(!isVisible);
        },
        { threshold: 0 },
      );
      intersectionObserver.observe(el);

      if (autoPlay) {
        effect.play();
      } else {
        effect.show();
      }
    });

    return () => {
      cancelled = true;
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      effect?.destroy();
      effectRef.current = null;
      delete el.dataset.effect;
    };
  }, [linesKey, autoPlay]);

  useEffect(() => {
    if (replayTrigger > 0 && effectRef.current) {
      effectRef.current.play();
    }
  }, [replayTrigger]);

  return (
    <div className="relative">
      <h1 className="sr-only">{fullText}</h1>
      <div
        ref={containerRef}
        aria-hidden="true"
        data-effect="caustics"
        data-webgl-pending={webglPending ? 'true' : undefined}
        className={className}
        style={style}
      >
        {lines.map((line, idx) => (
          <p key={`${idx}-${line}`} data-line className={`m-0 ${lineClassName}`}>
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}
