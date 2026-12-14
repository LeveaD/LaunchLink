import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Card } from '../ui/Card';
import { StatusBadge } from '../ui/StatusBadge';
import { Button } from '../ui/Button';
import { ProductStatus, ThemePolarity } from '../../types';
import { createGlassGrid, GlassCardEntry, GlassGridController } from './glassGrid';

export interface ShowcaseCardItem {
  id: string;
  index: string;
  category: string;
  name: string;
  status: ProductStatus;
  summary: string;
  availabilityNote?: string;
  ctaLabel?: string;
  ctaTo?: string;
}

export interface WebGLRevealCardGridProps {
  theme?: ThemePolarity;
  items: ShowcaseCardItem[];
  columnsClassName?: string;
}

function getPrefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function canSupportWebGL2(): boolean {
  if (typeof window === 'undefined') return false;
  if (typeof WebGL2RenderingContext === 'undefined') return false;
  if (typeof ResizeObserver === 'undefined') return false;
  if (typeof IntersectionObserver === 'undefined') return false;
  return true;
}

function getSurfaceSRGB(theme: ThemePolarity): [number, number, number] {
  // Raw sRGB floats synced to Swiss Carbon Obsidian (#111110) and Warm Paper (#F4F3EF)
  return theme === 'dark' ? [17 / 255, 17 / 255, 16 / 255] : [244 / 255, 243 / 255, 239 / 255];
}

export function WebGLRevealCardGrid({
  theme = 'dark',
  items,
  columnsClassName = 'grid-cols-1 gap-6 md:grid-cols-2',
}: WebGLRevealCardGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const restingRefs = useRef<Array<HTMLDivElement | null>>([]);
  const revealedRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [settledMap, setSettledMap] = useState<Record<number, boolean>>({});
  const [fallbackActive, setFallbackActive] = useState<boolean>(
    () => getPrefersReducedMotion() || !canSupportWebGL2(),
  );

  const itemsKey = items.map((item) => `${item.id}:${item.status}:${item.name}`).join('|');

  useEffect(() => {
    const gridEl = gridRef.current;
    if (!gridEl) return;

    if (getPrefersReducedMotion() || !canSupportWebGL2()) {
      setFallbackActive(true);
      return;
    }

    setFallbackActive(false);
    setSettledMap({});

    let cancelled = false;
    let controller: GlassGridController | null = null;

    const waitFonts = document.fonts?.ready ?? Promise.resolve();

    waitFonts.then(() => {
      if (cancelled) return;

      const entries: GlassCardEntry[] = [];
      for (let i = 0; i < items.length; i++) {
        const cardEl = cardRefs.current[i];
        const restingEl = restingRefs.current[i];
        const revealedEl = revealedRefs.current[i];
        if (!cardEl || !restingEl || !revealedEl) continue;

        entries.push({
          cardEl,
          restingEl,
          revealedEl,
          onSettledChange: (settled) => {
            if (cancelled) return;
            setSettledMap((prev) => (prev[i] === settled ? prev : { ...prev, [i]: settled }));
          },
        });
      }

      controller = createGlassGrid(gridEl, entries, getSurfaceSRGB(theme), () => {
        if (!cancelled) setFallbackActive(true);
      });
    });

    return () => {
      cancelled = true;
      controller?.destroy();
      controller = null;
    };
  }, [theme, items.length, itemsKey]);

  // Fallback for reduced motion / WebGL unavailable / Vitest jsdom
  if (fallbackActive) {
    return (
      <div className={`grid ${columnsClassName}`}>
        {items.map((item) => (
          <Card key={item.id} theme={theme} className="flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h3 className="font-display text-2xl font-semibold">{item.name}</h3>
                <StatusBadge status={item.status} />
              </div>
              <p
                className={`mt-4 text-sm ${
                  theme === 'dark' ? 'text-[#9A9891]' : 'text-[#575652]'
                }`}
              >
                {item.summary}
              </p>
              {item.availabilityNote && (
                <p
                  className={`mt-3 font-mono text-xs ${
                    theme === 'dark' ? 'text-[#5E5D58]' : 'text-[#575652]'
                  }`}
                >
                  {item.availabilityNote}
                </p>
              )}
            </div>
            {item.ctaTo && item.ctaLabel && (
              <div className="mt-6">
                <Button
                  to={item.ctaTo}
                  variant={theme === 'dark' ? 'secondary-dark' : 'secondary-light'}
                >
                  {item.ctaLabel} <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </Card>
        ))}
      </div>
    );
  }

  const isDark = theme === 'dark';
  const restingSurfaceClass = isDark
    ? 'bg-dark-card border border-white/15 text-[#F2F0EA]'
    : 'bg-light-primary border border-black/15 text-[#111110]';
  const revealedSurfaceClass = isDark
    ? 'bg-dark-card border border-[#2938E8] text-[#F2F0EA]'
    : 'bg-light-primary border border-[#111110] text-[#111110]';
  const gridHairlineColor = isDark ? 'rgba(242, 240, 234, 0.045)' : 'rgba(17, 17, 16, 0.055)';

  return (
    <div ref={gridRef} className={`relative grid ${columnsClassName}`}>
      {items.map((item, idx) => {
        const isSettled = Boolean(settledMap[idx]);
        return (
          <div
            key={item.id}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            data-webgl-card={item.id}
            className="relative grid min-h-[268px] grid-cols-1 rounded-[2px]"
          >
            {/* Resting Architectural Surface */}
            <div
              ref={(el) => {
                restingRefs.current[idx] = el;
              }}
              aria-hidden="true"
              className={`relative col-start-1 row-start-1 z-10 flex flex-col justify-between overflow-hidden rounded-[2px] p-6 md:p-8 ${restingSurfaceClass}`}
            >
              <div
                data-paint-grid={gridHairlineColor}
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage: `linear-gradient(to right, ${gridHairlineColor} 1px, transparent 1px), linear-gradient(to bottom, ${gridHairlineColor} 1px, transparent 1px)`,
                  backgroundSize: '28px 28px',
                }}
              />
              <div className="relative flex items-center justify-between gap-4">
                <span
                  className={`font-mono text-xs uppercase tracking-wider ${
                    isDark ? 'text-[#9A9891]' : 'text-[#575652]'
                  }`}
                >
                  {item.index} // {item.category}
                </span>
              </div>

              <div className="relative my-auto py-4">
                <h3 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
                  {item.name}
                </h3>
              </div>

              <div className="relative flex items-center justify-between">
                <span
                  className={`font-mono text-xs ${
                    isDark ? 'text-[#5E5D58]' : 'text-[#575652]'
                  }`}
                >
                  Hover or tap to inspect
                </span>
              </div>
            </div>

            {/* Revealed Interactive Surface (painted for GLSL transition, interactive above canvas at z-20 when settled) */}
            <div
              ref={(el) => {
                revealedRefs.current[idx] = el;
              }}
              className={`relative col-start-1 row-start-1 flex flex-col justify-between rounded-[2px] p-6 md:p-8 ${revealedSurfaceClass} ${
                isSettled ? 'z-20 pointer-events-auto' : 'z-0 pointer-events-none'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h3 className="font-display text-2xl font-semibold">{item.name}</h3>
                  <StatusBadge status={item.status} />
                </div>
                <p
                  className={`mt-4 text-sm leading-relaxed ${
                    isDark ? 'text-[#9A9891]' : 'text-[#575652]'
                  }`}
                >
                  {item.summary}
                </p>
                {item.availabilityNote && (
                  <p
                    className={`mt-3 font-mono text-xs ${
                      isDark ? 'text-[#5E5D58]' : 'text-[#575652]'
                    }`}
                  >
                    {item.availabilityNote}
                  </p>
                )}
              </div>

              {item.ctaTo && item.ctaLabel && (
                <div className="mt-6">
                  <Button
                    to={item.ctaTo}
                    variant={isDark ? 'secondary-dark' : 'secondary-light'}
                  >
                    {item.ctaLabel} <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
