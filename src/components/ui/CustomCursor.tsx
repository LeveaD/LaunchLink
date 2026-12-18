import { useEffect, useRef, useState } from 'react';
import { gsap, isFinePointer, isMotionEnabled } from '../../motion/system';

type CursorMode = 'default' | 'pointer' | 'inspect' | 'text';

const TRAIL_COUNT = 5;

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [label, setLabel] = useState('');

  const coreRef = useRef<HTMLDivElement>(null);
  const reticleRef = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const rippleContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isFinePointer() || !isMotionEnabled()) return;
    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');
    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const core = coreRef.current;
    const reticle = reticleRef.current;
    const aura = auraRef.current;
    if (!core || !reticle || !aura) return;

    const coreX = gsap.quickTo(core, 'x', { duration: 0.04, ease: 'power3.out' });
    const coreY = gsap.quickTo(core, 'y', { duration: 0.04, ease: 'power3.out' });

    const reticleX = gsap.quickTo(reticle, 'x', { duration: 0.18, ease: 'power3.out' });
    const reticleY = gsap.quickTo(reticle, 'y', { duration: 0.18, ease: 'power3.out' });

    const auraX = gsap.quickTo(aura, 'x', { duration: 0.42, ease: 'power2.out' });
    const auraY = gsap.quickTo(aura, 'y', { duration: 0.42, ease: 'power2.out' });

    const trailTrackers = trailRefs.current.map((el, idx) =>
      el
        ? {
            x: gsap.quickTo(el, 'x', { duration: 0.14 + idx * 0.055, ease: 'power2.out' }),
            y: gsap.quickTo(el, 'y', { duration: 0.14 + idx * 0.055, ease: 'power2.out' }),
          }
        : null,
    );

    let lastX = 0;
    let lastY = 0;
    let velocityTimer: number | null = null;

    const resolveTargetMode = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        setMode('default');
        setLabel('');
        return;
      }

      const customEl = target.closest<HTMLElement>('[data-cursor]');
      if (customEl) {
        const cursorType = customEl.dataset.cursor;
        if (cursorType === 'inspect') {
          setMode('inspect');
          setLabel(customEl.dataset.cursorLabel || 'VIEW');
          return;
        }
        if (cursorType === 'pointer') {
          setMode('pointer');
          setLabel(customEl.dataset.cursorLabel || '');
          return;
        }
      }

      if (target.closest('input, textarea, select, [contenteditable="true"]')) {
        setMode('text');
        setLabel('');
        return;
      }

      if (target.closest('a, button, [role="button"], [role="tab"], label[for]')) {
        setMode('pointer');
        setLabel('');
        return;
      }

      if (target.closest('img, figure, [data-cursor-media]')) {
        setMode('inspect');
        setLabel('VIEW');
        return;
      }

      setMode('default');
      setLabel('');
    };

    const spawnRipple = (x: number, y: number) => {
      const container = rippleContainerRef.current;
      if (!container) return;
      const ring = document.createElement('span');
      ring.className = 'cursor-click-ripple';
      ring.style.left = `${x}px`;
      ring.style.top = `${y}px`;
      container.appendChild(ring);
      window.setTimeout(() => {
        ring.remove();
      }, 480);
    };

    const onMove = (e: MouseEvent) => {
      const { clientX: x, clientY: y } = e;
      setVisible(true);

      coreX(x);
      coreY(y);
      reticleX(x);
      reticleY(y);
      auraX(x);
      auraY(y);
      trailTrackers.forEach((t) => {
        t?.x(x);
        t?.y(y);
      });

      const dx = x - lastX;
      const dy = y - lastY;
      const speed = Math.min(Math.hypot(dx, dy), 45);
      lastX = x;
      lastY = y;

      const stretch = 1 + speed * 0.008;
      const angle = (Math.atan2(dy, dx) * 180) / Math.PI;

      if (speed > 4) {
        gsap.to(reticle, {
          scaleX: stretch,
          scaleY: 1 / Math.sqrt(stretch),
          rotation: angle,
          duration: 0.14,
          overwrite: 'auto',
        });
        trailRefs.current.forEach((el, idx) => {
          if (!el) return;
          gsap.to(el, {
            opacity: Math.max(0.08, 0.45 - idx * 0.08),
            scale: 1 - idx * 0.12,
            duration: 0.15,
            overwrite: 'auto',
          });
        });
      }

      if (velocityTimer) window.clearTimeout(velocityTimer);
      velocityTimer = window.setTimeout(() => {
        gsap.to(reticle, {
          scaleX: 1,
          scaleY: 1,
          rotation: 0,
          duration: 0.28,
          ease: 'power3.out',
          overwrite: 'auto',
        });
        trailRefs.current.forEach((el) => {
          if (!el) return;
          gsap.to(el, { opacity: 0, duration: 0.25, overwrite: 'auto' });
        });
      }, 70);

      resolveTargetMode(e.target);
    };

    const onDown = (e: MouseEvent) => {
      setPressed(true);
      spawnRipple(e.clientX, e.clientY);
    };

    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      if (velocityTimer) window.clearTimeout(velocityTimer);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isPointer = mode === 'pointer';
  const isInspect = mode === 'inspect';
  const isText = mode === 'text';

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Click Ripple Container */}
      <div ref={rippleContainerRef} className="fixed inset-0" />

      {/* Soft Ambient Cobalt Glow Follower */}
      <div
        ref={auraRef}
        className={`fixed left-0 top-0 -ml-14 -mt-14 h-28 w-28 rounded-full transition-opacity duration-300 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(41,56,232,0.16) 0%, rgba(41,56,232,0.04) 48%, transparent 72%)',
        }}
      />

      {/* Velocity Micro-Trail Nodes */}
      {Array.from({ length: TRAIL_COUNT }).map((_, idx) => (
        <span
          key={idx}
          ref={(el) => {
            trailRefs.current[idx] = el;
          }}
          className="fixed left-0 top-0 -ml-[2px] -mt-[2px] h-1 w-1 rotate-45 bg-[#3B4BF5] opacity-0"
        />
      ))}

      {/* Outer Architectural Corner-Bracket Reticle */}
      <div
        ref={reticleRef}
        className={`fixed left-0 top-0 flex items-center justify-center transition-opacity duration-200 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className={`relative -translate-x-1/2 -translate-y-1/2 transition-all duration-200 ease-out ${
            isText
              ? 'h-6 w-[2px] bg-[#2938E8] opacity-90'
              : isInspect
                ? 'h-14 w-14 border border-[#3B4BF5]/60 bg-[#2938E8]/10 backdrop-blur-[1px]'
                : isPointer
                  ? 'h-11 w-11 rotate-45'
                  : 'h-7 w-7'
          } ${pressed ? 'scale-75' : 'scale-100'}`}
        >
          {!isText && (
            <>
              <span className="absolute left-0 top-0 h-2 w-2 border-l-[1.5px] border-t-[1.5px] border-[#3B4BF5]" />
              <span className="absolute right-0 top-0 h-2 w-2 border-r-[1.5px] border-t-[1.5px] border-[#3B4BF5]" />
              <span className="absolute bottom-0 left-0 h-2 w-2 border-b-[1.5px] border-l-[1.5px] border-[#3B4BF5]" />
              <span className="absolute bottom-0 right-0 h-2 w-2 border-b-[1.5px] border-r-[1.5px] border-[#3B4BF5]" />
            </>
          )}

          {isInspect && label && (
            <span className="absolute inset-0 flex items-center justify-center font-mono text-[9px] font-semibold tracking-[0.14em] text-[#F2F0EA] drop-shadow">
              {label}
            </span>
          )}
        </div>
      </div>

      {/* Instant Center Precision Core Diamond */}
      <div
        ref={coreRef}
        className={`fixed left-0 top-0 transition-opacity duration-150 ${
          visible && !isText ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <span
          className={`block -translate-x-1/2 -translate-y-1/2 transition-transform duration-150 ${
            pressed
              ? 'h-2.5 w-2.5 rotate-45 bg-white shadow-[0_0_12px_#2938E8]'
              : isPointer
                ? 'h-2 w-2 rotate-45 bg-[#3B4BF5] shadow-[0_0_10px_rgba(41,56,232,0.85)]'
                : 'h-1.5 w-1.5 rotate-45 bg-[#2938E8] shadow-[0_0_8px_rgba(41,56,232,0.7)]'
          }`}
        />
      </div>
    </div>
  );
}
