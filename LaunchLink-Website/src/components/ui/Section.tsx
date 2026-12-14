import React from 'react';
import { ThemePolarity } from '../../types';

interface SectionProps {
  theme?: ThemePolarity;
  secondary?: boolean;
  id?: string;
  className?: string;
  blueprint?: boolean;
  children: React.ReactNode;
}

export function Section({
  theme = 'dark',
  secondary = false,
  id,
  className = '',
  blueprint = false,
  children,
}: SectionProps) {
  const bgClass =
    theme === 'dark'
      ? secondary
        ? 'bg-dark-secondary text-slate-50 border-y border-white/[0.06]'
        : 'bg-dark-primary text-slate-50'
      : secondary
        ? 'bg-light-secondary text-slate-900 border-y border-slate-200/80'
        : 'bg-light-primary text-slate-900';

  return (
    <section id={id} className={`relative overflow-x-clip py-20 md:py-24 lg:py-28 ${bgClass} ${className}`}>
      {blueprint && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 mask-radial-fade ${
            theme === 'dark' ? 'bg-blueprint-dark' : 'bg-blueprint-light'
          }`}
        />
      )}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}
