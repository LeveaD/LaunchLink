import { useEffect, RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let scrollTriggerRegistered = false;

function isMotionAllowed(): boolean {
  if (typeof window === 'undefined') return false;
  if (typeof window.matchMedia !== 'function') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if (typeof navigator !== 'undefined' && navigator.userAgent.includes('jsdom')) return false;
  return true;
}

export function useScrollReveal(scopeRef: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope || !isMotionAllowed()) return;

    if (!scrollTriggerRegistered) {
      gsap.registerPlugin(ScrollTrigger);
      scrollTriggerRegistered = true;
    }

    let mounted = true;
    const ctx = gsap.context(() => {
      const singles = gsap.utils.toArray<HTMLElement>('[data-reveal]', scope);
      singles.forEach((el) => {
        gsap.from(el, {
          y: 18,
          opacity: 0,
          duration: 0.6,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 96%',
            once: true,
          },
        });
      });

      const groups = gsap.utils.toArray<HTMLElement>('[data-reveal-group]', scope);
      groups.forEach((group) => {
        const children = group.querySelectorAll<HTMLElement>('[data-reveal-item]');
        if (children.length === 0) return;
        gsap.from(children, {
          y: 20,
          opacity: 0,
          duration: 0.55,
          stagger: 0.065,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 95%',
            once: true,
          },
        });
      });
    }, scope);

    const rafId = requestAnimationFrame(() => {
      if (mounted) ScrollTrigger.refresh();
    });
    if (document.fonts && typeof document.fonts.ready?.then === 'function') {
      document.fonts.ready.then(() => {
        if (mounted) ScrollTrigger.refresh();
      });
    }

    return () => {
      mounted = false;
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
