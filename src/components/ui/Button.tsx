import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { gsap, MOTION_EASE, ensureMotionPlugins, isFinePointer } from '../../motion/system';

type ButtonVariant = 'primary' | 'inverse' | 'secondary-dark' | 'secondary-light' | 'ghost';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  to?: string;
  arrow?: boolean;
  magnetic?: boolean;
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

function SlotLabel({ children }: { children: React.ReactNode }) {
  if (typeof children !== 'string') {
    return <span className="inline-flex items-center gap-2">{children}</span>;
  }

  return (
    <span className="relative inline-flex overflow-hidden leading-[1.2]">
      <span className="inline-block transition-transform duration-300 ease-out group-hover/btn:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 inline-block translate-y-full opacity-0 transition-all duration-300 ease-out group-hover/btn:translate-y-0 group-hover/btn:opacity-100"
      >
        {children}
      </span>
    </span>
  );
}

export function Button({
  variant = 'primary',
  to,
  arrow = false,
  magnetic = true,
  children,
  className = '',
  ...props
}: ButtonProps) {
  const elRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el || !magnetic || !isFinePointer() || !ensureMotionPlugins()) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: MOTION_EASE.arch });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: MOTION_EASE.arch });

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      xTo(Math.max(-5, Math.min(5, dx * 5)));
      yTo(Math.max(-3, Math.min(3, dy * 3)));
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
      gsap.set(el, { clearProps: 'x,y' });
    };
  }, [magnetic]);

  const base =
    'group/btn inline-flex items-center justify-center gap-2.5 rounded-[2px] px-5 py-3 text-[14px] font-medium tracking-[-0.01em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2938E8] focus-visible:ring-offset-2 min-h-[44px]';
  const classes = `${base} ${variantClasses[variant]} ${className}`;

  const content = (
    <>
      <SlotLabel>{children}</SlotLabel>
      {arrow && <KineticArrow />}
    </>
  );

  if (to) {
    return (
      <Link ref={elRef as React.RefObject<HTMLAnchorElement>} to={to} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button ref={elRef as React.RefObject<HTMLButtonElement>} className={classes} {...props}>
      {content}
    </button>
  );
}
