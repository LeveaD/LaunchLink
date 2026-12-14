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
    <Section theme="dark" blueprint className="bg-hero-atmosphere border-b border-white/10 pt-16 pb-16 lg:pt-24 lg:pb-20">
      <div className="max-w-4xl">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" aria-hidden="true" />
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-brand-cyan">
            {index} // {eyebrow}
          </p>
        </div>
        <h1 className="mt-5 font-display text-4xl font-bold tracking-[-0.03em] text-slate-50 sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
          {title}
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-300">{description}</p>
        {children}
      </div>
    </Section>
  );
}
