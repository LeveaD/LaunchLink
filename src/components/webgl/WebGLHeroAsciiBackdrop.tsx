import React, { useEffect, useRef, useState } from 'react';
import type { Color } from 'three';
import type { AsciiPose, AsciiSceneRenderer } from './ascii/renderer';

const damp = (current: number, target: number, tau: number, dt: number) =>
  current + (target - current) * (1 - Math.exp(-dt / tau));

const FRAME_SLACK_MS = 8;

const CONFIG = {
  cellW: 6,
  lineRatio: 1.6,
  maxDpr: 2,
  maxCells: 4600,
  frameHz: 60,
  floatSpeed: 2,
  floatIntensity: 1.4,
  rotationIntensity: 1,
  trackYaw: 0.65,
  trackPitch: 0.42,
  trackTau: 120,
  maxElevation: 0.85,
} as const;

const REST_ELEVATION = -0.22;
const RESIZE_SETTLE_MS = 250;
const CELL_ASPECT = 1 / CONFIG.lineRatio;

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
  if (typeof navigator !== 'undefined' && navigator.userAgent.includes('jsdom')) return false;
  return true;
}

function inkOf(
  element: HTMLElement,
  ColorCtor: typeof import('three').Color,
  linearSpace: typeof import('three').LinearSRGBColorSpace,
): Color {
  try {
    const probe = document.createElement('canvas');
    probe.width = 1;
    probe.height = 1;
    const ctx = probe.getContext('2d', { willReadFrequently: true });
    if (!ctx) return new ColorCtor(1, 1, 1);
    ctx.fillStyle = getComputedStyle(element).color;
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
    return new ColorCtor().setRGB(r / 255, g / 255, b / 255, linearSpace);
  } catch {
    return new ColorCtor(1, 1, 1);
  }
}

export interface WebGLHeroAsciiBackdropProps {
  geometry?: 'reference' | 'launchlink';
  paper?: boolean;
  className?: string;
  style?: React.CSSProperties;
  ariaLabel?: string;
  trackingSurfaceRef?: React.RefObject<HTMLElement | null>;
}

export function WebGLHeroAsciiBackdrop({
  geometry = 'launchlink',
  paper = false,
  className = '',
  style,
  ariaLabel = '3D architectural solid rendered in ASCII glyphs',
  trackingSurfaceRef,
}: WebGLHeroAsciiBackdropProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [disabled] = useState(() => !canSupportWebGL2() || getPrefersReducedMotion());

  useEffect(() => {
    if (disabled) return;
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const trackingSurface: HTMLElement = trackingSurfaceRef?.current ?? container;
    let cancelled = false;
    let renderer: AsciiSceneRenderer | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let visibilityObserver: IntersectionObserver | null = null;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let cellW = 1;
    let cellH = 1;

    let raf = 0;
    let last = 0;
    let settleTimer = 0;
    let elapsed = Math.PI;
    let visible = true;
    const reduced = getPrefersReducedMotion();

    let azimuth = 0;
    let elevation = REST_ELEVATION;
    let aimAzimuth = 0;
    let aimElevation = REST_ELEVATION;

    const measure = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(rect.width, 1);
      height = Math.max(rect.height, 1);
      dpr = Math.min(CONFIG.maxDpr, window.devicePixelRatio || 1);

      const raw = (width / CONFIG.cellW) * (height / (CONFIG.cellW * CONFIG.lineRatio));
      const growth = raw > CONFIG.maxCells ? Math.sqrt(raw / CONFIG.maxCells) : 1;

      cellW = Math.round(CONFIG.cellW * growth);
      cellH = Math.round(cellW * CONFIG.lineRatio);

      renderer?.resize(width, height, dpr, cellW, cellH);
    };

    const pose = (): AsciiPose => {
      const wave = elapsed / 4;
      return {
        azimuth,
        elevation,
        rotateX: (Math.cos(wave) / 8) * CONFIG.rotationIntensity,
        rotateY: (Math.sin(wave) / 8) * CONFIG.rotationIntensity,
        rotateZ: (Math.sin(wave) / 20) * CONFIG.rotationIntensity,
        bob: (Math.sin(elapsed / 1.5) / 10) * CONFIG.floatIntensity,
      };
    };

    const draw = () => {
      if (!renderer || cancelled) return;
      renderer.render(pose());
    };

    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const onFrame = (now: number) => {
      raf = requestAnimationFrame(onFrame);
      if (last === 0) last = now;
      const dt = now - last;
      if (dt < 1000 / CONFIG.frameHz - FRAME_SLACK_MS) return;
      last = now;

      const step = Math.min(48, dt);
      if (!reduced) {
        elapsed += (step / 1000) * CONFIG.floatSpeed;
      }

      azimuth = damp(azimuth, aimAzimuth, CONFIG.trackTau, step);
      elevation = damp(elevation, aimElevation, CONFIG.trackTau, step);
      draw();
    };

    const play = () => {
      if (raf !== 0 || cancelled) return;
      last = 0;
      raf = requestAnimationFrame(onFrame);
    };

    const applyMotion = () => {
      if (!renderer || !visible || cancelled || reduced) {
        stop();
        return;
      }
      play();
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch' || reduced || !visible) return;
      const rect = trackingSurface.getBoundingClientRect();
      const nx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1));
      aimAzimuth = nx * CONFIG.trackYaw;
      aimElevation = Math.max(
        -CONFIG.maxElevation,
        Math.min(CONFIG.maxElevation, REST_ELEVATION - ny * CONFIG.trackPitch),
      );
    };

    const onPointerLeave = () => {
      aimAzimuth = 0;
      aimElevation = REST_ELEVATION;
    };

    const remeasure = () => {
      const rect = container.getBoundingClientRect();
      if (Math.abs(rect.width - width) < 1 && Math.abs(rect.height - height) < 1) {
        return;
      }
      measure();
      draw();
    };

    const onResize = () => {
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(remeasure, RESIZE_SETTLE_MS);
    };

    const onVisibility = (entries: IntersectionObserverEntry[]) => {
      visible = entries.some((entry) => entry.isIntersecting);
      applyMotion();
    };

    const onContextLost = (event: Event) => {
      event.preventDefault();
      stop();
      setReady(false);
    };

    canvas.addEventListener('webglcontextlost', onContextLost);
    resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);
    visibilityObserver = new IntersectionObserver(onVisibility);
    visibilityObserver.observe(container);
    trackingSurface.addEventListener('pointermove', onPointerMove, { passive: true });
    trackingSurface.addEventListener('pointerleave', onPointerLeave, { passive: true });

    const build = async () => {
      measure();
      const [
        { Color: ColorCtor, LinearSRGBColorSpace },
        { loadGlyphAtlas },
        { AsciiSceneRenderer: RendererClass },
        { buildReferenceLogoGeometry, REFERENCE_LOGO_SIZE },
        { buildLaunchLinkGeometry, LAUNCHLINK_MODEL_SIZE },
      ] = await Promise.all([
        import('three'),
        import('./ascii/glyphAtlas'),
        import('./ascii/renderer'),
        import('./ascii/referenceMark'),
        import('./ascii/launchlinkMark'),
      ]);
      if (cancelled) return;

      const cs = getComputedStyle(canvas);
      const atlas = await loadGlyphAtlas(cs.fontFamily, cs.fontWeight || '400', CELL_ASPECT);
      if (cancelled || !atlas) return;

      const spec =
        geometry === 'reference'
          ? { geometry: buildReferenceLogoGeometry(), modelSize: REFERENCE_LOGO_SIZE }
          : { geometry: buildLaunchLinkGeometry(), modelSize: LAUNCHLINK_MODEL_SIZE };
      const created = RendererClass.create(canvas, atlas, spec);
      if (cancelled || !created) {
        created?.destroy();
        spec.geometry.dispose();
        return;
      }

      try {
        created.setInk(inkOf(container, ColorCtor, LinearSRGBColorSpace));
        created.setPaper(paper);
        created.resize(width, height, dpr, cellW, cellH);
        created.render(pose());
      } catch {
        created.destroy();
        return;
      }

      if (cancelled) {
        created.destroy();
        return;
      }

      renderer = created;
      setReady(true);
      applyMotion();
    };

    void build();

    return () => {
      cancelled = true;
      stop();
      window.clearTimeout(settleTimer);
      resizeObserver?.disconnect();
      visibilityObserver?.disconnect();
      canvas.removeEventListener('webglcontextlost', onContextLost);
      trackingSurface.removeEventListener('pointermove', onPointerMove);
      trackingSurface.removeEventListener('pointerleave', onPointerLeave);
      renderer?.destroy();
      renderer = null;
    };
  }, [disabled, geometry, paper, trackingSurfaceRef]);

  if (disabled) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={ariaLabel}
      data-webgl-ascii
      className={`pointer-events-none relative ${className}`}
      style={style}
    >
      <canvas
        ref={canvasRef}
        data-logo-canvas
        className={`pointer-events-none block h-full w-full font-mono font-normal transition-opacity duration-500 ease-out ${
          ready ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
