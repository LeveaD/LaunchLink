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
      ? 'bg-dark-card border border-white/15 hover:border-white/30 text-[#F2F0EA]'
      : 'bg-light-primary border border-black/15 hover:border-[#111110] text-[#111110]';

  return (
    <div
      className={`group relative rounded-[2px] p-6 md:p-8 transition-colors duration-200 ${styles} ${className}`}
    >
      {children}
    </div>
  );
}
