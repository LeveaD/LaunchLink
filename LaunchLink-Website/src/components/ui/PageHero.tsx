import React, { useEffect, useRef } from 'react';
import { Section } from './Section';
import {
  gsap,
  SplitText,
  MOTION_EASE,
  ensureMotionPlugins,
  scrambleTelemetry,
} from '../../motion/system';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  index?: string;
  children?: React.ReactNode;
}

export function PageHero({ eyebrow, title, description, index = '00', children }: PageHeroProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const telemetryRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const scope = heroRef.current;
    if (!scope || !ensureMotionPlugins()) return;

    let mounted = true;
    let split: SplitText | null = null;

    const ctx = gsap.context(() => {
      if (ruleRef.current) {
        gsap.from(ruleRef.current, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 0.72,
          ease: MOTION_EASE.arch,
          clearProps: 'transform',
        });
      }
      if (telemetryRef.current) {
        scrambleTelemetry(telemetryRef.current, eyebrow, 0.42);
      }
    }, scope);

    const fontsReady =
      typeof document !== 'undefined' && document.fonts?.ready
        ? document.fonts.ready
        : Promise.resolve();

    fontsReady.then(() => {
      if (!mounted || !titleRef.current) return;
      ctx.add(() => {
        split = SplitText.create(titleRef.current!, {
          type: 'lines, words',
          mask: 'lines',
          autoSplit: true,
          onSplit(self) {
            return gsap.from(self.lines, {
              yPercent: 105,
              duration: 0.68,
              stagger: 0.065,
              ease: MOTION_EASE.arch,
              clearProps: 'transform',
            });
          },
        });
      });
    });

    return () => {
      mounted = false;
      split?.revert();
      ctx.revert();
    };
  }, [index, eyebrow, title]);

  return (
    <Section theme="dark" className="border-b border-white/15 pt-16 pb-16 lg:pt-24 lg:pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-film-grain"
      />
      <div ref={heroRef} className="relative">
        <div className="flex items-center justify-between pb-4">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#9A9891]">
            <span className="text-[#2938E8]">{index}</span> //{' '}
            <span ref={telemetryRef}>{eyebrow}</span>
          </p>
          <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.14em] text-[#5E5D58]">
            LAUNCHLINK SYSTEM INDEX
          </span>
        </div>
        <div ref={ruleRef} className="h-px w-full bg-white/15" />

        <h1
          ref={titleRef}
          className="mt-10 max-w-5xl font-display text-4xl font-bold tracking-[-0.035em] text-[#F2F0EA] sm:text-5xl lg:text-[58px] lg:leading-[1.04]"
        >
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#9A9891]">{description}</p>
        {children}
      </div>
    </Section>
  );
}
