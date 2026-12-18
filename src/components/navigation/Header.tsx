import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, ArrowUpRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { ThemePolarity } from '../../types';
import { gsap, MOTION_EASE, ensureMotionPlugins } from '../../motion/system';

const primaryLinks = [
  { label: 'Services', to: '/services' },
  { label: 'Industries', to: '/industries' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Products', to: '/products' },
  { label: 'Approach', to: '/approach' },
];

const companyLinks = [
  { label: 'About', to: '/about', desc: 'Mission, pillars & engineering focus' },
  { label: 'Projects', to: '/projects', desc: 'Portfolio & technical demonstrations' },
  { label: 'Insights', to: '/insights', desc: 'Upcoming operational perspectives' },
];

export function BrandMark({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 9V3H9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M15 3H21V9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M21 15V21H15" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 21H3V15" stroke="currentColor" strokeWidth="1.5" />
      <rect x="9.5" y="9.5" width="5" height="5" fill="#2938E8" />
    </svg>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);
  const [headerTheme, setHeaderTheme] = useState<ThemePolarity>('dark');
  const location = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const companyMenuRef = useRef<HTMLDivElement>(null);
  const desktopNavListRef = useRef<HTMLDivElement>(null);
  const activeBarRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setCompanyOpen(false);
  }, [location.pathname]);

  // Kinetic sliding hairline under active primary desktop route
  useEffect(() => {
    const listEl = desktopNavListRef.current;
    const barEl = activeBarRef.current;
    if (!listEl || !barEl) return;

    const activeLink = listEl.querySelector<HTMLElement>('a[aria-current="page"]');
    if (!activeLink) {
      if (ensureMotionPlugins()) {
        gsap.to(barEl, { opacity: 0, duration: 0.2 });
      } else {
        barEl.style.opacity = '0';
      }
      return;
    }

    const x = activeLink.offsetLeft;
    const width = activeLink.offsetWidth;
    if (ensureMotionPlugins()) {
      gsap.to(barEl, {
        x,
        width,
        opacity: 1,
        duration: 0.36,
        ease: MOTION_EASE.mech,
      });
    } else {
      barEl.style.transform = `translateX(${x}px)`;
      barEl.style.width = `${width}px`;
      barEl.style.opacity = '1';
    }
  }, [location.pathname]);

  useEffect(() => {
    const syncPolarity = () => {
      const sections = document.querySelectorAll<HTMLElement>('[data-theme]');
      const probeY = 80;
      let nextTheme: ThemePolarity = 'dark';
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          nextTheme = sec.dataset.theme === 'light' ? 'light' : 'dark';
          break;
        }
      }
      setHeaderTheme((prev) => (prev === nextTheme ? prev : nextTheme));
    };

    const rafId = requestAnimationFrame(syncPolarity);
    window.addEventListener('scroll', syncPolarity, { passive: true });
    window.addEventListener('resize', syncPolarity, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', syncPolarity);
      window.removeEventListener('resize', syncPolarity);
    };
  }, [location.pathname]);

  useEffect(() => {
    function handlePointerDown(e: MouseEvent) {
      if (companyOpen && companyMenuRef.current && !companyMenuRef.current.contains(e.target as Node)) {
        setCompanyOpen(false);
      }
    }
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [companyOpen]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        if (mobileOpen) {
          setMobileOpen(false);
          menuButtonRef.current?.focus();
        }
        if (companyOpen) {
          setCompanyOpen(false);
        }
      }

      if (e.key === 'Tab' && mobileOpen && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen, companyOpen]);

  useEffect(() => {
    if (mobileOpen && drawerRef.current) {
      const firstLink = drawerRef.current.querySelector<HTMLElement>('a[href]');
      firstLink?.focus();
    }
  }, [mobileOpen]);

  const isLight = headerTheme === 'light' && !mobileOpen;

  return (
    <>
      <header
        className={`sticky top-0 z-50 h-16 lg:h-[72px] border-b backdrop-blur-md transition-colors duration-200 ${
          isLight
            ? 'bg-[#F4F3EF]/[0.94] text-[#111110] border-black/15'
            : 'bg-[#0A0A09]/[0.94] text-[#F2F0EA] border-white/15'
        }`}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="group flex items-center gap-3 font-display text-lg font-bold tracking-[-0.03em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2938E8] rounded-[2px]"
          >
            <BrandMark className="h-5 w-5 transition-transform duration-300 group-hover:rotate-90" />
            <span className={isLight ? 'text-[#2938E8]' : 'text-[#4B5BFF]'}>LaunchLink</span>
          </Link>

          {/* Desktop Navigation — Direct Hairline Plane with Kinetic Active Rule */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
            <div ref={desktopNavListRef} className="relative flex items-center gap-7">
              <span
                ref={activeBarRef}
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1.5 left-0 h-[1.5px] bg-[#2938E8] opacity-0"
              />
              {primaryLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `relative py-1 text-[13px] font-medium tracking-[0.01em] transition-colors duration-150 ${
                      isActive
                        ? isLight
                          ? 'text-[#111110]'
                          : 'text-[#F2F0EA]'
                        : isLight
                          ? 'text-[#575652] hover:text-[#111110]'
                          : 'text-[#9A9891] hover:text-[#F2F0EA]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <span className="inline-flex items-center gap-1.5">
                      {isActive && (
                        <span className="h-1.5 w-1.5 bg-[#2938E8]" aria-hidden="true" />
                      )}
                      <span>{item.label}</span>
                    </span>
                  )}
                </NavLink>
              ))}
            </div>

            <div className="relative" ref={companyMenuRef}>
              <button
                type="button"
                onClick={() => setCompanyOpen((v) => !v)}
                aria-expanded={companyOpen}
                aria-haspopup="menu"
                className={`inline-flex items-center gap-1 py-1 text-[13px] font-medium tracking-[0.01em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2938E8] ${
                  companyOpen
                    ? isLight
                      ? 'text-[#111110]'
                      : 'text-[#F2F0EA]'
                    : isLight
                      ? 'text-[#575652] hover:text-[#111110]'
                      : 'text-[#9A9891] hover:text-[#F2F0EA]'
                }`}
              >
                Company
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    companyOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {companyOpen && (
                <div
                  role="menu"
                  className={`absolute right-0 mt-4 w-64 rounded-[2px] border p-1.5 shadow-lg ${
                    isLight
                      ? 'border-black/15 bg-light-primary text-[#111110]'
                      : 'border-white/15 bg-dark-card text-[#F2F0EA]'
                  }`}
                >
                  {companyLinks.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      role="menuitem"
                      className={({ isActive }) =>
                        `group/item flex items-start justify-between rounded-[2px] px-3 py-2.5 transition-colors ${
                          isActive
                            ? isLight
                              ? 'bg-black/[0.06] text-[#111110]'
                              : 'bg-white/[0.08] text-[#F2F0EA]'
                            : isLight
                              ? 'text-[#575652] hover:bg-black/[0.04] hover:text-[#111110]'
                              : 'text-[#9A9891] hover:bg-white/[0.05] hover:text-[#F2F0EA]'
                        }`
                      }
                    >
                      <div>
                        <p className="text-[13px] font-medium leading-none">{item.label}</p>
                        <p
                          className={`mt-1.5 text-xs ${
                            isLight ? 'text-[#575652]' : 'text-[#5E5D58]'
                          }`}
                        >
                          {item.desc}
                        </p>
                      </div>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-45 transition-opacity group-hover/item:opacity-100 group-hover/item:text-[#2938E8]" />
                    </NavLink>
                  ))}
                </div>
              )}
            </div>

            <Button
              to="/contact"
              variant={isLight ? 'primary' : 'inverse'}
              arrow
              className="px-4 py-2 text-[13px]"
            >
              Start a Conversation
            </Button>
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            className={`lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-[2px] border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2938E8] ${
              isLight
                ? 'border-black/15 text-[#111110] hover:bg-black/5'
                : 'border-white/15 text-[#F2F0EA] hover:bg-white/5'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer outside backdrop-blur header */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="lg:hidden fixed inset-x-0 top-16 bottom-0 z-40 bg-dark-primary border-t border-white/15 p-6 overflow-y-auto flex flex-col justify-between"
        >
          <nav aria-label="Mobile" className="divide-y divide-white/10 border-y border-white/10">
            {[...primaryLinks, ...companyLinks].map((item, idx) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `py-4 text-base font-medium min-h-[48px] flex items-center justify-between transition-colors ${
                    isActive ? 'text-[#F2F0EA]' : 'text-[#9A9891] hover:text-[#F2F0EA]'
                  }`
                }
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-[#5E5D58]">0{idx + 1}</span>
              </NavLink>
            ))}
          </nav>
          <div className="pt-6">
            <Button to="/contact" variant="inverse" arrow className="w-full">
              Start a Conversation
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
