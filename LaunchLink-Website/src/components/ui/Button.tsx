import React from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary-dark' | 'secondary-light' | 'ghost';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  to?: string;
  children: React.ReactNode;
  className?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-primary text-white hover:bg-brand-primary-hover shadow-[0_0_24px_-4px_rgba(79,70,229,0.35)]',
  'secondary-dark':
    'border border-white/20 text-slate-50 hover:bg-white/10',
  'secondary-light':
    'border border-slate-300 bg-white text-slate-900 hover:bg-slate-50 hover:border-slate-400',
  ghost: 'text-brand-primary-light hover:text-white px-0 py-0',
};

export function Button({
  variant = 'primary',
  to,
  children,
  className = '',
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-[15px] font-medium transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 min-h-[44px]';
  const classes = `${base} ${variantClasses[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}

