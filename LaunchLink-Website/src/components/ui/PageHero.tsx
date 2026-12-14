import React from 'react';
import { Section } from './Section';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  index?: string;
  children?: React.ReactNode;
}

export function PageHero({ eyebrow, title, description, index = '00', children }: PageHeroProps) {
  return (
    <Section theme="dark" className="border-b border-white/15 pt-16 pb-16 lg:pt-24 lg:pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-film-grain"
      />
      <div className="relative">
        <div className="flex items-center justify-between border-b border-white/15 pb-4">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#9A9891]">
            <span className="text-[#F2F0EA]">{index}</span> // {eyebrow}
          </p>
          <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.14em] text-[#5E5D58]">
            LAUNCHLINK SYSTEM INDEX
          </span>
        </div>

        <h1 className="mt-10 max-w-5xl font-display text-4xl font-bold tracking-[-0.035em] text-[#F2F0EA] sm:text-5xl lg:text-[58px] lg:leading-[1.04]">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#9A9891]">{description}</p>
        {children}
      </div>
    </Section>
  );
}
