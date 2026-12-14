import { useEffect, RefObject } from 'react';
import {
  gsap,
  ScrollTrigger,
  SplitText,
  MOTION_EASE,
  ensureMotionPlugins,
  scrambleTelemetry,
} from '../motion/system';

export function useScrollReveal(scopeRef: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope || !ensureMotionPlugins()) return;

    let mounted = true;
    const splitInstances: SplitText[] = [];
    const ruleDone = new WeakSet<HTMLElement>();
    const scrambleDone = new WeakSet<HTMLElement>();
    const revealDone = new WeakSet<HTMLElement>();

    const ctx = gsap.context(() => {
      // 1. Hairline horizontal draws
      const rules = gsap.utils.toArray<HTMLElement>('[data-rule-draw]', scope);
      rules.forEach((rule) => {
        gsap.set(rule, { scaleX: 0, transformOrigin: 'left center' });
        ScrollTrigger.create({
          trigger: rule,
          start: 'top 96%',
          once: true,
          onEnter: () => {
            if (ruleDone.has(rule)) return;
            ruleDone.add(rule);
            gsap.to(rule, {
              scaleX: 1,
              duration: 0.78,
              ease: MOTION_EASE.arch,
              clearProps: 'transform',
            });
          },
        });
      });

      // 2. Monospace telemetry decodes on scroll enter
      const scrambles = gsap.utils.toArray<HTMLElement>('[data-scramble-enter]', scope);
      scrambles.forEach((el) => {
        el.dataset.scrambleText = el.textContent ?? '';
        ScrollTrigger.create({
          trigger: el,
          start: 'top 96%',
          once: true,
          onEnter: () => {
            if (scrambleDone.has(el)) return;
            scrambleDone.add(el);
            scrambleTelemetry(el, el.dataset.scrambleText, 0.45);
          },
        });
      });

      // 3. Precision DrawSVG architectural schematics
      const svgContainers = gsap.utils.toArray<HTMLElement>('[data-svg-draw]', scope);
      svgContainers.forEach((container) => {
        const paths = container.querySelectorAll<SVGGeometryElement>(
          'path, line, rect, circle, polyline',
        );
        if (paths.length === 0) return;
        gsap.set(paths, { drawSVG: '0%' });
        ScrollTrigger.create({
          trigger: container,
          start: 'top 92%',
          once: true,
          onEnter: () => {
            gsap.to(paths, {
              drawSVG: '100%',
              duration: 0.85,
              stagger: 0.08,
              ease: MOTION_EASE.arch,
            });
          },
        });
      });

      // 4. Calibrated section & grid item entrances (clipped translate, zero floaty stall)
      const singles = gsap.utils.toArray<HTMLElement>('[data-reveal]', scope);
      singles.forEach((el) => {
        gsap.set(el, { y: 14, opacity: 0 });
        ScrollTrigger.create({
          trigger: el,
          start: 'top 96%',
          once: true,
          onEnter: () => {
            if (revealDone.has(el)) return;
            revealDone.add(el);
            gsap.to(el, {
              y: 0,
              opacity: 1,
              duration: 0.62,
              ease: MOTION_EASE.arch,
              clearProps: 'transform,opacity',
            });
          },
        });
      });

      const groups = gsap.utils.toArray<HTMLElement>('[data-reveal-group]', scope);
      groups.forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>('[data-reveal-item]');
        if (items.length === 0) return;
        gsap.set(items, { y: 14, opacity: 0 });
        ScrollTrigger.create({
          trigger: group,
          start: 'top 95%',
          once: true,
          onEnter: () => {
            if (revealDone.has(group)) return;
            revealDone.add(group);
            gsap.to(items, {
              y: 0,
              opacity: 1,
              duration: 0.56,
              stagger: 0.055,
              ease: MOTION_EASE.arch,
              clearProps: 'transform,opacity',
            });
          },
        });
      });
    }, scope);

    // 5. Font-locked SplitText masked headlines + scroll-scrubbed word illumination
    const fontsReady =
      typeof document !== 'undefined' && document.fonts?.ready
        ? document.fonts.ready
        : Promise.resolve();

    fontsReady.then(() => {
      if (!mounted) return;
      ctx.add(() => {
        const splitReveals = gsap.utils.toArray<HTMLElement>('[data-split-reveal]', scope);
        splitReveals.forEach((el) => {
          const split = SplitText.create(el, {
            type: 'lines, words',
            mask: 'lines',
            autoSplit: true,
            onSplit(self) {
              return gsap.from(self.lines, {
                yPercent: 108,
                duration: 0.72,
                stagger: 0.075,
                ease: MOTION_EASE.arch,
                clearProps: 'transform',
                scrollTrigger: {
                  trigger: el,
                  start: 'top 94%',
                  once: true,
                },
              });
            },
          });
          splitInstances.push(split);
        });

        const splitScrubs = gsap.utils.toArray<HTMLElement>('[data-split-scrub]', scope);
        splitScrubs.forEach((el) => {
          const split = SplitText.create(el, {
            type: 'words',
            autoSplit: true,
            onSplit(self) {
              return gsap.fromTo(
                self.words,
                { opacity: 0.24 },
                {
                  opacity: 1,
                  stagger: 0.04,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: el,
                    start: 'top 86%',
                    end: 'bottom 58%',
                    scrub: 0.35,
                  },
                },
              );
            },
          });
          splitInstances.push(split);
        });
      });
      ScrollTrigger.refresh();
    });

    // Guarantee zero stalled elements on fast jump scrolls or short bottom sections
    const flushVisible = () => {
      if (!mounted) return;
      const vh = window.innerHeight || 900;
      const nearBottom =
        window.scrollY + vh >= document.documentElement.scrollHeight - 24;

      scope.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
        if (revealDone.has(el)) return;
        if (nearBottom || el.getBoundingClientRect().top <= vh * 0.96) {
          revealDone.add(el);
          gsap.to(el, {
            y: 0,
            opacity: 1,
            duration: 0.52,
            ease: MOTION_EASE.arch,
            clearProps: 'transform,opacity',
          });
        }
      });

      scope.querySelectorAll<HTMLElement>('[data-reveal-group]').forEach((group) => {
        if (revealDone.has(group)) return;
        if (nearBottom || group.getBoundingClientRect().top <= vh * 0.96) {
          revealDone.add(group);
          const items = group.querySelectorAll<HTMLElement>('[data-reveal-item]');
          gsap.to(items, {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.05,
            ease: MOTION_EASE.arch,
            clearProps: 'transform,opacity',
          });
        }
      });

      scope.querySelectorAll<HTMLElement>('[data-rule-draw]').forEach((rule) => {
        if (ruleDone.has(rule)) return;
        if (nearBottom || rule.getBoundingClientRect().top <= vh * 0.96) {
          ruleDone.add(rule);
          gsap.to(rule, { scaleX: 1, duration: 0.65, ease: MOTION_EASE.arch });
        }
      });
    };

    const rafId = requestAnimationFrame(flushVisible);
    window.addEventListener('scroll', flushVisible, { passive: true });
    window.addEventListener('resize', flushVisible, { passive: true });

    return () => {
      mounted = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', flushVisible);
      window.removeEventListener('resize', flushVisible);
      splitInstances.forEach((s) => s.revert());
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
