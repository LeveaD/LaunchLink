import React from 'react';
import { ThemePolarity } from '../../types';

interface CardProps {
  theme?: ThemePolarity;
  className?: string;
  children: React.ReactNode;
}

export function Card({ theme = 'dark', className = '', children }: CardProps) {
  const styles =
    theme === 'dark'
      ? 'bg-dark-card border border-white/10 hover:border-brand-primary/50 text-slate-50'
      : 'bg-white border border-slate-200 hover:border-slate-300 hover:shadow-md text-slate-900';

  return (
    <div
      className={`rounded-xl p-6 md:p-8 transition-all duration-200 ${styles} ${className}`}
    >
      {children}
    </div>
  );
}

