import React from 'react';
import { ThemePolarity } from '../../types';

interface SectionProps {
  theme?: ThemePolarity;
  secondary?: boolean;
  id?: string;
  className?: string;
  children: React.ReactNode;
}

export function Section({
  theme = 'dark',
  secondary = false,
  id,
  className = '',
  children,
}: SectionProps) {
  const bgClass =
    theme === 'dark'
      ? secondary
        ? 'bg-dark-secondary text-slate-50'
        : 'bg-dark-primary text-slate-50'
      : secondary
        ? 'bg-light-secondary text-slate-900'
        : 'bg-light-primary text-slate-900';

  return (
    <section id={id} className={`py-16 md:py-24 lg:py-32 ${bgClass} ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}

