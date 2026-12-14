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
      ? 'bg-dark-card/90 border border-white/10 hover:border-brand-primary/50 hover:bg-dark-card text-slate-50 shadow-[0_1px_0_0_rgba(255,255,255,0.04)_inset]'
      : 'bg-white border border-slate-200/90 hover:border-slate-300 hover:shadow-[0_12px_30px_-12px_rgba(15,23,42,0.1)] text-slate-900';

  return (
    <div
      className={`group relative rounded-xl p-6 md:p-8 transition-all duration-200 ${styles} ${className}`}
    >
      {children}
    </div>
  );
}
