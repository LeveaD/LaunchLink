import React from 'react';
import { ThemePolarity } from '../../types';

interface SectionProps {
  theme?: ThemePolarity;
  secondary?: boolean;
  id?: string;
  className?: string;
  rails?: boolean;
  children: React.ReactNode;
}

export function Section({
  theme = 'dark',
  secondary = false,
  id,
  className = '',
  rails = false,
  children,
}: SectionProps) {
  const bgClass =
    theme === 'dark'
      ? secondary
        ? 'bg-dark-secondary text-[#F2F0EA] border-y border-white/15'
        : 'bg-dark-primary text-[#F2F0EA]'
      : secondary
        ? 'bg-light-secondary text-[#111110] border-y border-black/15'
        : 'bg-light-primary text-[#111110]';

  return (
    <section
      id={id}
      data-theme={theme}
      className={`relative overflow-x-clip py-20 md:py-24 lg:py-28 ${bgClass} ${className}`}
    >
      {rails && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${
            theme === 'dark' ? 'bg-swiss-hairline-dark' : 'bg-swiss-hairline-light'
          }`}
        />
      )}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}
