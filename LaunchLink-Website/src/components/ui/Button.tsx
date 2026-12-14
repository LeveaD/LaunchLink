import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

type ButtonVariant = 'primary' | 'inverse' | 'secondary-dark' | 'secondary-light' | 'ghost';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  to?: string;
  arrow?: boolean;
  children: React.ReactNode;
  className?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#111110] text-[#F2F0EA] border border-[#111110] hover:bg-[#2938E8] hover:border-[#2938E8]',
  inverse:
    'bg-[#F2F0EA] text-[#0A0A09] border border-[#F2F0EA] hover:bg-white hover:border-white',
  'secondary-dark':
    'border border-white/25 bg-transparent text-[#F2F0EA] hover:border-[#F2F0EA] hover:bg-white/[0.06]',
  'secondary-light':
    'border border-black/25 bg-transparent text-[#111110] hover:border-[#111110] hover:bg-black/[0.04]',
  ghost:
    'text-[#9A9891] hover:text-[#F2F0EA] px-0 py-0 border-transparent',
};

export function KineticArrow({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <span className="relative inline-flex h-4 w-4 shrink-0 items-center justify-center overflow-hidden">
      <ArrowRight
        aria-hidden="true"
        className={`${className} transition-transform duration-300 ease-out group-hover/btn:translate-x-full group-hover/btn:opacity-0`}
      />
      <ArrowRight
        aria-hidden="true"
        className={`${className} absolute -translate-x-full opacity-0 transition-all duration-300 ease-out group-hover/btn:translate-x-0 group-hover/btn:opacity-100`}
      />
    </span>
  );
}

export function Button({
  variant = 'primary',
  to,
  arrow = false,
  children,
  className = '',
  ...props
}: ButtonProps) {
  const base =
    'group/btn inline-flex items-center justify-center gap-2.5 rounded-[2px] px-5 py-3 text-[14px] font-medium tracking-[-0.01em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2938E8] focus-visible:ring-offset-2 min-h-[44px]';
  const classes = `${base} ${variantClasses[variant]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {arrow && <KineticArrow />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {content}
    </button>
  );
}
