import { useEffect, RefObject } from 'react';
import gsap from 'gsap';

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
    if (!scope || !isMotionAllowed() || typeof IntersectionObserver === 'undefined') return;

    const revealed = new WeakSet<HTMLElement>();
    const singles = Array.from(scope.querySelectorAll<HTMLElement>('[data-reveal]'));
    const groups = Array.from(scope.querySelectorAll<HTMLElement>('[data-reveal-group]'));
    const rules = Array.from(scope.querySelectorAll<HTMLElement>('[data-rule-draw]'));

    const ctx = gsap.context(() => {
      singles.forEach((el) => gsap.set(el, { y: 16, opacity: 0 }));
      groups.forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>('[data-reveal-item]');
        if (items.length > 0) gsap.set(items, { y: 18, opacity: 0 });
      });
      rules.forEach((rule) => gsap.set(rule, { scaleX: 0, transformOrigin: 'left center' }));
    }, scope);

    const revealSingle = (el: HTMLElement) => {
      if (revealed.has(el)) return;
      revealed.add(el);
      gsap.to(el, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    };

    const revealRule = (rule: HTMLElement) => {
      if (revealed.has(rule)) return;
      revealed.add(rule);
      gsap.to(rule, {
        scaleX: 1,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    };

    const revealGroup = (group: HTMLElement) => {
      if (revealed.has(group)) return;
      revealed.add(group);
      const items = group.querySelectorAll<HTMLElement>('[data-reveal-item]');
      if (items.length === 0) return;
      gsap.to(items, {
        y: 0,
        opacity: 1,
        duration: 0.55,
        stagger: 0.055,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    };

    const checkVisible = () => {
      const vh = window.innerHeight || 900;
      singles.forEach((el) => {
        if (!revealed.has(el) && el.getBoundingClientRect().top <= vh * 0.98) {
          revealSingle(el);
        }
      });
      rules.forEach((rule) => {
        if (!revealed.has(rule) && rule.getBoundingClientRect().top <= vh * 0.98) {
          revealRule(rule);
        }
      });
      groups.forEach((group) => {
        if (!revealed.has(group) && group.getBoundingClientRect().top <= vh * 0.98) {
          revealGroup(group);
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const target = entry.target as HTMLElement;
          if (target.hasAttribute('data-reveal')) revealSingle(target);
          else if (target.hasAttribute('data-rule-draw')) revealRule(target);
          else if (target.hasAttribute('data-reveal-group')) revealGroup(target);
          observer.unobserve(target);
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px 24px 0px' },
    );

    singles.forEach((el) => observer.observe(el));
    rules.forEach((rule) => observer.observe(rule));
    groups.forEach((group) => observer.observe(group));

    const rafId = requestAnimationFrame(checkVisible);
    window.addEventListener('scroll', checkVisible, { passive: true });
    window.addEventListener('resize', checkVisible, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', checkVisible);
      window.removeEventListener('resize', checkVisible);
      observer.disconnect();
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
